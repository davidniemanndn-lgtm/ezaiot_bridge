"""Number-Entitäten für Soll-Temperaturen (Slider 5–30 °C) und Helligkeit."""
from __future__ import annotations

from homeassistant.components.number import NumberEntity, NumberMode
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE, EntityCategory, UnitOfTemperature, UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .device import thermostat_device_info
from .const import DOMAIN, SLOTS_META


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    entities: list[NumberEntity] = [
        EzaiotSlotTemp(coordinator, entry.entry_id, i) for i in range(8)
    ]
    if coordinator.dp106_entity:
        entities.append(EzaiotDisplayBrightness(coordinator, entry.entry_id))
    entities.append(EzaiotBoostDuration(coordinator, entry.entry_id))
    entities.append(EzaiotBoostTemperature(coordinator, entry.entry_id))
    async_add_entities(entities)


class _BoostSetting(NumberEntity):
    """Einstellung für künftige Boosts (im Zeitplan der Karte und unter Konfiguration)."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_mode = NumberMode.BOX
    _key = ""

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.manager = coordinator.profiles
        self._attr_unique_id = f"{entry_id}_{self._key}"
        self._attr_translation_key = self._key
        self._attr_device_info = thermostat_device_info(coordinator, entry_id)

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.manager.add_listener(self.async_write_ha_state))


class EzaiotBoostDuration(_BoostSetting):
    _key = "boost_duration"
    _attr_native_min_value = 5
    _attr_native_max_value = 240
    _attr_native_step = 5
    _attr_native_unit_of_measurement = UnitOfTime.MINUTES
    _attr_icon = "mdi:timer-outline"

    @property
    def native_value(self) -> float:
        return float(self.manager.boost_duration)

    async def async_set_native_value(self, value: float) -> None:
        self.manager.set_boost_settings(duration=value)


class EzaiotBoostTemperature(_BoostSetting):
    _key = "boost_temperature"
    _attr_native_min_value = 10.0
    _attr_native_max_value = 35.0
    _attr_native_step = 0.5
    _attr_native_unit_of_measurement = UnitOfTemperature.CELSIUS
    _attr_icon = "mdi:rocket-launch-outline"

    @property
    def native_value(self) -> float:
        return float(self.manager.boost_temperature)

    async def async_set_native_value(self, value: float) -> None:
        self.manager.set_boost_settings(temperature=value)


class EzaiotSlotTemp(NumberEntity):
    """Solltemperatur eines Slots als Schieberegler (5–30 °C)."""

    _attr_has_entity_name = True
    _attr_native_min_value = 5.0
    _attr_native_max_value = 30.0
    _attr_native_step = 0.5
    _attr_native_unit_of_measurement = UnitOfTemperature.CELSIUS
    _attr_mode = NumberMode.SLIDER

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str, slot_idx: int) -> None:
        self.coordinator = coordinator
        self.slot_idx = slot_idx
        key = SLOTS_META[slot_idx][0]
        self._attr_unique_id = f"{entry_id}_{key}_temperatur"
        self._attr_translation_key = f"{key}_temperature"
        self._attr_icon = "mdi:thermometer"
        self._attr_device_info = thermostat_device_info(coordinator, entry_id)

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def native_value(self) -> float:
        return self.coordinator.state.slots[self.slot_idx].temp

    async def async_set_native_value(self, value: float) -> None:
        self.coordinator.state.slots[self.slot_idx].temp = float(value)
        self.async_write_ha_state()
        self.coordinator.schedule_changed("user")


class EzaiotDisplayBrightness(NumberEntity):
    """Helligkeit des Displays (erscheint im Bereich Konfiguration)."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_native_min_value = 1
    _attr_native_max_value = 100
    _attr_native_step = 1
    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_mode = NumberMode.SLIDER
    _attr_icon = "mdi:brightness-6"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_helligkeit"
        self._attr_translation_key = "brightness"
        self._attr_device_info = thermostat_device_info(coordinator, entry_id)

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def native_value(self) -> float:
        return float(self.coordinator.state.brightness)

    async def async_set_native_value(self, value: float) -> None:
        self.coordinator.check_display_editable()
        self.coordinator.state.brightness = int(value)
        self.async_write_ha_state()