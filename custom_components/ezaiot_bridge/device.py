"""Geräteinfos der Bridge-Thermostate inkl. Firmware (DP 111) und Hardware-Stand (DP 105)."""
from __future__ import annotations

from typing import TYPE_CHECKING

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.device_registry import DeviceInfo

from .const import DOMAIN

if TYPE_CHECKING:
    from . import EzaiotBridgeCoordinator

MANUFACTURER = "EZAIoT Thermostat (Tuya Local)"
DEFAULT_MODEL = "R9Lite / V8W"
ATTR_FIRMWARE = "version"
ATTR_HARDWARE = "device_name"


def _clean(value) -> str | None:
    if value is None:
        return None
    text = str(value).strip()
    return text or None


def climate_firmware(hass: HomeAssistant, climate_entity: str) -> tuple[str | None, str | None]:
    """(Firmware, Hardware) aus den Attributen der Tuya-Local-Klima-Entität."""
    state = hass.states.get(climate_entity)
    if state is None:
        return None, None
    return _clean(state.attributes.get(ATTR_FIRMWARE)), _clean(state.attributes.get(ATTR_HARDWARE))


def thermostat_device_info(coordinator: "EzaiotBridgeCoordinator", entry_id: str) -> DeviceInfo:
    firmware, hardware = climate_firmware(coordinator.hass, coordinator.climate_entity)
    return DeviceInfo(
        identifiers={(DOMAIN, entry_id)},
        name=coordinator.name,
        manufacturer=MANUFACTURER,
        model=hardware or DEFAULT_MODEL,
        sw_version=firmware,
    )


def update_device_firmware(hass: HomeAssistant, entry_id: str, firmware: str | None, hardware: str | None) -> None:
    """Firmware/Hardware im Geräteregister nachziehen, sobald sie sich ändern."""
    registry = dr.async_get(hass)
    # Neuere HA-Versionen: Suche über einen Identifier; ältere kennen nur async_get_device.
    finder = getattr(registry, "async_get_device_by_identifier", None)
    if finder is not None:
        device = finder((DOMAIN, entry_id), entry_id)
    else:
        device = registry.async_get_device(identifiers={(DOMAIN, entry_id)})
    if device is None:
        return
    changes = {}
    if firmware and device.sw_version != firmware:
        changes["sw_version"] = firmware
    if hardware and device.model != hardware:
        changes["model"] = hardware
    if changes:
        registry.async_update_device(device.id, **changes)
