"""Zeitplan-Profile mit Zeiträumen und Boost für ein Thermostat."""
from __future__ import annotations

import copy
from datetime import date, datetime, time, timedelta
import logging
from typing import TYPE_CHECKING, Any, Awaitable, Callable

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import (
    async_call_later,
    async_track_point_in_utc_time,
    async_track_state_change_event,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .codec import ScheduleSlot
from .const import (
    CONF_BOOST_DURATION,
    CONF_BOOST_TEMPERATURE,
    CONF_CUSTOM_DAY_TIME,
    CONF_CUSTOM_EVENING_TIME,
    DEFAULT_BOOST_DURATION,
    DEFAULT_BOOST_TEMPERATURE,
    DEFAULT_CUSTOM_DAY_TIME,
    DEFAULT_CUSTOM_EVENING_TIME,
    DOMAIN,
)

if TYPE_CHECKING:
    from . import EzaiotBridgeCoordinator

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
MAX_PROFILES = 20
SCHEDULE_MODES = ("5_2", "6_1", "7")
CUSTOM = "custom"
ALL_MODES = (*SCHEDULE_MODES, CUSTOM)
DEFAULT_CUSTOM = {"weekend_days": [5, 6], "start": "00:00", "end": "00:00"}
INVALID = (None, STATE_UNAVAILABLE, STATE_UNKNOWN)
# Nach dem Start: Wartezeit, bevor fällige Zeiträume/Boosts umgesetzt werden
# (tuya_local braucht nach einem Neustart einen Moment, bis das Thermostat erreichbar ist).
STARTUP_GRACE = 20
# Nach dem Anwenden eines Profils werden Geräte-Rückmeldungen so lange nicht
# ins ausgewählte Profil übernommen (verspätete Syncs des vorherigen Zeitplans).
IGNORE_DEVICE_AFTER_APPLY = 20
DEFAULT_PROFILE_NAME = {"de": "Normal", "en": "Normal"}


def _slots_to_list(slots: list[ScheduleSlot]) -> list[list[float]]:
    return [[int(s.hour), int(s.minute), round(float(s.temp), 1)] for s in slots]


def _list_to_slots(data: list[list[float]]) -> list[ScheduleSlot]:
    return [ScheduleSlot(hour=int(h), minute=int(m), temp=float(t)) for h, m, t in data]


def _as_date(value: Any) -> date:
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    parsed = dt_util.parse_date(str(value)[:10])
    if parsed is None:
        raise ServiceValidationError(f"Ungültiges Datum: {value}")
    return parsed


def _minutes(value: Any, default: str) -> int:
    """'HH:MM[:SS]' -> Minuten ab 0:00."""
    parsed = dt_util.parse_time(str(value)) if value else None
    if parsed is None:
        parsed = dt_util.parse_time(default)
    return parsed.hour * 60 + parsed.minute


def _fmt_minutes(minutes: int) -> str:
    return f"{minutes // 60:02d}:{minutes % 60:02d}"


def _compact(plan: list[list[float]], size: int = 6) -> list[list[float]]:
    """Zeitlich sortierten Tagesplan auf genau ``size`` Zeitfenster bringen.

    Überflüssige Zeitfenster (gleiche Temperatur wie das vorherige) fallen weg.
    Sind es dann noch zu viele, werden die zwei am dichtesten beieinander
    liegenden zusammengefasst (das spätere gilt). Fehlende werden mit
    wirkungslosen Kopien des letzten Zeitfensters aufgefüllt.
    """
    plan = [list(s) for s in plan]
    changed = True
    while changed and len(plan) > 1:
        changed = False
        for i in range(len(plan)):
            if plan[i][2] == plan[i - 1][2]:
                del plan[i]
                changed = True
                break
    while len(plan) > size:
        gaps = [
            (int(plan[i + 1][0]) * 60 + int(plan[i + 1][1])) - (int(plan[i][0]) * 60 + int(plan[i][1]))
            for i in range(len(plan) - 1)
        ]
        del plan[gaps.index(min(gaps))]
        _LOGGER.warning("Übergangsplan hat mehr als %s Zeitfenster, zwei werden zusammengefasst", size)
    last = plan[-1]
    last_min = int(last[0]) * 60 + int(last[1])
    for i in range(1, size - len(plan) + 1):
        m = min(last_min + i, 23 * 60 + 59)
        plan.append([m // 60, m % 60, last[2]])
    return plan


class ProfileManager:
    """Verwaltet die Zeitplan-Profile eines Thermostats.

    - Genau ein Profil ist **ausgewählt**. Der aktuelle Zeitplan (8 Zeitfenster +
      Zeitplan-Modus) gehört zu diesem Profil: Änderungen werden automatisch dort
      gespeichert.
    - Das erste Profil ist das **Grundprofil** (z. B. "Normal") ohne Zeitraum.
    - Andere Profile können einen **Zeitraum** (von/bis, tageweise) haben. Zu Beginn
      wird das Profil ausgewählt, am Ende wieder das Profil davor (meist "Normal").
    - **Boost**: Handbetrieb mit erhöhter Temperatur für eine Dauer, danach zurück.
    Alles wird gespeichert und übersteht einen Neustart.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, coordinator: EzaiotBridgeCoordinator) -> None:
        self.hass = hass
        self.entry = entry
        self.coordinator = coordinator
        self.climate_entity = coordinator.climate_entity
        self.boost_duration = int(entry.options.get(CONF_BOOST_DURATION, DEFAULT_BOOST_DURATION))
        self.boost_temperature = float(entry.options.get(CONF_BOOST_TEMPERATURE, DEFAULT_BOOST_TEMPERATURE))
        # Übertragungszeiten des Wochenplans (Minuten ab 0:00): tagsüber der Tagesplan,
        # abends ein Übergangsplan (Rest von heute + Morgen von morgen)
        self.send_day = _minutes(entry.options.get(CONF_CUSTOM_DAY_TIME), DEFAULT_CUSTOM_DAY_TIME)
        self.send_evening = _minutes(entry.options.get(CONF_CUSTOM_EVENING_TIME), DEFAULT_CUSTOM_EVENING_TIME)
        if self.send_evening <= self.send_day:
            self.send_day = _minutes(None, DEFAULT_CUSTOM_DAY_TIME)
            self.send_evening = _minutes(None, DEFAULT_CUSTOM_EVENING_TIME)

        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.profiles.{entry.entry_id}")
        self.profiles: dict[str, dict[str, Any]] = {}
        self.selected: str | None = None
        # laufender Zeitraum: {"profile", "return", "prev_hvac"}
        self.running: dict[str, Any] | None = None
        self.boost: dict[str, Any] | None = None
        # Benutzerdefinierter Modus (pro Thermostat): Wochenendtage 0=Mo..6=So,
        # Beginn am Vortag des ersten Wochenendtags, Ende am letzten Wochenendtag
        self.custom: dict[str, Any] = dict(DEFAULT_CUSTOM)
        self._custom_timer: CALLBACK_TYPE | None = None

        self._period_timer: CALLBACK_TYPE | None = None
        self._boost_timer: CALLBACK_TYPE | None = None
        self._unsubs: list[CALLBACK_TYPE] = []
        self._listeners: list[Callable[[], None]] = []
        self._changing_mode = False
        self._ignore_device_until: datetime | None = None
        self._started = False
        # Optional (Feiertage): welcher Wochentag-Plan an einem Datum gilt. None = der Wochentag selbst
        self.plan_day_for: Callable[[date], int] | None = None
        # Optional: wird vor jeder geplanten Übertragung des Wochenplans abgewartet
        self.before_transfer: list[Callable[[], Awaitable[None]]] = []
        # Optional (Abwesenheit/Kalender): automatisch gewähltes Profil {"profile", "reason"}
        self.automatic: dict[str, Any] | None = None
        # Optional (Aufheizzeit lernen): verschiebt Zeitfenster des Wochenplans fürs Gerät
        self.plan_adjust: Callable[[dict[str, list[list[float]]]], dict[str, list[list[float]]]] | None = None
        self.preheat_info: Callable[[], dict[str, Any]] | None = None

    # ------------------------------------------------------------------ Listener
    def add_listener(self, update_callback: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(update_callback)
        return lambda: self._listeners.remove(update_callback)

    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    # ------------------------------------------------------------------ Lebenszyklus
    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        self.profiles = {p["name"]: p for p in data.get("profiles", []) if p.get("name")}
        self.selected = data.get("selected") if data.get("selected") in self.profiles else None
        if self.selected is None and self.profiles:
            self.selected = self.default_profile
        self.running = data.get("running")
        self.boost = data.get("boost")
        self.custom = {**DEFAULT_CUSTOM, **(data.get("custom") or {})}
        # Boost-Dauer/-Temperatur: im Zeitplan einstellbar (Number-Entitäten), sonst aus den Optionen
        boost_settings = data.get("boost_settings") or {}
        try:
            self.boost_duration = int(boost_settings.get("duration", self.boost_duration))
            self.boost_temperature = float(boost_settings.get("temperature", self.boost_temperature))
        except (TypeError, ValueError):
            pass

        self._unsubs.append(
            async_track_state_change_event(self.hass, [self.climate_entity], self._on_climate_change)
        )
        self._unsubs.append(self.coordinator.add_schedule_listener(self._on_schedule_changed))
        sel = self.schedule_select_entity()
        if sel:
            self._unsubs.append(async_track_state_change_event(self.hass, [sel], self._on_mode_change))

        # Fällige Zeiträume/Boosts erst nach kurzer Wartezeit umsetzen
        self._unsubs.append(async_call_later(self.hass, STARTUP_GRACE, self._startup_check))
        if self.boost:
            until = dt_util.parse_datetime(self.boost["until"])
            if until and until > dt_util.utcnow():
                self._schedule_boost_end(until)
        self._started = True
        self._ensure_default()
        if self.custom_active:
            # echten Zeitplan aus dem Profil übernehmen (das Gerät enthält den Tagesplan)
            self.coordinator.state.slots = _list_to_slots(self.profiles[self.selected]["slots"])
            self.coordinator.notify_listeners()
        self._update_custom()

    async def _startup_check(self, _now: Any = None) -> None:
        if self.boost:
            until = dt_util.parse_datetime(self.boost["until"])
            if until is None or until <= dt_util.utcnow():
                await self._boost_end_cb()
        try:
            if self.custom_active:
                await self._async_before_transfer()
                await self.coordinator.async_push_dp30()
            await self._async_evaluate_periods()
        except HomeAssistantError as err:
            _LOGGER.warning("Profil-Zeiträume für %s nicht umsetzbar (%s), neuer Versuch in 5 min", self.climate_entity, err)
            self._unsubs.append(async_call_later(self.hass, 300, self._startup_check))

    @callback
    def async_stop(self) -> None:
        for unsub in (self._period_timer, self._boost_timer, self._custom_timer):
            if unsub:
                unsub()
        self._period_timer = self._boost_timer = self._custom_timer = None
        self.coordinator.dp30_transform = None
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    @callback
    def set_boost_settings(self, duration: float | None = None, temperature: float | None = None) -> None:
        """Boost-Dauer (min) und -Temperatur (°C) für künftige Boosts (Number-Entitäten im Zeitplan)."""
        if duration is not None:
            self.boost_duration = int(max(5, min(240, round(float(duration)))))
        if temperature is not None:
            self.boost_temperature = float(max(10.0, min(35.0, round(float(temperature) * 2) / 2)))
        self._save()
        self._notify()

    # ------------------------------------------------------------------ Hilfen
    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {
                "profiles": list(self.profiles.values()),
                "selected": self.selected,
                "running": self.running,
                "boost": self.boost,
                "custom": self.custom,
                "boost_settings": {"duration": self.boost_duration, "temperature": self.boost_temperature},
            },
            1,
        )

    @property
    def default_profile(self) -> str | None:
        return next(iter(self.profiles), None)

    def _climate(self):
        return self.hass.states.get(self.climate_entity)

    def schedule_select_entity(self) -> str | None:
        """Findet die tuya_local-Auswahl für den Zeitplan-Modus am Thermostat-Gerät."""
        reg = er.async_get(self.hass)
        climate = reg.async_get(self.climate_entity)
        candidates: list[str] = []
        if climate and climate.device_id:
            for ent in er.async_entries_for_device(reg, climate.device_id):
                if ent.domain == "select" and not ent.disabled:
                    if ent.translation_key == "schedule":
                        return ent.entity_id
                    candidates.append(ent.entity_id)
        for entity_id in candidates:
            state = self.hass.states.get(entity_id)
            if state and "5_2" in (state.attributes.get("options") or []):
                return entity_id
        return None

    def _current_mode(self) -> str | None:
        sel = self.schedule_select_entity()
        state = self.hass.states.get(sel) if sel else None
        return state.state if state and state.state in SCHEDULE_MODES else None

    def _have_schedule(self) -> bool:
        """True, sobald ein Zeitplan vom Gerät gelesen wurde."""
        dp30 = self.hass.states.get(self.coordinator.dp30_entity)
        return bool(dp30 and dp30.state not in INVALID and dp30.state)

    @callback
    def _ensure_default(self) -> None:
        """Legt 'Normal' aus dem aktuellen Zeitplan an, wenn es noch kein Profil gibt."""
        if self.profiles or not self._have_schedule():
            return
        lang = (self.hass.config.language or "en")[:2]
        name = DEFAULT_PROFILE_NAME.get(lang, "Normal")
        self.profiles[name] = {
            "name": name,
            "icon": "mdi:home-outline",
            "slots": _slots_to_list(self.coordinator.state.slots),
            "mode": self._current_mode(),
            "period": None,
        }
        self.selected = name
        self._save()
        self._notify()

    def _require_profile(self, name: str) -> dict[str, Any]:
        if name not in self.profiles:
            raise ServiceValidationError(f"Profil '{name}' existiert nicht")
        return self.profiles[name]

    async def _async_write_schedule(self, profile: dict[str, Any]) -> None:
        self._ignore_device_until = dt_util.utcnow() + timedelta(seconds=IGNORE_DEVICE_AFTER_APPLY)
        self.coordinator.state.slots = _list_to_slots(profile["slots"])
        self._update_custom()
        self.coordinator.notify_listeners()
        await self.coordinator.async_push_dp30()
        mode = profile.get("mode")
        if mode == CUSTOM:
            mode = "7"  # Gerät läuft im Modus "täglich", die Bridge schreibt den Tagesplan
        if mode in SCHEDULE_MODES:
            sel = self.schedule_select_entity()
            state = self.hass.states.get(sel) if sel else None
            if state and state.state != mode:
                await self.hass.services.async_call(
                    "select", "select_option", {"entity_id": sel, "option": mode}, blocking=True
                )

    async def _async_set_hvac(self, mode: str) -> None:
        guard = self.coordinator.contact_guard
        if guard.paused:
            # Fenster offen: Modus erst beim Schließen wiederherstellen lassen
            guard.previous_mode = mode
            guard._save()
            return
        self._changing_mode = True
        try:
            await self.hass.services.async_call(
                "climate", "set_hvac_mode", {"entity_id": self.climate_entity, "hvac_mode": mode}, blocking=True
            )
        finally:
            self._changing_mode = False

    # ------------------------------------------------------------------ Auto-Speichern
    @callback
    def _on_schedule_changed(self, source: str) -> None:
        if not self._started:
            return
        if not self.profiles:
            self._ensure_default()
            return
        if (
            source == "device"
            and self._ignore_device_until
            and dt_util.utcnow() < self._ignore_device_until
        ):
            return
        profile = self.profiles.get(self.selected or "")
        if not profile:
            return
        slots = _slots_to_list(self.coordinator.state.slots)
        if profile["slots"] != slots:
            profile["slots"] = slots
            self._save()
            self._notify()

    @callback
    def _on_mode_change(self, event: Event) -> None:
        new_state = event.data.get("new_state")
        mode = new_state.state if new_state else None
        if mode not in SCHEDULE_MODES or self.custom_active:
            return
        if self._ignore_device_until and dt_util.utcnow() < self._ignore_device_until:
            return
        profile = self.profiles.get(self.selected or "")
        if profile and profile.get("mode") != mode:
            profile["mode"] = mode
            self._save()
            self._notify()

    # ------------------------------------------------------------------ Profile
    async def async_create_profile(self, name: str, icon: str | None = None) -> None:
        """Neues Profil aus dem aktuellen Zeitplan anlegen und auswählen."""
        name = (name or "").strip()
        if not name:
            raise ServiceValidationError("Profilname fehlt")
        if name in self.profiles:
            raise ServiceValidationError(f"Profil '{name}' existiert bereits")
        if len(self.profiles) >= MAX_PROFILES:
            raise ServiceValidationError(f"Maximal {MAX_PROFILES} Profile")
        current = self.profiles.get(self.selected or "")
        new_profile = {
            "name": name,
            "icon": icon or ("mdi:home-outline" if not self.profiles else "mdi:calendar-clock"),
            "slots": _slots_to_list(self.coordinator.state.slots),
            # Modus inkl. "Benutzerdefiniert" und dessen Wochenplan übernehmen
            "mode": self.schedule_mode,
            "period": None,
        }
        if current and current.get("week"):
            new_profile["week"] = {d: [list(x) for x in plan] for d, plan in current["week"].items()}
        self.profiles[name] = new_profile
        self.selected = name
        self._save()
        self._notify()

    def ensure_profiles(self, names: list[str]) -> list[str]:
        """Fehlende Profile (z. B. aus Kalender-Regeln) als Kopie des Grundprofils anlegen, ohne sie zu wählen."""
        created: list[str] = []
        base = self.profiles.get(self.default_profile or "") or self.profiles.get(self.selected or "")
        if base is None:
            return created
        known = {n.casefold() for n in self.profiles}
        for name in names:
            name = str(name or "").strip()
            if not name or name.casefold() in known or len(self.profiles) >= MAX_PROFILES:
                continue
            copy = {
                "name": name,
                "icon": "mdi:calendar-star",
                "slots": [list(x) for x in base.get("slots") or []],
                "mode": base.get("mode"),
                "period": None,
            }
            if base.get("week"):
                copy["week"] = {d: [list(x) for x in plan] for d, plan in base["week"].items()}
            self.profiles[name] = copy
            known.add(name.casefold())
            created.append(name)
        if created:
            self._save()
            self._notify()
        return created

    async def async_select_profile(self, name: str) -> None:
        """Profil auswählen und dessen Zeitplan ans Thermostat schreiben."""
        profile = self._require_profile(name)
        self.selected = name
        self._save()
        await self._async_write_schedule(profile)
        self._notify()

    async def async_rename_profile(self, name: str, new_name: str) -> None:
        self._require_profile(name)
        new_name = (new_name or "").strip()
        if not new_name:
            raise ServiceValidationError("Neuer Profilname fehlt")
        if new_name == name:
            return
        if new_name in self.profiles:
            raise ServiceValidationError(f"Profil '{new_name}' existiert bereits")
        self.profiles = {
            (new_name if key == name else key): ({**p, "name": new_name} if key == name else p)
            for key, p in self.profiles.items()
        }
        if self.selected == name:
            self.selected = new_name
        if self.running:
            for key in ("profile", "return"):
                if self.running.get(key) == name:
                    self.running[key] = new_name
        self._save()
        self._notify()

    async def async_delete_profile(self, name: str) -> None:
        self._require_profile(name)
        if len(self.profiles) == 1:
            raise ServiceValidationError("Das letzte Profil kann nicht gelöscht werden")
        was_running = bool(self.running and self.running.get("profile") == name)
        was_selected = self.selected == name
        del self.profiles[name]
        if was_running:
            self.running = None
        elif self.running and self.running.get("return") == name:
            self.running["return"] = self.default_profile
        if was_selected or was_running:
            await self.async_select_profile(self.default_profile)
        self._save()
        self._reschedule_periods()
        self._notify()

    async def async_set_period(self, name: str, start: Any, end: Any) -> None:
        profile = self._require_profile(name)
        if name == self.default_profile:
            raise ServiceValidationError("Das Grundprofil hat keinen Zeitraum")
        start_d, end_d = _as_date(start), _as_date(end)
        if end_d < start_d:
            raise ServiceValidationError("Das Enddatum liegt vor dem Startdatum")
        if end_d < dt_util.now().date():
            raise ServiceValidationError("Der Zeitraum liegt in der Vergangenheit")
        for other in self.profiles.values():
            per = other.get("period")
            if other["name"] == name or not per:
                continue
            o_start, o_end = _as_date(per["start"]), _as_date(per["end"])
            if start_d <= o_end and o_start <= end_d:
                raise ServiceValidationError(f"Überschneidet sich mit '{other['name']}'")
        profile["period"] = {"start": start_d.isoformat(), "end": end_d.isoformat()}
        self._save()
        await self._async_evaluate_periods()

    async def async_clear_period(self, name: str) -> None:
        profile = self._require_profile(name)
        profile["period"] = None
        if self.running and self.running.get("profile") == name:
            await self._async_end_running()
        self._save()
        self._reschedule_periods()
        self._notify()

    # ------------------------------------------------------------------ Zeitplan-Modus / benutzerdefiniert
    @property
    def custom_active(self) -> bool:
        profile = self.profiles.get(self.selected or "")
        return bool(profile and profile.get("mode") == CUSTOM)

    @property
    def schedule_mode(self) -> str | None:
        return CUSTOM if self.custom_active else self._current_mode()

    async def async_set_schedule_mode(self, mode: str) -> None:
        """Zeitplan-Modus des ausgewählten Profils setzen (inkl. 'custom')."""
        if mode not in ALL_MODES:
            raise ServiceValidationError(f"Unbekannter Modus: {mode}")
        profile = self.profiles.get(self.selected or "")
        if profile is None:
            raise ServiceValidationError("Kein Profil ausgewählt")
        profile["mode"] = mode
        self._save()
        # echten Zeitplan (aus dem Profil) passend zum Modus schreiben
        await self._async_write_schedule(profile)
        self._notify()

    # ---- Wochenplan (benutzerdefiniert): 7 Tage × 6 Zeitfenster pro Profil
    @staticmethod
    def _weekend_day_plan(slots: list[list[float]]) -> list[list[float]]:
        """Tagesplan aus den Wochenend-Zeitfenstern 7/8 (für die Übernahme alter Einstellungen)."""
        day, night = slots[6], slots[7]
        night_min = int(night[0]) * 60 + int(night[1])
        plan = [list(day), list(night)]
        for i in range(1, 5):
            m = min(night_min + i, 23 * 60 + 59)
            plan.append([m // 60, m % 60, night[2]])
        return plan

    def _ensure_week(self, profile: dict[str, Any]) -> dict[str, list[list[float]]]:
        """Wochenplan des Profils; fehlt er, wird er aus dem Zeitplan (und der alten
        Wochenend-Einstellung) erzeugt: Wochentage = Zeitfenster 1–6, Wochenendtage = WE-Plan."""
        week = profile.get("week")
        if isinstance(week, dict) and len(week) == 7:
            return week
        slots = profile["slots"]
        weekend = set((self.custom or {}).get("weekend_days") or [5, 6])
        week = {
            str(d): (self._weekend_day_plan(slots) if d in weekend else [list(s) for s in slots[:6]])
            for d in range(7)
        }
        profile["week"] = week
        self._save()
        return week

    def _today(self) -> int:
        return dt_util.now().weekday()

    def _plan_day(self, day: date) -> int:
        """Wochentag (0=Mo), dessen Plan an diesem Datum gilt."""
        if self.plan_day_for is not None:
            try:
                return int(self.plan_day_for(day))
            except Exception:  # noqa: BLE001 – im Zweifel der normale Wochentag
                _LOGGER.debug("plan_day_for fehlgeschlagen für %s", day, exc_info=True)
        return day.weekday()

    async def async_send_now(self) -> None:
        """Wochenplan sofort ans Thermostat senden (Taste in der Karte bzw. 'Zeitplan speichern').

        Im Modus „Benutzerdefiniert“ wie die geplante Übertragung um Tages-/Abendzeit, also mit
        Vorbereitung (z. B. Vorheizen); sonst der normale Zeitplan.
        """
        if self.custom_active:
            await self._async_before_transfer()
        await self.coordinator.async_push_dp30()

    async def _async_before_transfer(self) -> None:
        for hook in list(self.before_transfer):
            try:
                await hook()
            except Exception:  # noqa: BLE001 – eine Zusatzfunktion darf die Übertragung nicht verhindern
                _LOGGER.warning("Vorbereitung der Übertragung für %s fehlgeschlagen", self.climate_entity, exc_info=True)

    async def async_set_custom_slot(
        self, day: Any, slot: int, time_value: Any = None, temperature: float | None = None
    ) -> None:
        """Ein Zeitfenster (1–6) eines oder mehrerer Wochentage (0=Mo … 6=So) im ausgewählten Profil ändern."""
        profile = self.profiles.get(self.selected or "")
        if profile is None:
            raise ServiceValidationError("Kein Profil ausgewählt")
        days = sorted({int(d) for d in (day if isinstance(day, (list, tuple, set)) else [day])})
        if not days or any(not 0 <= d <= 6 for d in days) or not 1 <= int(slot) <= 6:
            raise ServiceValidationError("Ungültiger Tag oder ungültiges Zeitfenster")
        week = self._ensure_week(profile)
        hm = self._fmt_time(time_value).split(":") if time_value is not None else None
        for d in days:
            entry = week[str(d)][int(slot) - 1]
            if hm is not None:
                entry[0], entry[1] = int(hm[0]), int(hm[1])
            if temperature is not None:
                entry[2] = round(max(5.0, min(35.0, float(temperature))) * 2) / 2
        self._save()
        if self.custom_active:
            # wird nur geschrieben, wenn sich der aktuelle Geräteplan dadurch ändert
            await self.coordinator.async_push_dp30()
        self._notify()

    def custom_week_copy(self) -> dict[str, list[list[float]]]:
        """Kopie des Wochenplans des ausgewählten Profils (für andere Thermostate)."""
        profile = self.profiles.get(self.selected or "")
        if profile is None:
            raise ServiceValidationError("Kein Profil ausgewählt")
        return copy.deepcopy(self._ensure_week(profile))

    async def async_set_custom_week(self, week: dict[str, list[list[float]]], activate: bool = True) -> None:
        """Ganzen Wochenplan ins ausgewählte Profil übernehmen, optional 'Benutzerdefiniert' einschalten."""
        profile = self.profiles.get(self.selected or "")
        if profile is None:
            raise ServiceValidationError("Kein Profil ausgewählt")
        profile["week"] = {str(d): [list(s) for s in week[str(d)]] for d in range(7)}
        self._save()
        if activate and not self.custom_active:
            await self.async_set_schedule_mode(CUSTOM)
            return
        if self.custom_active:
            await self.coordinator.async_push_dp30()
        self._notify()

    async def async_copy_custom_day(self, source: int, targets: list[int]) -> None:
        """Tagesplan eines Wochentags auf andere Tage kopieren."""
        profile = self.profiles.get(self.selected or "")
        if profile is None:
            raise ServiceValidationError("Kein Profil ausgewählt")
        week = self._ensure_week(profile)
        src = week[str(int(source))]
        days = {int(t) for t in targets if 0 <= int(t) <= 6 and int(t) != int(source)}
        for d in days:
            week[str(d)] = [list(s) for s in src]
        self._save()
        if self.custom_active and days:
            await self.coordinator.async_push_dp30()
        self._notify()

    # ---- Zeitplan eines Profils übernehmen (auch von einem anderen Thermostat)
    def schedule_copy(self, name: str | None = None) -> dict[str, Any]:
        """Kopie von Geräte-Zeitplan, Wochenplan und Modus eines Profils (Standard: ausgewähltes)."""
        name = name or self.selected
        if not name:
            raise ServiceValidationError("Kein Profil ausgewählt")
        profile = self._require_profile(name)
        return {
            "name": name,
            "slots": copy.deepcopy(profile["slots"]),
            "week": copy.deepcopy(self._ensure_week(profile)),
            "mode": profile.get("mode"),
        }

    async def async_apply_schedule(
        self, data: dict[str, Any], mode: str | None = None, target: str | None = None
    ) -> None:
        """Zeitplan aus ``schedule_copy`` in ein Profil übernehmen.

        Ohne ``target`` ins ausgewählte Profil. Ein Name, den es noch nicht gibt, legt ein
        neues Profil an (es wird nicht ausgewählt). Ans Thermostat geht der Plan nur, wenn
        das Ziel das ausgewählte Profil ist.
        """
        target = (target or "").strip() or self.selected
        if not target:
            raise ServiceValidationError("Kein Profil ausgewählt")
        profile = self.profiles.get(target)
        if profile is None:
            if len(self.profiles) >= MAX_PROFILES:
                raise ServiceValidationError(f"Maximal {MAX_PROFILES} Profile")
            profile = {"name": target, "icon": "mdi:calendar-clock", "period": None}
            self.profiles[target] = profile
        mode = mode or data.get("mode")
        profile["slots"] = [list(s) for s in data["slots"]]
        profile["week"] = {str(d): [list(s) for s in data["week"][str(d)]] for d in range(7)}
        if mode in ALL_MODES:
            profile["mode"] = mode
        elif "mode" not in profile:
            profile["mode"] = "5_2"
        self._save()
        if target == self.selected:
            await self._async_write_schedule(profile)
        self._notify()

    async def async_set_schedule_slot(
        self, slot: int, time_value: Any = None, temperature: float | None = None
    ) -> None:
        """Ein Zeitfenster (1–8) des Geräte-Zeitplans im ausgewählten Profil ändern.

        1–6 sind die Werktage, 7/8 Tag und Nacht am Wochenende (Modi Woche+Wochenende,
        Mo–Sa+So, täglich). Im Modus 'Benutzerdefiniert' wird nur das Profil geändert.
        """
        profile = self.profiles.get(self.selected or "")
        if profile is None:
            raise ServiceValidationError("Kein Profil ausgewählt")
        if not 1 <= int(slot) <= 8:
            raise ServiceValidationError("Ungültiges Zeitfenster")
        entry = profile["slots"][int(slot) - 1]
        if time_value is not None:
            hm = self._fmt_time(time_value).split(":")
            entry[0], entry[1] = int(hm[0]), int(hm[1])
        if temperature is not None:
            entry[2] = round(max(5.0, min(35.0, float(temperature))) * 2) / 2
        self._save()
        if not self.custom_active:
            await self._async_write_schedule(profile)
        self._notify()

    @staticmethod
    def _fmt_time(value: Any) -> str:
        if isinstance(value, time):
            return f"{value.hour:02d}:{value.minute:02d}"
        parsed = dt_util.parse_time(str(value))
        if parsed is None:
            raise ServiceValidationError(f"Ungültige Uhrzeit: {value}")
        return f"{parsed.hour:02d}:{parsed.minute:02d}"

    def _next_switch(self) -> datetime:
        """Nächste Übertragungszeit (Tages- oder Abendzeit), 1 s danach."""
        now = dt_util.now()
        tz = dt_util.get_default_time_zone()
        candidates = []
        for offset in (0, 1):
            day = now.date() + timedelta(days=offset)
            for minutes in (self.send_day, self.send_evening):
                candidates.append(datetime.combine(day, time(minutes // 60, minutes % 60, 1), tz))
        return min(c for c in candidates if c > now)

    def _device_plan(self, week: dict[str, list[list[float]]], now: datetime) -> list[list[float]]:
        """Plan, den das Thermostat (Modus 'täglich') bis zur nächsten Übertragung braucht.

        Tagsüber (Tageszeit bis Abendzeit): der Tagesplan von heute.
        Abends/nachts: Zeitfenster ab der Abendzeit von heute, eine Brücke um die
        Abendzeit mit der dann gültigen Temperatur und die Zeitfenster von morgen
        vor der Tageszeit. So muss um Mitternacht nichts geschrieben werden.
        """
        t = now.hour * 60 + now.minute
        today = now.date()
        if self.send_day <= t < self.send_evening:
            return [list(s) for s in week[str(self._plan_day(today))]]
        # a = Tag, dessen Abend läuft; b = Tag, dessen Morgen folgt (als Plan-Wochentag)
        a_date = today if t >= self.send_evening else today - timedelta(days=1)
        a = self._plan_day(a_date)
        b = self._plan_day(a_date + timedelta(days=1))
        prev = self._plan_day(a_date - timedelta(days=1))

        def key(s):
            return int(s[0]) * 60 + int(s[1])

        day_a = sorted(week[str(a)], key=key)
        if day_a == sorted(week[str(b)], key=key):
            # morgen gleich wie heute: der Tagesplan auf dem Gerät gilt weiter, nichts schreiben
            return [list(s) for s in week[str(a)]]
        before = [s for s in day_a if key(s) <= self.send_evening]
        bridge_temp = (before[-1] if before else sorted(week[str(prev)], key=key)[-1])[2]
        evening = self.send_evening
        plan = [list(s) for s in sorted(week[str(b)], key=key) if key(s) < self.send_day]
        plan.append([evening // 60, evening % 60, bridge_temp])
        plan += [list(s) for s in day_a if key(s) > evening]
        return _compact(plan)

    def _next_midnight(self) -> datetime:  # pragma: no cover - Altname
        return self._next_switch()

    def _transform(self, slots: list[ScheduleSlot]) -> list[ScheduleSlot]:
        """Tagesplan des heutigen Tages fürs Gerät (Modus 'täglich' nutzt die ersten 6 Zeitfenster)."""
        out = [ScheduleSlot(s.hour, s.minute, s.temp) for s in slots]
        profile = self.profiles.get(self.selected or "")
        if not profile:
            return out
        week = self._ensure_week(profile)
        if self.plan_adjust is not None:
            try:
                week = self.plan_adjust(week)
            except Exception:  # noqa: BLE001 - Zusatzfunktion darf die Übertragung nicht verhindern
                _LOGGER.warning("Vorheizen für %s fehlgeschlagen, Plan unverändert", self.climate_entity, exc_info=True)
        plan = self._device_plan(week, dt_util.now())
        return [ScheduleSlot(int(h), int(m), float(t)) for h, m, t in plan] + out[6:]

    @callback
    def _update_custom(self) -> None:
        """Umwandlung aktivieren/deaktivieren und Timer für den nächsten Tageswechsel setzen."""
        if self._custom_timer:
            self._custom_timer()
            self._custom_timer = None
        if not self.custom_active:
            self.coordinator.dp30_transform = None
            return
        self._ensure_week(self.profiles[self.selected])
        self.coordinator.dp30_transform = self._transform
        self._custom_timer = async_track_point_in_utc_time(
            self.hass, self._custom_switch_cb, dt_util.as_utc(self._next_switch())
        )

    async def _custom_switch_cb(self, _now: Any = None) -> None:
        self._custom_timer = None
        try:
            if self.custom_active:
                await self._async_before_transfer()
                await self.coordinator.async_push_dp30()
        except HomeAssistantError as err:
            _LOGGER.warning("Tageswechsel für %s fehlgeschlagen (%s), neuer Versuch in 5 min", self.climate_entity, err)
            self._unsubs.append(async_call_later(self.hass, 300, self._custom_switch_cb))
        self._update_custom()
        self._notify()

    # ------------------------------------------------------------------ Zeiträume
    def _period_bounds(self, per: dict[str, str]) -> tuple[datetime, datetime]:
        tz = dt_util.get_default_time_zone()
        start = datetime.combine(_as_date(per["start"]), datetime.min.time(), tz)
        end = datetime.combine(_as_date(per["end"]) + timedelta(days=1), datetime.min.time(), tz)
        return dt_util.as_utc(start), dt_util.as_utc(end)

    def _reschedule_periods(self) -> None:
        """Timer auf den nächsten Start- oder Endzeitpunkt setzen."""
        if self._period_timer:
            self._period_timer()
            self._period_timer = None
        now = dt_util.utcnow()
        points: list[datetime] = []
        for p in self.profiles.values():
            if p.get("period"):
                start, end = self._period_bounds(p["period"])
                points += [x for x in (start, end) if x > now]
        if points:
            self._period_timer = async_track_point_in_utc_time(self.hass, self._period_timer_cb, min(points))

    async def _period_timer_cb(self, _now: Any = None) -> None:
        self._period_timer = None
        try:
            await self._async_evaluate_periods()
        except HomeAssistantError as err:  # Thermostat nicht erreichbar: später erneut
            _LOGGER.warning("Profil-Zeitraum für %s fehlgeschlagen (%s), neuer Versuch in 5 min", self.climate_entity, err)
            self._unsubs.append(async_call_later(self.hass, 300, self._period_timer_cb))

    async def _async_evaluate_periods(self) -> None:
        now = dt_util.utcnow()
        due = None
        for p in self.profiles.values():
            if p.get("period"):
                start, end = self._period_bounds(p["period"])
                if start <= now < end and due is None:
                    due = p["name"]
        if self.running and self.running.get("profile") != due:
            await self._async_end_running()
        if due and not self.running:
            await self._async_start_running(due)
        # abgelaufene Zeiträume entfernen
        for p in self.profiles.values():
            if p.get("period"):
                _, end = self._period_bounds(p["period"])
                if end <= now:
                    p["period"] = None
        self._save()
        self._reschedule_periods()
        self._notify()

    async def _async_start_running(self, name: str) -> None:
        climate = self._climate()
        prev_hvac = climate.state if climate and climate.state not in INVALID else None
        self.running = {
            "profile": name,
            "return": self.selected if self.selected and self.selected != name else self.default_profile,
            "prev_hvac": prev_hvac,
        }
        await self.async_select_profile(name)
        # Der Profil-Zeitplan wirkt nur im Automatikbetrieb
        if prev_hvac == "heat" and not self.boost:
            await self._async_set_hvac("auto")

    async def _async_end_running(self) -> None:
        running = self.running
        self.running = None
        if not running:
            return
        back = running.get("return")
        if back not in self.profiles:
            back = self.default_profile
        if back:
            await self.async_select_profile(back)
        climate = self._climate()
        if running.get("prev_hvac") == "heat" and climate and climate.state == "auto" and not self.boost:
            await self._async_set_hvac("heat")

    # ------------------------------------------------------------------ Sichern
    EXPORT_VERSION = 1

    def export_data(self) -> dict[str, Any]:
        """Alle Profile als Daten (für Sicherung oder zum Übertragen auf ein anderes Thermostat)."""
        return {
            "version": self.EXPORT_VERSION,
            "climate_entity": self.climate_entity,
            "selected": self.selected,
            "profiles": copy.deepcopy(list(self.profiles.values())),
        }

    @staticmethod
    def _clean_slot(value: Any) -> list[float]:
        h, m, t = (float(x) for x in value)
        if not (0 <= h <= 23 and 0 <= m <= 59 and 5 <= t <= 35):
            raise ValueError(value)
        return [int(h), int(m), round(t * 2) / 2]

    def _clean_profile(self, raw: Any) -> dict[str, Any]:
        if not isinstance(raw, dict):
            raise ServiceValidationError("Ungültiges Profil in den Daten")
        name = str(raw.get("name") or "").strip()
        if not name:
            raise ServiceValidationError("Ein Profil in den Daten hat keinen Namen")
        try:
            slots = [self._clean_slot(x) for x in raw["slots"]]
            if len(slots) != 8:
                raise ValueError("slots")
            week = None
            if raw.get("week"):
                week = {str(d): [self._clean_slot(x) for x in raw["week"][str(d)]] for d in range(7)}
                if any(len(plan) != 6 for plan in week.values()):
                    raise ValueError("week")
        except (KeyError, TypeError, ValueError) as err:
            raise ServiceValidationError(f"Profil '{name}': ungültige Zeitfenster") from err
        mode = raw.get("mode")
        profile: dict[str, Any] = {
            "name": name,
            "icon": str(raw["icon"]) if raw.get("icon") else "mdi:calendar-clock",
            "slots": slots,
            "mode": mode if mode in ALL_MODES else None,
            "period": None,
        }
        per = raw.get("period")
        if isinstance(per, dict) and per.get("start") and per.get("end"):
            try:
                start, end = _as_date(per["start"]), _as_date(per["end"])
                if start <= end:
                    profile["period"] = {"start": start.isoformat(), "end": end.isoformat()}
            except (TypeError, ValueError):
                pass
        if week:
            profile["week"] = week
        return profile

    async def async_import(self, data: dict[str, Any], mode: str = "merge") -> dict[str, Any]:
        """Profile aus export_data übernehmen. merge: gleichnamige ersetzen, andere behalten. replace: alles ersetzen."""
        if isinstance(data, dict) and "profiles" not in data and len(data) == 1:
            inner = next(iter(data.values()))  # Antwort des Dienstes {entity_id: {...}}
            if isinstance(inner, dict) and "profiles" in inner:
                data = inner
        raw_profiles = data.get("profiles") if isinstance(data, dict) else None
        if not isinstance(raw_profiles, list) or not raw_profiles:
            raise ServiceValidationError("Keine Profile in den Daten")
        imported = [self._clean_profile(p) for p in raw_profiles]
        new = {} if mode == "replace" else copy.deepcopy(self.profiles)
        for profile in imported:
            new[profile["name"]] = profile
        if len(new) > MAX_PROFILES:
            raise ServiceValidationError(f"Maximal {MAX_PROFILES} Profile")
        # Zeiträume: Grundprofil ohne, abgelaufene und überschneidende entfernen
        today = dt_util.now().date()
        default = next(iter(new))
        taken: list[tuple[date, date]] = []
        for profile in new.values():
            per = profile.get("period")
            if not per:
                continue
            start, end = _as_date(per["start"]), _as_date(per["end"])
            if profile["name"] == default or end < today or any(start <= e and s <= end for s, e in taken):
                profile["period"] = None
            else:
                taken.append((start, end))

        old_selected = copy.deepcopy(self.profiles.get(self.selected or ""))
        self.profiles = new
        if self.running and self.running.get("profile") not in new:
            self.running = None
        if self.running and self.running.get("return") not in new:
            self.running["return"] = default
        selected = self.selected if self.selected in new else default
        self.selected = selected
        self._save()
        if new[selected] != old_selected:
            await self.async_select_profile(selected)
        await self._async_evaluate_periods()
        return {"imported": [p["name"] for p in imported], "profiles": list(new), "selected": self.selected}

    # ------------------------------------------------------------------ Boost
    async def async_start_boost(self, duration: int | None = None, temperature: float | None = None) -> None:
        climate = self._climate()
        if not climate or climate.state in INVALID:
            raise HomeAssistantError("Thermostat nicht verfügbar")
        minutes = int(duration or self.boost_duration)
        temp = float(temperature or self.boost_temperature)
        until = dt_util.utcnow() + timedelta(minutes=minutes)
        if not self.boost:
            self.boost = {"prev_mode": climate.state, "prev_temp": climate.attributes.get("temperature")}
        self.boost.update({"until": until.isoformat(), "temperature": temp, "minutes": minutes})
        self._save()
        self._changing_mode = True
        try:
            if climate.state != "heat":
                await self.hass.services.async_call(
                    "climate", "set_hvac_mode", {"entity_id": self.climate_entity, "hvac_mode": "heat"}, blocking=True
                )
            await self.hass.services.async_call(
                "climate", "set_temperature", {"entity_id": self.climate_entity, "temperature": temp}, blocking=True
            )
        finally:
            self._changing_mode = False
        self._schedule_boost_end(until)
        self._notify()

    def _schedule_boost_end(self, until: datetime) -> None:
        if self._boost_timer:
            self._boost_timer()
        self._boost_timer = async_track_point_in_utc_time(self.hass, self._boost_end_cb, until)

    async def _boost_end_cb(self, _now: Any = None) -> None:
        self._boost_timer = None
        try:
            await self.async_stop_boost()
        except HomeAssistantError as err:
            _LOGGER.warning("Boost-Ende für %s fehlgeschlagen (%s), neuer Versuch in 5 min", self.climate_entity, err)
            self._unsubs.append(async_call_later(self.hass, 300, self._boost_end_cb))

    async def async_stop_boost(self, restore: bool = True) -> None:
        if not self.boost:
            return
        boost = self.boost
        self.boost = None
        if self._boost_timer:
            self._boost_timer()
            self._boost_timer = None
        self._save()
        if restore:
            prev_mode = boost.get("prev_mode")
            prev_temp = boost.get("prev_temp")
            if prev_mode == "heat" and prev_temp is not None:
                self._changing_mode = True
                try:
                    await self.hass.services.async_call(
                        "climate", "set_temperature",
                        {"entity_id": self.climate_entity, "temperature": prev_temp}, blocking=True,
                    )
                finally:
                    self._changing_mode = False
            elif prev_mode and prev_mode != "heat":
                await self._async_set_hvac(prev_mode)
        self._notify()

    @callback
    def _on_climate_change(self, event: Event) -> None:
        if not self.boost or self._changing_mode:
            return
        new_state = event.data.get("new_state")
        state = new_state.state if new_state else None
        if state in INVALID:
            return
        # Wechselt jemand selbst auf Auto oder Aus, endet der Boost ohne Rückstellung.
        # "off" durch die Fensterabschaltung beendet den Boost nicht.
        if state == "auto" or (state == "off" and not self.coordinator.contact_guard.paused):
            self.hass.async_create_task(self.async_stop_boost(restore=False))

    # ------------------------------------------------------------------ Status für Entität/Karte
    def as_attributes(self) -> dict[str, Any]:
        tz = dt_util.get_default_time_zone()
        boost = None
        if self.boost:
            until = dt_util.parse_datetime(self.boost["until"])
            boost = {
                "until": until.astimezone(tz).isoformat() if until else None,
                "temperature": self.boost.get("temperature"),
            }
        default = self.default_profile
        attrs = {
            "profiles": [
                {
                    "name": p["name"],
                    "icon": p.get("icon"),
                    "mode": p.get("mode"),
                    "default": p["name"] == default,
                    "period": copy.deepcopy(p.get("period")),
                }
                for p in self.profiles.values()
            ],
            "selected_profile": self.selected,
            "schedule_mode": self.schedule_mode,
            "custom": {
                "active": self.custom_active,
                "today": self._today(),
                # Kopie: sonst erkennt HA Änderungen nicht (gleiches Objekt im alten Zustand)
                "week": (
                    copy.deepcopy(self._ensure_week(self.profiles[self.selected]))
                    if self.custom_active
                    else None
                ),
                "next_switch": self._next_switch().isoformat() if self.custom_active else None,
                "send_times": [_fmt_minutes(self.send_day), _fmt_minutes(self.send_evening)],
            },
            "running_period": (self.running or {}).get("profile"),
            "boost": boost,
            "boost_duration": self.boost_duration,
            "boost_temperature": self.boost_temperature,
        }
        # Zusatzfunktionen: nur wenn eingeschaltet, sonst bleiben die Attribute wie bisher
        if self.plan_day_for is not None:
            attrs["custom"]["plan_today"] = self._plan_day(dt_util.now().date())
        if self.automatic:
            attrs["automatic"] = dict(self.automatic)
        if self.preheat_info is not None:
            attrs["preheat"] = self.preheat_info()
        return attrs
