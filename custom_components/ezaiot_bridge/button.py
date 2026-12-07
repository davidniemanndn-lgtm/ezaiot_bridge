"""Getrennte Speichern-Buttons für Wochenplan (DP 30) und Display (DP 106)."""
from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .const import CONF_KIND, DOMAIN, KIND_GENERAL
from .general import async_setup_general_buttons


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    if entry.data.get(CONF_KIND) == KIND_GENERAL:
        await async_setup_general_buttons(hass, entry, async_add_entities)
        return
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    entities: list[ButtonEntity] = [
        EzaiotSaveScheduleButton(coordinator, entry.entry_id),
    ]
    if coordinator.dp106_entity:
        entities.append(EzaiotSaveDisplayButton(coordinator, entry.entry_id))
    async_add_entities(entities)


class EzaiotSaveScheduleButton(ButtonEntity):
    """Speichert nur den Wochenplan (erscheint unter Steuerelemente)."""

    _attr_has_entity_name = True
    _attr_icon = "mdi:content-save"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_speichern_zeitplan"
        self._attr_translation_key = "save_schedule"
        # Verknüpfung zum Thermostat, damit die Karte die Bridge-Entitäten
        # unabhängig von Sprache und Entitäts-ID findet.
        self._attr_extra_state_attributes = {"climate_entity": coordinator.climate_entity}
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_press(self) -> None:
        await self.coordinator.async_push_dp30()


class EzaiotSaveDisplayButton(ButtonEntity):
    """Speichert nur die Display-Einstellungen (erscheint unter Konfiguration)."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:content-save-cog"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_speichern_display"
        self._attr_translation_key = "save_display"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_press(self) -> None:
        await self.coordinator.async_push_dp106()