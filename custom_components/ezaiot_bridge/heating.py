"""Heizdauer, geschätzte Energie und Heizkosten aus hvac_action des Thermostats (standardmäßig aus)."""
from __future__ import annotations

from datetime import date, datetime, timedelta
from typing import Any, Callable

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_time_change,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    COST_MODELS,
    CONF_BATTERY_POWER,
    CONF_COST_MODEL,
    CONF_FEED_IN,
    CONF_GRID_POWER,
    CONF_PV_PRICE,
    DEFAULT_COST_MODEL,
    CONF_HEATER_POWER,
    CONF_HOUSE_POWER,
    CONF_PRICE,
    CONF_PRICE_ENTITY,
    CONF_PV_POWER,
    CONF_TRACK_HEATING,
    DEFAULT_HEATER_POWER,
    DOMAIN,
    KIND_GENERAL,
    CONF_KIND,
)

STORAGE_VERSION = 1
REFRESH = timedelta(minutes=1)
# Zeiträume der Sensoren: heute, gestern (abgeschlossen), Woche (ab Montag), Monat, Jahr
PERIODS = ("today", "yesterday", "week", "month", "year")


def _period_keys(day: date) -> dict[str, str]:
    iso = day.isocalendar()
    return {
        "today": day.isoformat(),
        "week": f"{iso[0]}-W{iso[1]:02d}",
        "month": f"{day.year}-{day.month:02d}",
        "year": str(day.year),
    }


def period_start(period: str, day: date) -> date:
    """Erster Tag eines Zeitraums (für last_reset)."""
    if period == "yesterday":
        return day - timedelta(days=1)
    if period == "week":
        return day - timedelta(days=day.weekday())
    if period == "month":
        return day.replace(day=1)
    if period == "year":
        return day.replace(month=1, day=1)
    return day


def _general_options(hass: HomeAssistant) -> dict:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.data.get(CONF_KIND) == KIND_GENERAL:
            return dict(entry.options)
    return {}


def _float(value: Any) -> float | None:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _power_w(hass: HomeAssistant, entity_id: str | None) -> float | None:
    """Leistung eines Sensors in Watt (W oder kW)."""
    if not entity_id:
        return None
    state = hass.states.get(entity_id)
    value = _float(state.state) if state else None
    if value is None:
        return None
    unit = str(state.attributes.get("unit_of_measurement") or "").lower()
    if unit == "kw":
        value *= 1000
    elif unit == "mw":
        value *= 1_000_000
    return value


def price_info(hass: HomeAssistant) -> dict[str, Any] | None:
    """Aktueller Strompreis in €/kWh (Netz, PV-Wert, PV-Anteil) oder None, wenn keine Kosten eingestellt sind."""
    opts = _general_options(hass)
    grid = None
    if opts.get(CONF_PRICE_ENTITY):
        state = hass.states.get(opts[CONF_PRICE_ENTITY])
        value = _float(state.state) if state else None
        if value is not None:
            unit = str(state.attributes.get("unit_of_measurement") or "").lower()
            # ct/kWh oder Cent: in € umrechnen
            grid = value / 100 if "ct" in unit or "cent" in unit else value
    if grid is None:
        fixed = _float(opts.get(CONF_PRICE))
        if fixed and fixed > 0:
            grid = fixed / 100
    if grid is None:
        return None
    model = opts.get(CONF_COST_MODEL)
    if model not in COST_MODELS:
        # ältere Einstellungen: mit PV-Sensor wie eigene Anlage, sonst nur Netz
        model = DEFAULT_COST_MODEL if opts.get(CONF_PV_POWER) else "grid_only"
    if model == "pv_free":
        pv_price = 0.0
    elif model == "pv_price":
        pv_price = max(0.0, _float(opts.get(CONF_PV_PRICE)) or 0.0) / 100
    else:
        pv_price = max(0.0, _float(opts.get(CONF_FEED_IN)) or 0.0) / 100
    share = 0.0 if model == "grid_only" else pv_share(hass, opts)
    return {
        "model": model,
        "grid": grid,
        "pv_price": pv_price,
        "pv_share": share,
        "price": (1 - share) * grid + share * pv_price,
    }


