"""Zeitplan-Profile mit Zeiträumen und Boost für ein Thermostat."""
from __future__ import annotations

from datetime import date, datetime, timedelta
import logging
from typing import TYPE_CHECKING, Any, Callable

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
    DEFAULT_BOOST_DURATION,
    DEFAULT_BOOST_TEMPERATURE,
    DOMAIN,
)

if TYPE_CHECKING:
    from . import EzaiotBridgeCoordinator

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
MAX_PROFILES = 20
SCHEDULE_MODES = ("5_2", "6_1", "7")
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

        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.profiles.{entry.entry_id}")
        self.profiles: dict[str, dict[str, Any]] = {}
        self.selected: str | None = None
        # laufender Zeitraum: {"profile", "return", "prev_hvac"}
        self.running: dict[str, Any] | None = None
        self.boost: dict[str, Any] | None = None

        self._period_timer: CALLBACK_TYPE | None = None
        self._boost_timer: CALLBACK_TYPE | None = None
        self._unsubs: list[CALLBACK_TYPE] = []
        self._listeners: list[Callable[[], None]] = []
        self._changing_mode = False
        self._ignore_device_until: datetime | None = None
        self._started = False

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

    async def _startup_check(self, _now: Any = None) -> None:
        if self.boost:
            until = dt_util.parse_datetime(self.boost["until"])
            if until is None or until <= dt_util.utcnow():
                await self._boost_end_cb()
        try:
            await self._async_evaluate_periods()
        except HomeAssistantError as err:
            _LOGGER.warning("Profil-Zeiträume für %s nicht umsetzbar (%s), neuer Versuch in 5 min", self.climate_entity, err)
            self._unsubs.append(async_call_later(self.hass, 300, self._startup_check))

    @callback
    def async_stop(self) -> None:
        for unsub in (self._period_timer, self._boost_timer):
            if unsub:
                unsub()
        self._period_timer = self._boost_timer = None
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    # ------------------------------------------------------------------ Hilfen
    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {
                "profiles": list(self.profiles.values()),
                "selected": self.selected,
                "running": self.running,
                "boost": self.boost,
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
        self.coordinator.notify_listeners()
        await self.coordinator.async_push_dp30()
        mode = profile.get("mode")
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
        if mode not in SCHEDULE_MODES:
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
        self.profiles[name] = {
            "name": name,
            "icon": icon or ("mdi:home-outline" if not self.profiles else "mdi:calendar-clock"),
            "slots": _slots_to_list(self.coordinator.state.slots),
            "mode": self._current_mode(),
            "period": None,
        }
        self.selected = name
        self._save()
        self._notify()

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
        return {
            "profiles": [
                {
                    "name": p["name"],
                    "icon": p.get("icon"),
                    "mode": p.get("mode"),
                    "default": p["name"] == default,
                    "period": p.get("period"),
                }
                for p in self.profiles.values()
            ],
            "selected_profile": self.selected,
            "running_period": (self.running or {}).get("profile"),
            "boost": boost,
            "boost_duration": self.boost_duration,
            "boost_temperature": self.boost_temperature,
        }
