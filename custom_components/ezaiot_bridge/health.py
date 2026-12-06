"""Reparaturhinweis, wenn Entitäten der Bridge fehlen (standardmäßig aus)."""
from __future__ import annotations

from datetime import timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.event import async_call_later, async_track_time_interval

from .const import (
    CONF_CLIMATE_ENTITY,
    CONF_CONTACT_SENSORS,
    CONF_DP30_ENTITY,
    CONF_DP106_ENTITY,
    CONF_NAME,
    CONF_REPAIR_HINTS,
    DOMAIN,
)

STARTUP_GRACE = 60  # s: tuya_local braucht nach dem Start etwas, bis alles da ist
CHECK_INTERVAL = timedelta(minutes=30)


class HealthCheck:
    """Legt unter Einstellungen → Reparaturen einen Hinweis an, solange Entitäten fehlen."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.enabled: bool = bool(entry.options.get(CONF_REPAIR_HINTS, False))
        self.issue_id = f"missing_entities_{entry.entry_id}"
        self._unsubs: list[CALLBACK_TYPE] = []

    def _entities(self) -> list[str]:
        data = self.entry.data
        ids = [data.get(CONF_CLIMATE_ENTITY), data.get(CONF_DP30_ENTITY), data.get(CONF_DP106_ENTITY)]
        ids += list(self.entry.options.get(CONF_CONTACT_SENSORS, []))
        return [entity_id for entity_id in ids if entity_id]

    def missing(self) -> list[str]:
        return [entity_id for entity_id in self._entities() if self.hass.states.get(entity_id) is None]

    async def async_start(self) -> None:
        if not self.enabled:
            ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)
            return
        self._unsubs.append(async_call_later(self.hass, STARTUP_GRACE, self._scheduled_check))
        self._unsubs.append(async_track_time_interval(self.hass, self._scheduled_check, CHECK_INTERVAL))

    @callback
    def async_stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)

    @callback
    def _scheduled_check(self, _now: Any = None) -> None:
        self.check()

    @callback
    def check(self) -> list[str]:
        missing = self.missing()
        if missing:
            ir.async_create_issue(
                self.hass,
                DOMAIN,
                self.issue_id,
                is_fixable=False,
                severity=ir.IssueSeverity.WARNING,
                translation_key="missing_entities",
                translation_placeholders={
                    "name": self.entry.data.get(CONF_NAME, self.entry.title),
                    "entities": ", ".join(missing),
                },
            )
        else:
            ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)
        return missing
