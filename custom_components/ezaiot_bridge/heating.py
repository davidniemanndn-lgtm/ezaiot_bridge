"""Heizdauer und geschätzte Energie aus hvac_action des Thermostats (standardmäßig aus)."""
from __future__ import annotations

from datetime import datetime, timedelta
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

from .const import CONF_HEATER_POWER, CONF_TRACK_HEATING, DEFAULT_HEATER_POWER, DOMAIN

STORAGE_VERSION = 1
REFRESH = timedelta(minutes=1)


class HeatingTracker:
    """Zählt, wie lange das Thermostat heizt (hvac_action = heating).

    - Heizdauer heute: wird um Mitternacht auf 0 gesetzt.
    - Energie: Heizdauer × eingestellte Leistung, nur steigend (für das Energie-Dashboard).
    Beides wird gespeichert und übersteht einen Neustart.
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
        self.today_seconds = 0.0
        self.energy_kwh = 0.0
        self._since: datetime | None = None
        self._unsubs: list[CALLBACK_TYPE] = []
        self._listeners: list[Callable[[], None]] = []

    @property
    def enabled(self) -> bool:
        return self.track_time or self.power > 0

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
        today = dt_util.now().date().isoformat()
        self.day = data.get("day") or today
        self.today_seconds = float(data.get("today_seconds", 0.0)) if self.day == today else 0.0
        self.day = today
        self.energy_kwh = float(data.get("energy_kwh", 0.0))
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
        self.today_seconds += seconds
        self.energy_kwh += seconds / 3600 * self.power / 1000
        self._save()

    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {"day": self.day, "today_seconds": self.today_seconds, "energy_kwh": self.energy_kwh},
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

    @callback
    def _midnight(self, _now: Any = None) -> None:
        self._flush()
        self.today_seconds = 0.0
        self.day = dt_util.now().date().isoformat()
        self._save()
        self._notify()

    # ------------------------------------------------------------------ Werte
    def _running_seconds(self) -> float:
        if self._since is None:
            return 0.0
        return max(0.0, (dt_util.utcnow() - self._since).total_seconds())

    @property
    def today_hours(self) -> float:
        return round((self.today_seconds + self._running_seconds()) / 3600, 4)

    @property
    def energy(self) -> float:
        return round(self.energy_kwh + self._running_seconds() / 3600 * self.power / 1000, 4)

    @property
    def heating(self) -> bool:
        return self._since is not None
