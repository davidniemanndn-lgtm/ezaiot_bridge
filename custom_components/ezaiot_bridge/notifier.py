"""Benachrichtigungen: Fenster lange offen, Thermostat nicht erreichbar (standardmäßig aus)."""
from __future__ import annotations

import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event

from .const import (
    CONF_CONTACT_SENSORS,
    CONF_NOTIFY_OFFLINE_MINUTES,
    CONF_NOTIFY_SERVICE,
    CONF_NOTIFY_WINDOW_MINUTES,
    DEFAULT_NOTIFY_OFFLINE_MINUTES,
    DEFAULT_NOTIFY_WINDOW_MINUTES,
)

_LOGGER = logging.getLogger(__name__)

OPEN_STATES = ("on", "open")

MESSAGES = {
    "de": {
        "window": "{contacts} seit {minutes} Minuten offen.",
        "offline": "Das Thermostat ist seit {minutes} Minuten nicht erreichbar.",
        "online": "Das Thermostat ist wieder erreichbar.",
    },
    "en": {
        "window": "{contacts} open for {minutes} minutes.",
        "offline": "The thermostat has been unavailable for {minutes} minutes.",
        "online": "The thermostat is available again.",
    },
}


def _minutes(value: Any, default: int) -> float:
    try:
        return max(0.0, float(value))
    except (TypeError, ValueError):
        return float(default)


class Notifier:
    """Schickt einmalig eine Nachricht, wenn ein Kontakt zu lange offen oder das Thermostat weg ist.

    Ohne Benachrichtigungsdienst oder mit 0 Minuten passiert nichts.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, name: str, climate_entity: str) -> None:
        self.hass = hass
        self.name = name
        self.climate_entity = climate_entity
        options = entry.options
        self.service: str = str(options.get(CONF_NOTIFY_SERVICE) or "").strip()
        self.sensors: list[str] = list(options.get(CONF_CONTACT_SENSORS, []))
        self.window_minutes = _minutes(options.get(CONF_NOTIFY_WINDOW_MINUTES), DEFAULT_NOTIFY_WINDOW_MINUTES)
        self.offline_minutes = _minutes(options.get(CONF_NOTIFY_OFFLINE_MINUTES), DEFAULT_NOTIFY_OFFLINE_MINUTES)

        self._window_timer: CALLBACK_TYPE | None = None
        self._offline_timer: CALLBACK_TYPE | None = None
        self.window_sent = False
        self.offline_sent = False
        self._unsubs: list[CALLBACK_TYPE] = []

    @property
    def active(self) -> bool:
        return bool(self.service) and (self.window_minutes > 0 or self.offline_minutes > 0)

    # ------------------------------------------------------------------ Lebenszyklus
    async def async_start(self) -> None:
        if not self.service:
            return
        if self.window_minutes > 0 and self.sensors:
            self._unsubs.append(
                async_track_state_change_event(self.hass, self.sensors, self._on_contact_change)
            )
            self._evaluate_window()
        if self.offline_minutes > 0:
            self._unsubs.append(
                async_track_state_change_event(self.hass, [self.climate_entity], self._on_climate_change)
            )
            self._evaluate_offline()

    @callback
    def async_stop(self) -> None:
        self._cancel_window()
        self._cancel_offline()
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    # ------------------------------------------------------------------ Fenster
    def _open_sensors(self) -> list[str]:
        return [
            entity_id
            for entity_id in self.sensors
            if (state := self.hass.states.get(entity_id)) and state.state in OPEN_STATES
        ]

    @callback
    def _on_contact_change(self, event: Event) -> None:
        self._evaluate_window()

    @callback
    def _evaluate_window(self) -> None:
        if self._open_sensors():
            if self._window_timer is None and not self.window_sent:
                self._window_timer = async_call_later(
                    self.hass, self.window_minutes * 60, self._window_timer_fired
                )
        else:
            self._cancel_window()
            self.window_sent = False

    async def _window_timer_fired(self, _now: Any) -> None:
        self._window_timer = None
        open_ids = self._open_sensors()
        if not open_ids or self.window_sent:
            return
        self.window_sent = True
        names = ", ".join(
            (self.hass.states.get(entity_id).attributes.get("friendly_name") or entity_id)
            for entity_id in open_ids
        )
        await self._send("window", contacts=names, minutes=round(self.window_minutes))

    def _cancel_window(self) -> None:
        if self._window_timer:
            self._window_timer()
            self._window_timer = None

    # ------------------------------------------------------------------ Erreichbarkeit
    def _climate_unavailable(self) -> bool:
        state = self.hass.states.get(self.climate_entity)
        return state is None or state.state == STATE_UNAVAILABLE

    @callback
    def _on_climate_change(self, event: Event) -> None:
        self._evaluate_offline()

    @callback
    def _evaluate_offline(self) -> None:
        if self._climate_unavailable():
            if self._offline_timer is None and not self.offline_sent:
                self._offline_timer = async_call_later(
                    self.hass, self.offline_minutes * 60, self._offline_timer_fired
                )
            return
        self._cancel_offline()
        if self.offline_sent:
            self.offline_sent = False
            self.hass.async_create_task(self._send("online"))

    async def _offline_timer_fired(self, _now: Any) -> None:
        self._offline_timer = None
        if not self._climate_unavailable() or self.offline_sent:
            return
        self.offline_sent = True
        await self._send("offline", minutes=round(self.offline_minutes))

    def _cancel_offline(self) -> None:
        if self._offline_timer:
            self._offline_timer()
            self._offline_timer = None

    # ------------------------------------------------------------------ Senden
    async def _send(self, key: str, **values: Any) -> None:
        lang = "de" if str(self.hass.config.language or "").lower().startswith("de") else "en"
        message = MESSAGES[lang][key].format(**values)
        title = f"EZAIoT · {self.name}"
        domain, _, service = self.service.partition(".")
        if not service:
            domain, service = "notify", self.service
        try:
            if self.hass.services.has_service(domain, service):
                await self.hass.services.async_call(
                    domain, service, {"title": title, "message": message}, blocking=True
                )
            elif domain == "notify" and self.hass.states.get(self.service):
                # Neue Benachrichtigungs-Entitäten (notify.send_message)
                await self.hass.services.async_call(
                    "notify",
                    "send_message",
                    {"entity_id": self.service, "title": title, "message": message},
                    blocking=True,
                )
            else:
                _LOGGER.warning("%s: Benachrichtigungsdienst %s nicht gefunden", self.name, self.service)
        except Exception as err:  # noqa: BLE001 – eine fehlgeschlagene Nachricht darf nichts blockieren
            _LOGGER.warning("%s: Benachrichtigung fehlgeschlagen: %s", self.name, err)
