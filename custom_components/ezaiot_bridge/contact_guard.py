"""Fenster-/Türkontakt-Logik: Heizung bei offenem Kontakt aus, bei allen geschlossen wieder an."""
from __future__ import annotations

import logging
from datetime import datetime, timedelta
from typing import Any, Callable

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    CONF_CLIMATE_ENTITY,
    CONF_CLOSE_DELAY,
    CONF_CONTACT_SENSORS,
    CONF_OPEN_DELAY,
    DEFAULT_CLOSE_DELAY,
    DEFAULT_OPEN_DELAY,
    DOMAIN,
)

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
OPEN_STATES = ("on", "open")
INVALID_CLIMATE_STATES = (None, STATE_UNAVAILABLE, STATE_UNKNOWN)


class ContactGuard:
    """Schaltet das Thermostat aus, solange einer der Kontakte offen ist.

    - Öffnet ein Kontakt, wird nach ``open_delay`` Sekunden ausgeschaltet und der
      vorherige Modus (z. B. ``auto`` oder ``heat``) gemerkt.
    - Sind alle Kontakte wieder geschlossen, wird nach ``close_delay`` Sekunden der
      gemerkte Modus wiederhergestellt.
    - Schaltet jemand die Heizung in der Zwischenzeit selbst ein, wird das respektiert.
    - Der Zustand wird gespeichert, damit ein Neustart von Home Assistant die
      Wiederherstellung nicht verhindert.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.climate_entity: str = entry.data[CONF_CLIMATE_ENTITY]
        options = entry.options
        self.sensors: list[str] = list(options.get(CONF_CONTACT_SENSORS, []))
        self.open_delay: float = float(options.get(CONF_OPEN_DELAY, DEFAULT_OPEN_DELAY))
        self.close_delay: float = float(options.get(CONF_CLOSE_DELAY, DEFAULT_CLOSE_DELAY))

        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.contact_guard.{entry.entry_id}")
        self.enabled: bool = True
        self.paused: bool = False  # Heizung wurde von uns wegen offenem Kontakt ausgeschaltet
        self.previous_mode: str | None = None

        self._off_timer: CALLBACK_TYPE | None = None
        self._restore_timer: CALLBACK_TYPE | None = None
        # Zeitpunkte der laufenden Timer (für den Countdown in der Karte)
        self.off_at: datetime | None = None
        self.restore_at: datetime | None = None
        self._unsubs: list[CALLBACK_TYPE] = []
        self._listeners: list[Callable[[], None]] = []

    # ------------------------------------------------------------------ Listener
    def add_listener(self, update_callback: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(update_callback)
        return lambda: self._listeners.remove(update_callback)

    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    # ------------------------------------------------------------------ Status
    @property
    def open_sensors(self) -> list[str]:
        result = []
        for entity_id in self.sensors:
            state = self.hass.states.get(entity_id)
            if state and state.state in OPEN_STATES:
                result.append(entity_id)
        return result

    @property
    def any_open(self) -> bool:
        return bool(self.open_sensors)

    def _climate_state(self) -> str | None:
        state = self.hass.states.get(self.climate_entity)
        return state.state if state else None

    # ------------------------------------------------------------------ Lebenszyklus
    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        self.enabled = bool(data.get("enabled", True))
        self.paused = bool(data.get("paused", False))
        self.previous_mode = data.get("previous_mode")

        if self.sensors:
            self._unsubs.append(
                async_track_state_change_event(self.hass, self.sensors, self._on_contact_change)
            )
        self._unsubs.append(
            async_track_state_change_event(self.hass, [self.climate_entity], self._on_climate_change)
        )
        self.evaluate()

    @callback
    def async_stop(self) -> None:
        self._cancel_off()
        self._cancel_restore()
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    async def async_set_enabled(self, enabled: bool) -> None:
        self.enabled = enabled
        self._save()
        if not enabled:
            self._cancel_off()
            self._cancel_restore()
            if self.paused:
                # Logik abgeschaltet, während die Heizung pausiert war: sofort wiederherstellen
                await self._async_restore(force=True)
        self.evaluate()
        self._notify()

    # ------------------------------------------------------------------ Ereignisse
    @callback
    def _on_contact_change(self, event: Event) -> None:
        self.evaluate()
        self._notify()

    @callback
    def _on_climate_change(self, event: Event) -> None:
        new_state = event.data.get("new_state")
        state = new_state.state if new_state else None
        if self.paused and state not in INVALID_CLIMATE_STATES and state != "off":
            # Jemand hat die Heizung selbst wieder eingeschaltet: nicht mehr eingreifen
            _LOGGER.debug("%s manuell eingeschaltet, Kontakt-Pause aufgehoben", self.climate_entity)
            self.paused = False
            self.previous_mode = None
            self._cancel_restore()
            self._save()
            self._notify()

    # ------------------------------------------------------------------ Logik
    @callback
    def evaluate(self) -> None:
        if not self.enabled or not self.sensors:
            self._cancel_off()
            self._cancel_restore()
            return

        if self.any_open:
            self._cancel_restore()
            if not self.paused and self._off_timer is None:
                self._off_timer = async_call_later(self.hass, self.open_delay, self._off_timer_fired)
                self.off_at = dt_util.utcnow() + timedelta(seconds=self.open_delay)
        else:
            self._cancel_off()
            if self.paused and self._restore_timer is None:
                self._restore_timer = async_call_later(
                    self.hass, self.close_delay, self._restore_timer_fired
                )
                self.restore_at = dt_util.utcnow() + timedelta(seconds=self.close_delay)

    async def _off_timer_fired(self, _now: Any) -> None:
        self._off_timer = None
        self.off_at = None
        if not self.enabled or not self.any_open or self.paused:
            self._notify()
            return
        current = self._climate_state()
        if current in INVALID_CLIMATE_STATES or current == "off":
            # Heizung ist schon aus (oder nicht erreichbar): nichts zu merken
            self._notify()
            return
        self.previous_mode = current
        self.paused = True
        self._save()
        _LOGGER.info(
            "%s: Kontakt offen (%s), Heizung aus (vorher %s)",
            self.climate_entity,
            ", ".join(self.open_sensors),
            current,
        )
        await self.hass.services.async_call(
            "climate",
            "set_hvac_mode",
            {"entity_id": self.climate_entity, "hvac_mode": "off"},
            blocking=True,
        )
        self._notify()

    async def _restore_timer_fired(self, _now: Any) -> None:
        self._restore_timer = None
        self.restore_at = None
        if self.any_open:
            self._notify()
            return
        await self._async_restore()
        self._notify()

    async def _async_restore(self, force: bool = False) -> None:
        if not self.paused:
            return
        mode = self.previous_mode
        self.paused = False
        self.previous_mode = None
        self._save()
        self._notify()

        current = self._climate_state()
        if current != "off" and not force:
            return
        state = self.hass.states.get(self.climate_entity)
        hvac_modes = state.attributes.get("hvac_modes", []) if state else []
        if not mode or (hvac_modes and mode not in hvac_modes):
            return
        _LOGGER.info("%s: alle Kontakte geschlossen, Modus %s wiederhergestellt", self.climate_entity, mode)
        await self.hass.services.async_call(
            "climate",
            "set_hvac_mode",
            {"entity_id": self.climate_entity, "hvac_mode": mode},
            blocking=True,
        )

    # ------------------------------------------------------------------ Hilfen
    def _cancel_off(self) -> None:
        if self._off_timer:
            self._off_timer()
            self._off_timer = None
        self.off_at = None

    def _cancel_restore(self) -> None:
        if self._restore_timer:
            self._restore_timer()
            self._restore_timer = None
        self.restore_at = None

    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {
                "enabled": self.enabled,
                "paused": self.paused,
                "previous_mode": self.previous_mode,
            },
            1,
        )
