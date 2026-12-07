"""Dienst-Gerät „EZAIoT Bridge“ des allgemeinen Eintrags: Status von Tuya Local."""
from __future__ import annotations

from datetime import datetime

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from . import tuya_patch
from .const import DOMAIN, GENERAL_UNIQUE_ID


async def async_setup_general(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    await tuya_patch.async_refresh_status(hass)
    async_add_entities(
        cls(entry.entry_id)
        for cls in (TuyaLocalStatusSensor, TuyaLocalVersionSensor, TuyaLocalLastApplySensor, TuyaLocalBackupSensor)
    )


def _parse(value: str | None) -> datetime | None:
    """ISO-Zeit aus dem Backup-Index (ältere Backups ohne Zeitzone: lokale Zeit)."""
    parsed = dt_util.parse_datetime(value) if value else None
    if parsed is not None and parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=dt_util.get_default_time_zone())
    return parsed


class _GeneralSensor(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _key = ""

    def __init__(self, entry_id: str) -> None:
        self._attr_translation_key = self._key
        self._attr_unique_id = f"{entry_id}_{self._key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, GENERAL_UNIQUE_ID)},
            name="EZAIoT Bridge",
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="Integration",
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def _status(self) -> dict:
        return tuya_patch.status(self.hass)

    async def async_added_to_hass(self) -> None:
        @callback
        def _update() -> None:
            self.async_write_ha_state()

        self.async_on_remove(async_dispatcher_connect(self.hass, tuya_patch.SIGNAL_STATUS, _update))


class TuyaLocalStatusSensor(_GeneralSensor):
    """Ob die Anpassungen in Tuya Local eingespielt sind."""

    _key = "tuya_local_status"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = tuya_patch.STATUS_STATES
    _attr_icon = "mdi:puzzle-check-outline"

    @property
    def native_value(self) -> str | None:
        return self._status["state"]

    @property
    def extra_state_attributes(self) -> dict:
        status = self._status
        return {
            "last_check": status["last_check"],
            "changed": status["changed"],
            "errors": status["errors"],
        }


class TuyaLocalVersionSensor(_GeneralSensor):
    """Installierte Tuya-Local-Version (von der Festplatte, also auch vor dem Neustart)."""

    _key = "tuya_local_version"
    _attr_icon = "mdi:tag-outline"

    @property
    def native_value(self) -> str | None:
        return self._status["version"]


class TuyaLocalLastApplySensor(_GeneralSensor):
    """Wann die Anpassungen zuletzt in diese Tuya-Local-Version eingespielt wurden."""

    _key = "tuya_local_last_apply"
    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _attr_icon = "mdi:file-replace-outline"

    @property
    def native_value(self) -> datetime | None:
        backup = self._status["backup"] or {}
        # Ältere Backups ohne Zeitpunkt: das Backup entsteht direkt vor der ersten Anpassung
        return _parse(backup.get("applied") or backup.get("created"))


class TuyaLocalBackupSensor(_GeneralSensor):
    """Backup der Originaldateien der installierten Tuya-Local-Version."""

    _key = "tuya_local_backup"
    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _attr_icon = "mdi:backup-restore"

    @property
    def native_value(self) -> datetime | None:
        return _parse((self._status["backup"] or {}).get("created"))

    @property
    def extra_state_attributes(self) -> dict:
        backup = self._status["backup"] or {}
        return {"folder": backup.get("folder"), "files": backup.get("files", [])}
