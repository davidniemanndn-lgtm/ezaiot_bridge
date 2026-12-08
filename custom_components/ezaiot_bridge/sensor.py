"""Sensoren „Heizdauer heute“ und „Heizenergie (geschätzt)“ (nur wenn in den Optionen eingeschaltet)."""
from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy, UnitOfTime
from homeassistant.const import EntityCategory
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .device import climate_firmware, thermostat_device_info, update_device_firmware
from .const import CONF_KIND, DOMAIN, KIND_GENERAL
from .general import async_setup_general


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
    entities: list[SensorEntity] = [EzaiotFirmwareSensor(coordinator, entry.entry_id)]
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
        self._attr_device_info = thermostat_device_info(coordinator, entry_id)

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


class EzaiotFirmwareSensor(SensorEntity):
    """Firmware-Version (DP 111) des Thermostats, Hardware-Stand (DP 105) als Attribut."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "firmware"
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:chip"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._entry_id = entry_id
        self._attr_unique_id = f"{entry_id}_firmware"
        self._attr_device_info = thermostat_device_info(coordinator, entry_id)
        self._firmware: str | None = None
        self._hardware: str | None = None

    async def async_added_to_hass(self) -> None:
        self._refresh()

        @callback
        def _changed(event: Event) -> None:
            if self._refresh():
                self.async_write_ha_state()

        self.async_on_remove(
            async_track_state_change_event(self.hass, [self.coordinator.climate_entity], _changed)
        )

    def _refresh(self) -> bool:
        firmware, hardware = climate_firmware(self.hass, self.coordinator.climate_entity)
        # Wenn das Thermostat kurz offline ist, den letzten bekannten Stand behalten.
        firmware = firmware or self._firmware
        hardware = hardware or self._hardware
        if (firmware, hardware) == (self._firmware, self._hardware):
            return False
        self._firmware, self._hardware = firmware, hardware
        update_device_firmware(self.hass, self._entry_id, firmware, hardware)
        return True

    @property
    def native_value(self) -> str | None:
        return self._firmware

    @property
    def extra_state_attributes(self) -> dict:
        return {"hardware": self._hardware}
