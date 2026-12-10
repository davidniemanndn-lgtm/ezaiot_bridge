"""Reparaturmeldungen: Thermostat ausgefallen und fehlende Entitäten (beide standardmäßig an)."""
from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.util import dt as dt_util

from .const import (
    CONF_CLIMATE_ENTITY,
    CONF_CONTACT_SENSORS,
    CONF_DP30_ENTITY,
    CONF_DP106_ENTITY,
    CONF_NAME,
    CONF_OUTAGE_ISSUE,
    CONF_OUTAGE_MINUTES,
    CONF_REPAIR_HINTS,
    DEFAULT_OUTAGE_ISSUE,
    DEFAULT_OUTAGE_MINUTES,
    DEFAULT_REPAIR_HINTS,
    DOMAIN,
)

STARTUP_GRACE = 60  # s: tuya_local braucht nach dem Start etwas, bis alles da ist
CHECK_INTERVAL = timedelta(minutes=30)
README_OUTAGE = "https://github.com/davidniemanndn-lgtm/ezaiot_bridge#outage-notice"


def outage_minutes(options: dict[str, Any]) -> float:
    """Wartezeit bis zur Ausfall-Meldung in Minuten (mindestens 1)."""
    try:
        return max(1.0, float(options.get(CONF_OUTAGE_MINUTES, DEFAULT_OUTAGE_MINUTES)))
    except (TypeError, ValueError):
        return float(DEFAULT_OUTAGE_MINUTES)


class HealthCheck:
    """Legt unter Einstellungen → Reparaturen einen Hinweis an, solange Entitäten fehlen."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.enabled: bool = bool(entry.options.get(CONF_REPAIR_HINTS, DEFAULT_REPAIR_HINTS))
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


class OutageWatch:
    """Reparaturmeldung, wenn das Thermostat länger als die Wartezeit nicht erreichbar ist.

    Gemeinsamer Standard aller Integrationen des Nutzers: standardmäßig an, eine Meldung
    pro Eintrag (``outage_<entry_id>``), verschwindet von selbst, sobald das Thermostat
    wieder Daten liefert. Nach einem Neustart wird erst nach der Wartezeit gemeldet.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, name: str, climate_entity: str) -> None:
        self.hass = hass
        self.name = name
        self.climate_entity = climate_entity
        self.enabled: bool = bool(entry.options.get(CONF_OUTAGE_ISSUE, DEFAULT_OUTAGE_ISSUE))
        self.minutes = outage_minutes(entry.options)
        self.issue_id = f"outage_{entry.entry_id}"
        self._since: datetime | None = None
        self._timer: CALLBACK_TYPE | None = None
        self._unsubs: list[CALLBACK_TYPE] = []

    def unavailable(self) -> bool:
        state = self.hass.states.get(self.climate_entity)
        return state is None or state.state == STATE_UNAVAILABLE

    async def async_start(self) -> None:
        # Alte Meldung aus der Zeit vor dem Neustart entfernen; neu gemeldet wird erst nach der Wartezeit
        ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)
        if not self.enabled:
            return
        self._unsubs.append(
            async_track_state_change_event(self.hass, [self.climate_entity], self._on_change)
        )
        self._evaluate()

    @callback
    def async_stop(self) -> None:
        self._cancel_timer()
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)

    @callback
    def _on_change(self, _event: Event) -> None:
        self._evaluate()

    @callback
    def _evaluate(self) -> None:
        if self.unavailable():
            if self._since is None:
                self._since = dt_util.utcnow()
            if self._timer is None:
                self._timer = async_call_later(self.hass, self.minutes * 60, self._timer_fired)
            return
        # wieder erreichbar: Meldung verschwindet von selbst
        self._since = None
        self._cancel_timer()
        ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)

    @callback
    def _timer_fired(self, _now: Any) -> None:
        self._timer = None
        if not self.unavailable():
            return
        since = dt_util.as_local(self._since or dt_util.utcnow())
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            self.issue_id,
            is_fixable=False,
            is_persistent=False,
            severity=ir.IssueSeverity.ERROR,
            learn_more_url=README_OUTAGE,
            translation_key="outage",
            translation_placeholders={
                "name": self.name,
                "entity": self.climate_entity,
                "since": since.strftime("%d.%m.%Y %H:%M"),
                "minutes": str(round(self.minutes)),
            },
        )

    def _cancel_timer(self) -> None:
        if self._timer:
            self._timer()
            self._timer = None
