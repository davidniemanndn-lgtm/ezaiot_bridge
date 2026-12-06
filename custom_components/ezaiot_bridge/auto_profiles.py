"""Profile automatisch wählen: bei Abwesenheit und nach Kalender-Terminen (standardmäßig aus)."""
from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.helpers.storage import Store

from .const import (
    CONF_AWAY_DELAY,
    CONF_AWAY_PERSONS,
    CONF_AWAY_PROFILE,
    CONF_AWAY_RETURN_ZONE,
    CONF_CALENDAR_ENTITY,
    DEFAULT_AWAY_DELAY,
    DOMAIN,
)

if TYPE_CHECKING:
    from .profiles import ProfileManager

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
STARTUP_DELAY = 30  # s, nach den Zeiträumen der Profile (20 s)
RETRY_DELAY = 300
UNKNOWN = (None, STATE_UNAVAILABLE, STATE_UNKNOWN)
REASON_AWAY = "away"
REASON_CALENDAR = "calendar"


class AutoProfiles:
    """Wählt vorübergehend ein Profil und stellt danach das vorherige wieder her.

    Vorrang: ein laufender Zeitraum aus der Karte, dann ein Kalender-Termin, dann
    Abwesenheit. Wählt jemand in der Zwischenzeit selbst ein Profil, wird nichts
    zurückgestellt und das automatische Profil nicht erneut erzwungen, bis der Anlass
    vorbei ist.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, profiles: ProfileManager) -> None:
        self.hass = hass
        self.profiles = profiles
        options = entry.options
        self.persons: list[str] = list(options.get(CONF_AWAY_PERSONS) or [])
        self.away_profile: str = str(options.get(CONF_AWAY_PROFILE) or "").strip()
        try:
            self.away_delay = max(0.0, float(options.get(CONF_AWAY_DELAY, DEFAULT_AWAY_DELAY)))
        except (TypeError, ValueError):
            self.away_delay = float(DEFAULT_AWAY_DELAY)
        self.return_zone: str | None = options.get(CONF_AWAY_RETURN_ZONE) or None
        self.calendar: str | None = options.get(CONF_CALENDAR_ENTITY) or None

        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.auto_profiles.{entry.entry_id}")
        # Profil, das wir gewählt haben, und das Profil davor
        self.override: str | None = None
        self.base: str | None = None
        self.reason: str | None = None
        # Vom Benutzer abgelehntes automatisches Profil (bis der Anlass endet)
        self.dismissed: str | None = None
        self.away_active = False

        self._away_timer: CALLBACK_TYPE | None = None
        self._retry: CALLBACK_TYPE | None = None
        self._unsubs: list[CALLBACK_TYPE] = []
        self._ready = False
        self._busy = False

    @property
    def enabled(self) -> bool:
        return bool((self.persons and self.away_profile) or self.calendar)

    # ------------------------------------------------------------------ Lebenszyklus
    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        if not self.enabled:
            if data:
                await self._store.async_remove()
            return
        self.override = data.get("override")
        self.base = data.get("base")
        self.reason = data.get("reason")
        self.dismissed = data.get("dismissed")
        self._publish()

        watched = list(self.persons) if self.away_profile else []
        if self.return_zone and watched:
            watched.append(self.return_zone)
        if self.calendar:
            watched.append(self.calendar)
        if watched:
            self._unsubs.append(async_track_state_change_event(self.hass, watched, self._on_state_change))
        self._unsubs.append(self.profiles.add_listener(self._on_profiles_changed))
        # Nach einem Neustart: war die Abwesenheit aktiv und sind noch alle weg, sofort weiter
        if data.get("away_active") and self._away_condition():
            self.away_active = True
        self._update_away_timer()
        self._unsubs.append(async_call_later(self.hass, STARTUP_DELAY, self._startup))

    @callback
    def async_stop(self) -> None:
        for unsub in (self._away_timer, self._retry):
            if unsub:
                unsub()
        self._away_timer = self._retry = None
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        if self.profiles.automatic is not None:
            self.profiles.automatic = None

    async def _startup(self, _now: Any = None) -> None:
        self._ready = True
        await self.async_evaluate()

    # ------------------------------------------------------------------ Zustand
    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {
                "override": self.override,
                "base": self.base,
                "reason": self.reason,
                "dismissed": self.dismissed,
                "away_active": self.away_active,
            },
            1,
        )

    def _publish(self) -> None:
        self.profiles.automatic = (
            {"profile": self.override, "reason": self.reason} if self.override else None
        )

    def _match_profile(self, name: str | None) -> str | None:
        if not name:
            return None
        wanted = str(name).strip().casefold()
        for profile in self.profiles.profiles:
            if profile.casefold() == wanted:
                return profile
        return None

    # ------------------------------------------------------------------ Abwesenheit
    def _away_condition(self) -> bool:
        if not self.persons or not self.away_profile:
            return False
        states = [self.hass.states.get(entity_id) for entity_id in self.persons]
        if any(state is None or state.state in UNKNOWN for state in states):
            return False  # unklar: lieber nichts tun
        if any(state.state == "home" for state in states):
            return False
        if self.return_zone:
            zone = self.hass.states.get(self.return_zone)
            zone_name = zone.name if zone else None
            if zone_name and any(state.state == zone_name for state in states):
                return False  # auf dem Heimweg
        return True

    @callback
    def _update_away_timer(self) -> None:
        if self._away_condition():
            if not self.away_active and self._away_timer is None:
                self._away_timer = async_call_later(self.hass, self.away_delay * 60, self._away_timer_fired)
            return
        if self._away_timer:
            self._away_timer()
            self._away_timer = None
        if self.away_active:
            self.away_active = False
            self._save()

    async def _away_timer_fired(self, _now: Any) -> None:
        self._away_timer = None
        if self._away_condition():
            self.away_active = True
            self._save()
            await self.async_evaluate()

    # ------------------------------------------------------------------ Kalender
    def _calendar_profile(self) -> str | None:
        if not self.calendar:
            return None
        state = self.hass.states.get(self.calendar)
        if not state or state.state != "on":
            return None
        return self._match_profile(state.attributes.get("message"))

    # ------------------------------------------------------------------ Auswertung
    def desired(self) -> tuple[str | None, str | None]:
        calendar = self._calendar_profile()
        if calendar:
            return calendar, REASON_CALENDAR
        if self.away_active:
            away = self._match_profile(self.away_profile)
            if away:
                return away, REASON_AWAY
        return None, None

    @callback
    def _on_state_change(self, event: Event) -> None:
        if event.data.get("entity_id") != self.calendar:
            self._update_away_timer()
        if self._ready:
            self.hass.async_create_task(self.async_evaluate())

    @callback
    def _on_profiles_changed(self) -> None:
        if self._ready and not self._busy:
            self.hass.async_create_task(self.async_evaluate())

    async def async_evaluate(self) -> None:
        if self._busy or not self._ready:
            return
        if self.profiles.running:
            return  # Zeitraum aus der Karte hat Vorrang; danach geht es hier weiter
        self._busy = True
        try:
            await self._async_apply()
        except HomeAssistantError as err:
            _LOGGER.warning("Automatisches Profil für %s nicht umsetzbar (%s), neuer Versuch in 5 min",
                            self.profiles.climate_entity, err)
            if self._retry is None:
                self._retry = async_call_later(self.hass, RETRY_DELAY, self._retry_cb)
        finally:
            self._busy = False

    async def _retry_cb(self, _now: Any) -> None:
        self._retry = None
        await self.async_evaluate()

    async def _async_apply(self) -> None:
        desired, reason = self.desired()
        selected = self.profiles.selected
        if desired is None and self.dismissed is not None:
            self.dismissed = None
            self._save()

        if self.override:
            if selected != self.override:
                # Jemand hat selbst umgestellt: nicht zurückstellen und nicht dagegen arbeiten
                _LOGGER.info("%s: Profil von Hand gewählt, automatisches Profil %s beendet",
                             self.profiles.climate_entity, self.override)
                self.dismissed = desired
                self._clear()
                return
            if desired == self.override:
                if reason != self.reason:
                    self.reason = reason
                    self._changed()
                return
            if desired is None:
                back = self.base if self.base in self.profiles.profiles else self.profiles.default_profile
                _LOGGER.info("%s: %s vorbei, zurück zu %s", self.profiles.climate_entity, self.reason, back)
                self._clear()
                if back and back != selected:
                    await self.profiles.async_select_profile(back)
                return
            # anderer Anlass (z. B. Termin während der Abwesenheit): umschalten, Basis bleibt
            self.override, self.reason = desired, reason
            self._changed()
            await self.profiles.async_select_profile(desired)
            return

        if desired and desired != selected and desired != self.dismissed:
            _LOGGER.info("%s: %s, Profil %s (vorher %s)", self.profiles.climate_entity, reason, desired, selected)
            self.base, self.override, self.reason = selected, desired, reason
            self._changed()
            await self.profiles.async_select_profile(desired)

    def _clear(self) -> None:
        self.override = self.base = self.reason = None
        self._changed()

    def _changed(self) -> None:
        self._save()
        self._publish()
        self.profiles._notify()  # noqa: SLF001 – Attribute der Profil-Auswahl aktualisieren
