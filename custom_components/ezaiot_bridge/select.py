"""Auswahl 'Zeitplan-Profil' mit Diensten für Profile, Urlaub und Boost."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, SupportsResponse
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv, entity_platform, service
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import EzaiotBridgeCoordinator
from .const import DOMAIN

SERVICES: dict[str, tuple[dict, str]] = {
    "create_profile": (
        {vol.Required("name"): cv.string, vol.Optional("icon"): cv.icon},
        "async_service_create_profile",
    ),
    "select_profile": ({vol.Required("name"): cv.string}, "async_service_select_profile"),
    "rename_profile": (
        {vol.Required("name"): cv.string, vol.Required("new_name"): cv.string},
        "async_service_rename_profile",
    ),
    "delete_profile": ({vol.Required("name"): cv.string}, "async_service_delete_profile"),
    "set_profile_period": (
        {vol.Required("name"): cv.string, vol.Required("start"): cv.date, vol.Required("end"): cv.date},
        "async_service_set_profile_period",
    ),
    "clear_profile_period": ({vol.Required("name"): cv.string}, "async_service_clear_profile_period"),
    "start_boost": (
        {
            vol.Optional("duration"): vol.All(vol.Coerce(int), vol.Range(min=1, max=720)),
            vol.Optional("temperature"): vol.All(vol.Coerce(float), vol.Range(min=5, max=35)),
        },
        "async_service_start_boost",
    ),
    "stop_boost": ({}, "async_service_stop_boost"),
    "set_schedule_mode": (
        {vol.Required("mode"): vol.In(["5_2", "6_1", "7", "custom"])},
        "async_service_set_schedule_mode",
    ),
    "set_custom_slot": (
        {
            vol.Required("day"): vol.All(cv.ensure_list, [vol.All(vol.Coerce(int), vol.Range(min=0, max=6))]),
            vol.Required("slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=6)),
            vol.Optional("time"): cv.time,
            vol.Optional("temperature"): vol.All(vol.Coerce(float), vol.Range(min=5, max=35)),
        },
        "async_service_set_custom_slot",
    ),
    "copy_custom_day": (
        {
            vol.Required("source"): vol.All(vol.Coerce(int), vol.Range(min=0, max=6)),
            vol.Required("targets"): vol.All(cv.ensure_list, [vol.All(vol.Coerce(int), vol.Range(min=0, max=6))]),
        },
        "async_service_copy_custom_day",
    ),
    "copy_custom_week": (
        {
            vol.Required("source"): cv.entity_id,
            vol.Optional("activate", default=True): cv.boolean,
        },
        "async_service_copy_custom_week",
    ),
    "copy_schedule": (
        {
            vol.Required("source"): cv.entity_id,
            vol.Optional("profile"): cv.string,
            vol.Optional("mode"): vol.In(["5_2", "6_1", "7", "custom"]),
            vol.Optional("to_profile"): cv.string,
        },
        "async_service_copy_schedule",
    ),
    "set_schedule_slot": (
        {
            vol.Required("slot"): vol.All(vol.Coerce(int), vol.Range(min=1, max=8)),
            vol.Optional("time"): cv.time,
            vol.Optional("temperature"): vol.All(vol.Coerce(float), vol.Range(min=5, max=35)),
        },
        "async_service_set_schedule_slot",
    ),
    "import_profiles": (
        {
            vol.Required("data"): dict,
            vol.Optional("mode", default="merge"): vol.In(["merge", "replace"]),
        },
        "async_service_import_profiles",
    ),
}

# Dienste mit Antwort: Name -> (Schema, Methode, SupportsResponse)
RESPONSE_SERVICES: dict[str, tuple[dict, str, SupportsResponse]] = {
    "export_profiles": ({}, "async_service_export_profiles", SupportsResponse.ONLY),
}


def async_register_services(hass: HomeAssistant) -> bool:
    """Registriert die Dienste einmalig (HA mit async_register_platform_entity_service)."""
    if not hasattr(service, "async_register_platform_entity_service"):
        return False
    for name, (schema, func) in SERVICES.items():
        service.async_register_platform_entity_service(
            hass, DOMAIN, name, entity_domain="select", schema=schema, func=func
        )
    for name, (schema, func, response) in RESPONSE_SERVICES.items():
        service.async_register_platform_entity_service(
            hass, DOMAIN, name, entity_domain="select", schema=schema, func=func,
            supports_response=response,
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
        for name, (schema, func, response) in RESPONSE_SERVICES.items():
            platform.async_register_entity_service(name, schema, func, supports_response=response)


def _manager_for_entity(hass: HomeAssistant, entity_id: str):
    """ProfileManager zur Profil-Auswahl-Entität eines (anderen) Thermostats."""
    entry = er.async_get(hass).async_get(entity_id)
    coordinator = hass.data.get(DOMAIN, {}).get(entry.config_entry_id) if entry else None
    manager = getattr(coordinator, "profiles", None)
    if entry is None or entry.platform != DOMAIN or manager is None:
        raise ServiceValidationError(f"{entity_id} ist keine Profil-Auswahl der EZAIoT Bridge")
    return manager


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
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.manager.add_listener(self.async_write_ha_state))

    @property
    def options(self) -> list[str]:
        return list(self.manager.profiles)

    @property
    def current_option(self) -> str | None:
        return self.manager.selected

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {**self.manager.as_attributes(), "climate_entity": self.coordinator.climate_entity}

    async def async_select_option(self, option: str) -> None:
        await self.manager.async_select_profile(option)

    # ---------------------------------------------------------------- Dienste
    async def async_service_create_profile(self, name: str, icon: str | None = None) -> None:
        await self.manager.async_create_profile(name, icon)

    async def async_service_select_profile(self, name: str) -> None:
        await self.manager.async_select_profile(name)

    async def async_service_rename_profile(self, name: str, new_name: str) -> None:
        await self.manager.async_rename_profile(name, new_name)

    async def async_service_delete_profile(self, name: str) -> None:
        await self.manager.async_delete_profile(name)

    async def async_service_set_profile_period(self, name: str, start, end) -> None:
        await self.manager.async_set_period(name, start, end)

    async def async_service_clear_profile_period(self, name: str) -> None:
        await self.manager.async_clear_period(name)

    async def async_service_start_boost(self, duration: int | None = None, temperature: float | None = None) -> None:
        await self.manager.async_start_boost(duration, temperature)

    async def async_service_stop_boost(self) -> None:
        await self.manager.async_stop_boost()

    async def async_service_set_schedule_mode(self, mode: str) -> None:
        await self.manager.async_set_schedule_mode(mode)

    async def async_service_set_custom_slot(self, day, slot, time=None, temperature=None) -> None:
        await self.manager.async_set_custom_slot(day, slot, time, temperature)

    async def async_service_copy_custom_day(self, source, targets) -> None:
        await self.manager.async_copy_custom_day(source, targets)

    async def async_service_copy_custom_week(self, source: str, activate: bool = True) -> None:
        """Wochenplan (ausgewähltes Profil) eines anderen Thermostats übernehmen."""
        if source == self.entity_id:
            return
        source_manager = _manager_for_entity(self.hass, source)
        await self.manager.async_set_custom_week(source_manager.custom_week_copy(), activate)

    async def async_service_copy_schedule(
        self, source: str, profile: str | None = None, mode: str | None = None, to_profile: str | None = None
    ) -> None:
        """Zeitplan eines Profils (auch eines anderen Thermostats) in ein Profil übernehmen.

        Ziel ist ``to_profile`` (vorhanden oder neu) oder sonst das ausgewählte Profil.
        """
        source_manager = _manager_for_entity(self.hass, source)
        data = source_manager.schedule_copy(profile)
        dest = (to_profile or "").strip() or self.manager.selected
        if source_manager is self.manager and data["name"] == dest:
            # Quelle und Ziel sind dasselbe Profil: höchstens den Modus umstellen
            if dest == self.manager.selected and mode and mode != self.manager.schedule_mode:
                await self.manager.async_set_schedule_mode(mode)
            return
        await self.manager.async_apply_schedule(data, mode, to_profile)

    async def async_service_set_schedule_slot(self, slot, time=None, temperature=None) -> None:
        await self.manager.async_set_schedule_slot(slot, time, temperature)

    async def async_service_export_profiles(self) -> dict[str, Any]:
        """Alle Profile dieses Thermostats als Antwort (zum Sichern oder Übertragen)."""
        return self.manager.export_data()

    async def async_service_import_profiles(self, data: dict, mode: str = "merge") -> None:
        await self.manager.async_import(data, mode)