def pv_share(hass: HomeAssistant, opts: dict) -> float:
    """Anteil des Hausverbrauchs aus PV-Anlage und Batterie (0–1).

    Mit Netzbezug-Sensor: 1 − Netzbezug ÷ Hausverbrauch (berücksichtigt Batterie von selbst).
    Sonst: (PV-Leistung + Batterie-Entladung) ÷ Hausverbrauch.
    """
    house = _power_w(hass, opts.get(CONF_HOUSE_POWER))
    if house is None or house <= 0:
        return 0.0
    grid_power = _power_w(hass, opts.get(CONF_GRID_POWER))
    if grid_power is not None:
        return max(0.0, min(1.0, 1 - max(0.0, grid_power) / house))
    pv = _power_w(hass, opts.get(CONF_PV_POWER))
    battery = _power_w(hass, opts.get(CONF_BATTERY_POWER))
    if pv is None and battery is None:
        return 0.0
    own = max(0.0, pv or 0.0) + max(0.0, battery or 0.0)
    return max(0.0, min(1.0, own / house))


class HeatingTracker:
    """Zählt, wie lange das Thermostat heizt (hvac_action = heating).

    - Heizdauer und Kosten je Zeitraum: heute, gestern, Woche, Monat, Jahr.
    - Energie: Heizdauer × eingestellte Leistung, nur steigend (für das Energie-Dashboard).
    - Kosten: Energie × Strompreis zum jeweiligen Zeitpunkt (mit PV-Anteil, siehe price_info).
    Alles wird gespeichert und übersteht einen Neustart.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, climate_entity: str) -> None:
        self.hass = hass
        self.climate_entity = climate_entity
        options = entry.options
        try:
            self.power = max(0.0, float(options.get(CONF_HEATER_POWER, DEFAULT_HEATER_POWER) or 0))
        except (TypeError, ValueError):
            self.power = 0.0
        self.track_time = bool(options.get(CONF_TRACK_HEATING, False))
        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.heating.{entry.entry_id}")
        self.day: str | None = None
        self.energy_kwh = 0.0
        # je Zeitraum: Sekunden und Kosten (€); "keys" merkt sich, zu welchem Tag/Woche/... sie gehören
        self.seconds: dict[str, float] = dict.fromkeys(PERIODS, 0.0)
        self.costs: dict[str, float] = dict.fromkeys(PERIODS, 0.0)
        self.keys: dict[str, str] = {}
        self.last_price: dict[str, Any] | None = None
        self._since: datetime | None = None
        self._unsubs: list[CALLBACK_TYPE] = []
        self._listeners: list[Callable[[], None]] = []

    @property
    def enabled(self) -> bool:
        return self.track_time or self.power > 0

    @property
    def today_seconds(self) -> float:
        return self.seconds["today"]

    # ------------------------------------------------------------------ Listener
    def add_listener(self, update_callback: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(update_callback)
        return lambda: self._listeners.remove(update_callback)

    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    # ------------------------------------------------------------------ Lebenszyklus
    async def async_start(self) -> None:
        if not self.enabled:
            return
        data = await self._store.async_load() or {}
        self.energy_kwh = float(data.get("energy_kwh", 0.0))
        self.seconds.update({k: float(v) for k, v in (data.get("seconds") or {}).items() if k in PERIODS})
        self.costs.update({k: float(v) for k, v in (data.get("costs") or {}).items() if k in PERIODS})
        self.keys = dict(data.get("keys") or {})
        # ältere Speicherstände: nur "day" und "today_seconds"
        if not self.keys and data.get("day"):
            self.keys = {"today": data["day"]}
            self.seconds["today"] = float(data.get("today_seconds", 0.0))
        self._roll(dt_util.now().date())
        if self._is_heating():
            self._since = dt_util.utcnow()
        self._unsubs.append(
            async_track_state_change_event(self.hass, [self.climate_entity], self._on_climate_change)
        )
        self._unsubs.append(
            async_track_time_change(self.hass, self._midnight, hour=0, minute=0, second=0)
        )
        self._unsubs.append(async_track_time_interval(self.hass, self._refresh, REFRESH))

    @callback
    def async_stop(self) -> None:
        if not self.enabled:
            return
        self._flush()
        self._since = None
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    # ------------------------------------------------------------------ Zeiträume
    def _roll(self, today: date) -> bool:
        """Neuer Tag/Woche/Monat/Jahr: Zähler zurücksetzen, heute wird zu gestern."""
        keys = _period_keys(today)
        changed = False
        old_day = self.keys.get("today")
        if old_day != keys["today"]:
            yesterday = (today - timedelta(days=1)).isoformat()
            if old_day == yesterday:
                self.seconds["yesterday"] = self.seconds["today"]
                self.costs["yesterday"] = self.costs["today"]
            else:
                self.seconds["yesterday"] = self.costs["yesterday"] = 0.0
            self.seconds["today"] = self.costs["today"] = 0.0
            changed = True
        for period in ("week", "month", "year"):
            if self.keys.get(period) != keys[period]:
                # ältere Speicherstände ohne Schlüssel: Werte des Tages als Anfang übernehmen
                start = self.seconds["today"] if not self.keys.get(period) else 0.0
                start_cost = self.costs["today"] if not self.keys.get(period) else 0.0
                self.seconds[period] = start
                self.costs[period] = start_cost
                changed = True
        self.keys = {**keys}
        self.day = keys["today"]
        return changed

    # ------------------------------------------------------------------ Zählen
    def _is_heating(self) -> bool:
        state = self.hass.states.get(self.climate_entity)
        return bool(state and state.attributes.get("hvac_action") == "heating")

    def _flush(self) -> None:
        if self._since is None:
            return
        now = dt_util.utcnow()
        seconds = max(0.0, (now - self._since).total_seconds())
        self._since = now
        kwh = seconds / 3600 * self.power / 1000
        self.energy_kwh += kwh
        info = price_info(self.hass) if self.power > 0 else None
        self.last_price = info
        cost = kwh * info["price"] if info else 0.0
        for period in ("today", "week", "month", "year"):
            self.seconds[period] += seconds
            self.costs[period] += cost
        self._save()

    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {
                "day": self.day,
                "today_seconds": self.seconds["today"],
                "energy_kwh": self.energy_kwh,
                "seconds": self.seconds,
                "costs": self.costs,
                "keys": self.keys,
            },
            30,
        )

    @callback
    def _on_climate_change(self, event: Event) -> None:
        heating = self._is_heating()
        if heating and self._since is None:
            self._since = dt_util.utcnow()
        elif not heating and self._since is not None:
            self._flush()
            self._since = None
        self._notify()

    @callback
    def _refresh(self, _now: Any = None) -> None:
        if self._since is not None:
            self._flush()
            self._notify()
        elif self.power > 0:
            # Preis auch ohne Heizen aktuell halten (Anzeige in den Attributen)
            self.last_price = price_info(self.hass)

    @callback
    def _midnight(self, _now: Any = None) -> None:
        self._flush()
        self._roll(dt_util.now().date())
        self._save()
        self._notify()

    # ------------------------------------------------------------------ Werte
    def _running_seconds(self) -> float:
        if self._since is None:
            return 0.0
        return max(0.0, (dt_util.utcnow() - self._since).total_seconds())

    def hours(self, period: str) -> float:
        running = self._running_seconds() if period != "yesterday" else 0.0
        return round((self.seconds[period] + running) / 3600, 4)

    def cost(self, period: str) -> float:
        running = 0.0
        if period != "yesterday" and self.last_price:
            running = self._running_seconds() / 3600 * self.power / 1000 * self.last_price["price"]
        return round(self.costs[period] + running, 4)

    @property
    def today_hours(self) -> float:
        return self.hours("today")

    @property
    def energy(self) -> float:
        return round(self.energy_kwh + self._running_seconds() / 3600 * self.power / 1000, 4)

    @property
    def heating(self) -> bool:
        return self._since is not None

    @property
    def costs_enabled(self) -> bool:
        """Kosten-Sensoren: Leistung eingestellt und im allgemeinen Eintrag ein Preis (fest oder Sensor)."""
        opts = _general_options(self.hass)
        return self.power > 0 and bool(opts.get(CONF_PRICE_ENTITY) or (_float(opts.get(CONF_PRICE)) or 0) > 0)
