"""Binärsensor „Verbindung“: ist das Thermostat über Tuya Local erreichbar? (Diagnose)"""
from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, EntityCategory
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.event import async_track_state_change_event

from . import EzaiotBridgeCoordinator
from .const import CONF_KIND, DOMAIN, KIND_GENERAL
from .device import thermostat_device_info


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    if entry.data.get(CONF_KIND) == KIND_GENERAL:
        return
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([EzaiotConnectionSensor(coordinator, entry.entry_id)])


class EzaiotConnectionSensor(BinarySensorEntity):
    """An = das Thermostat liefert Daten, aus = nicht erreichbar oder Entität fehlt."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "connection"
    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.climate_entity = coordinator.climate_entity
        self._attr_unique_id = f"{entry_id}_connection"
        self._attr_device_info = thermostat_device_info(coordinator, entry_id)

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_track_state_change_event(self.hass, [self.climate_entity], self._on_change)
        )

    @callback
    def _on_change(self, _event: Event) -> None:
        self.async_write_ha_state()

    @property
    def is_on(self) -> bool:
        state = self.hass.states.get(self.climate_entity)
        return state is not None and state.state != STATE_UNAVAILABLE

    @property
    def extra_state_attributes(self) -> dict[str, str]:
        return {"climate_entity": self.climate_entity}
