"""Select-Entität zur Auswahl des zu bearbeitenden Thermostats."""
from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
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
    async_add_entities([EzaiotThermostatSelector(coordinator, entry.entry_id)])


class EzaiotThermostatSelector(SelectEntity):
    """Auswahlfeld für das aktive Thermostat im Editor."""

    _attr_has_entity_name = True
    _attr_icon = "mdi:thermostat"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_selected_thermostat"
        self._attr_name = "Thermostat"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name="EZAIoT Zeitplan",
            manufacturer="EZAIoT Bridge",
            model="R9Lite / V8W Editor",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def options(self) -> list[str]:
        return self.coordinator.thermostat_names

    @property
    def current_option(self) -> str | None:
        return self.coordinator.selected_name

    async def async_select_option(self, option: str) -> None:
        self.coordinator.select_thermostat(option)