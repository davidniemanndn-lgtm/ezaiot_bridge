"""Sensoren „Heizdauer heute“ und „Heizenergie (geschätzt)“ (nur wenn in den Optionen eingeschaltet)."""
from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy, UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .const import CONF_KIND, DOMAIN, KIND_GENERAL
from .general_sensor import async_setup_general


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    if entry.data.get(CONF_KIND) == KIND_GENERAL:
        await async_setup_general(hass, entry, async_add_entities)
        return
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    tracker = coordinator.heating
    entities: list[SensorEntity] = []
    if tracker.track_time:
        entities.append(EzaiotHeatingTimeSensor(coordinator, entry.entry_id))
    if tracker.power > 0:
        entities.append(EzaiotHeatingEnergySensor(coordinator, entry.entry_id))
    async_add_entities(entities)


class _HeatingSensor(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.tracker = coordinator.heating
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.tracker.add_listener(self.async_write_ha_state))

    @property
    def extra_state_attributes(self) -> dict:
        return {"heizt": self.tracker.heating}


class EzaiotHeatingTimeSensor(_HeatingSensor):
    _attr_translation_key = "heating_time_today"
    _attr_device_class = SensorDeviceClass.DURATION
    _attr_native_unit_of_measurement = UnitOfTime.HOURS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_suggested_display_precision = 2
    _attr_icon = "mdi:radiator"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        super().__init__(coordinator, entry_id)
        self._attr_unique_id = f"{entry_id}_heizdauer_heute"

    @property
    def native_value(self) -> float:
        return self.tracker.today_hours


class EzaiotHeatingEnergySensor(_HeatingSensor):
    _attr_translation_key = "heating_energy"
    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_suggested_display_precision = 2

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        super().__init__(coordinator, entry_id)
        self._attr_unique_id = f"{entry_id}_heizenergie"

    @property
    def native_value(self) -> float:
        return self.tracker.energy

    @property
    def extra_state_attributes(self) -> dict:
        return {**super().extra_state_attributes, "leistung_w": self.tracker.power}
