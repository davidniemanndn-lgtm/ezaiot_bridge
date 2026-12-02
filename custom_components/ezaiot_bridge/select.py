"""Auswahl 'Zeitplan-Profil' mit Diensten für Profile, Urlaub und Boost."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv, entity_platform, service
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .const import DOMAIN

SERVICES: dict[str, tuple[dict, str]] = {
    "save_profile": (
        {
            vol.Required("name"): cv.string,
            vol.Optional("icon"): cv.icon,
            vol.Optional("include_mode", default=True): cv.boolean,
        },
        "async_service_save_profile",
    ),
    "delete_profile": ({vol.Required("name"): cv.string}, "async_service_delete_profile"),
    "rename_profile": (
        {vol.Required("name"): cv.string, vol.Required("new_name"): cv.string},
        "async_service_rename_profile",
    ),
    "apply_profile": ({vol.Required("name"): cv.string}, "async_service_apply_profile"),
    "start_vacation": (
        {vol.Required("profile"): cv.string, vol.Required("until"): cv.datetime},
        "async_service_start_vacation",
    ),
    "end_vacation": ({}, "async_service_end_vacation"),
    "start_boost": (
        {
            vol.Optional("duration"): vol.All(vol.Coerce(int), vol.Range(min=1, max=720)),
            vol.Optional("temperature"): vol.All(vol.Coerce(float), vol.Range(min=5, max=35)),
        },
        "async_service_start_boost",
    ),
    "stop_boost": ({}, "async_service_stop_boost"),
}


def async_register_services(hass: HomeAssistant) -> bool:
    """Registriert die Dienste einmalig (HA mit async_register_platform_entity_service)."""
    if not hasattr(service, "async_register_platform_entity_service"):
        return False
    for name, (schema, func) in SERVICES.items():
        service.async_register_platform_entity_service(
            hass, DOMAIN, name, entity_domain="select", schema=schema, func=func
        )
    return True


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: EzaiotBridgeCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([EzaiotProfileSelect(coordinator, entry.entry_id)])
    # Rückfall für ältere HA-Versionen ohne plattformweite Registrierung
    if not hass.data.get(f"{DOMAIN}_services_registered"):
        platform = entity_platform.async_get_current_platform()
        for name, (schema, func) in SERVICES.items():
            platform.async_register_entity_service(name, schema, func)


class EzaiotProfileSelect(SelectEntity):
    """Zeitplan-Profil des Thermostats. Auswahl wendet das Profil an."""

    _attr_has_entity_name = True
    _attr_translation_key = "profile"
    _attr_icon = "mdi:calendar-star"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self.manager = coordinator.profiles
        self._attr_unique_id = f"{entry_id}_zeitplan_profil"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Bridge",
            model="R9Lite / V8W Zeitplan",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.manager.add_listener(self.async_write_ha_state))

    @property
    def options(self) -> list[str]:
        return list(self.manager.profiles)

    @property
    def current_option(self) -> str | None:
        return self.manager.active_profile

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {**self.manager.as_attributes(), "climate_entity": self.coordinator.climate_entity}

    async def async_select_option(self, option: str) -> None:
        await self.manager.async_apply_profile(option)

    # ---------------------------------------------------------------- Dienste
    async def async_service_save_profile(self, name: str, icon: str | None = None, include_mode: bool = True) -> None:
        await self.manager.async_save_profile(name, icon, include_mode)

    async def async_service_delete_profile(self, name: str) -> None:
        await self.manager.async_delete_profile(name)

    async def async_service_rename_profile(self, name: str, new_name: str) -> None:
        await self.manager.async_rename_profile(name, new_name)

    async def async_service_apply_profile(self, name: str) -> None:
        await self.manager.async_apply_profile(name)

    async def async_service_start_vacation(self, profile: str, until) -> None:
        await self.manager.async_start_vacation(until, profile)

    async def async_service_end_vacation(self) -> None:
        await self.manager.async_end_vacation()

    async def async_service_start_boost(self, duration: int | None = None, temperature: float | None = None) -> None:
        await self.manager.async_start_boost(duration, temperature)

    async def async_service_stop_boost(self) -> None:
        await self.manager.async_stop_boost()
