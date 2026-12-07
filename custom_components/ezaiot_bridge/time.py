"""Time-Entitäten für Schaltzeiten und Displaydimmung."""
from __future__ import annotations

from datetime import time

from homeassistant.components.time import TimeEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .const import DOMAIN, SLOTS_META


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    entities: list[TimeEntity] = [
        EzaiotSlotTime(coordinator, entry.entry_id, i) for i in range(8)
    ]
    if coordinator.dp106_entity:
        entities.append(
            EzaiotDimTime(coordinator, entry.entry_id, "start")
        )
        entities.append(
            EzaiotDimTime(coordinator, entry.entry_id, "end")
        )
    async_add_entities(entities)


class EzaiotSlotTime(TimeEntity):
    """Schaltzeit eines Slots."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str, slot_idx: int) -> None:
        self.coordinator = coordinator
        self.slot_idx = slot_idx
        key, _, _, _, icon = SLOTS_META[slot_idx]
        self._attr_unique_id = f"{entry_id}_{key}_zeit"
        self._attr_translation_key = f"{key}_time"
        self._attr_icon = icon
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def native_value(self) -> time:
        return self.coordinator.state.slots[self.slot_idx].as_time

    async def async_set_value(self, value: time) -> None:
        self.coordinator.state.slots[self.slot_idx].hour = value.hour
        self.coordinator.state.slots[self.slot_idx].minute = value.minute
        self.async_write_ha_state()
        self.coordinator.schedule_changed("user")


class EzaiotDimTime(TimeEntity):
    """Displaydimmung Start/Ende (erscheint im Bereich Konfiguration)."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:television-shimmer"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str, kind: str) -> None:
        self.coordinator = coordinator
        self.kind = kind
        self._attr_unique_id = f"{entry_id}_displaydimmung_{kind}"
        self._attr_translation_key = f"dim_{kind}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def native_value(self) -> time:
        return self.coordinator.state.dim_start if self.kind == "start" else self.coordinator.state.dim_end

    async def async_set_value(self, value: time) -> None:
        self.coordinator.check_display_editable()
        if self.kind == "start":
            self.coordinator.state.dim_start = value
        else:
            self.coordinator.state.dim_end = value
        self.async_write_ha_state()