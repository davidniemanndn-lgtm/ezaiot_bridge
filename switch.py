"""Switch-Entität für Auto-Dimmung."""
from __future__ import annotations

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .const import DOMAIN


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    if not coordinator.dp106_entity:
        return
    async_add_entities([EzaiotAutoDimSwitch(coordinator, entry.entry_id)])


class EzaiotAutoDimSwitch(SwitchEntity):
    """Schalter für Auto-Dimmung (erscheint im Bereich Konfiguration)."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:power"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_auto_dimmung"
        self._attr_name = "3. Auto-Dimmung"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Bridge",
            model="R9Lite / V8W Zeitplan",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def is_on(self) -> bool:
        return self.coordinator.state.auto_dim

    async def async_turn_on(self, **kwargs) -> None:
        self.coordinator.state.auto_dim = True
        self.async_write_ha_state()

    async def async_turn_off(self, **kwargs) -> None:
        self.coordinator.state.auto_dim = False
        self.async_write_ha_state()