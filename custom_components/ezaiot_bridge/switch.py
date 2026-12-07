"""Switch-Entitäten für Auto-Dimmung, Display immer aus und Fenster-/Türabschaltung."""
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
    entities: list[SwitchEntity] = []
    if coordinator.dp106_entity:
        entities.append(EzaiotAutoDimSwitch(coordinator, entry.entry_id))
        entities.append(EzaiotDisplayOffSwitch(coordinator, entry.entry_id))
    if coordinator.contact_guard.sensors:
        entities.append(EzaiotContactGuardSwitch(coordinator, entry.entry_id))
    async_add_entities(entities)


class EzaiotAutoDimSwitch(SwitchEntity):
    """Schalter für Auto-Dimmung (erscheint im Bereich Konfiguration)."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:power"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_auto_dimmung"
        self._attr_translation_key = "auto_dim"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def is_on(self) -> bool:
        return self.coordinator.state.auto_dim

    async def async_turn_on(self, **kwargs) -> None:
        self.coordinator.check_display_editable()
        self.coordinator.state.auto_dim = True
        self.async_write_ha_state()

    async def async_turn_off(self, **kwargs) -> None:
        self.coordinator.check_display_editable()
        self.coordinator.state.auto_dim = False
        self.async_write_ha_state()


class EzaiotDisplayOffSwitch(SwitchEntity):
    """Display immer aus: Dimmzeit 0:00–0:00, solange an sind die Display-Werte gesperrt.

    Ausschalten stellt den Standard 20:00–8:00 ein. Wird sofort ans Thermostat geschickt.
    """

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:monitor-off"

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{entry_id}_display_immer_aus"
        self._attr_translation_key = "display_always_off"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.coordinator.add_listener(self.async_write_ha_state))

    @property
    def is_on(self) -> bool:
        return self.coordinator.display_always_off

    async def async_turn_on(self, **kwargs) -> None:
        await self.coordinator.async_set_display_always_off(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.coordinator.async_set_display_always_off(False)

class EzaiotContactGuardSwitch(SwitchEntity):
    """Schaltet die Fenster-/Türabschaltung ein oder aus und zeigt ihren Status."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: EzaiotBridgeCoordinator, entry_id: str) -> None:
        self.coordinator = coordinator
        self.guard = coordinator.contact_guard
        self._attr_unique_id = f"{entry_id}_fensterabschaltung"
        self._attr_translation_key = "contact_guard"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=coordinator.name,
            manufacturer="EZAIoT Thermostat (Tuya Local)",
            model="R9Lite / V8W",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.guard.add_listener(self.async_write_ha_state))

    @property
    def icon(self) -> str:
        if not self.guard.enabled:
            return "mdi:window-shutter-alert"
        return "mdi:window-open-variant" if self.guard.paused else "mdi:window-closed-variant"

    @property
    def is_on(self) -> bool:
        return self.guard.enabled

    @property
    def extra_state_attributes(self) -> dict:
        return {
            "heizung_pausiert": self.guard.paused,
            "vorheriger_modus": self.guard.previous_mode,
            "offene_kontakte": self.guard.open_sensors,
            "kontakte": self.guard.sensors,
            "verzoegerung_oeffnen_s": self.guard.open_delay,
            "verzoegerung_schliessen_s": self.guard.close_delay,
            # Zeitpunkte der laufenden Timer (ISO, UTC) für den Countdown in der Karte
            "off_at": self.guard.off_at.isoformat() if self.guard.off_at else None,
            "restore_at": self.guard.restore_at.isoformat() if self.guard.restore_at else None,
        }

    async def async_turn_on(self, **kwargs) -> None:
        await self.guard.async_set_enabled(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self.guard.async_set_enabled(False)
