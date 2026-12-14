"""EZAIoT Thermostat (Tuya Local) – Integration."""
from __future__ import annotations

# als dt_time: das Plattform-Modul .time überschreibt sonst den Namen im Paket
from datetime import time as dt_time
import logging
from pathlib import Path
from typing import Callable

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import SOURCE_IMPORT, ConfigEntry, ConfigEntryState
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.service import async_register_admin_service
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .codec import (
    ThermostatState,
    decode_dp30,
    decode_dp106,
    encode_dp30,
    encode_dp106,
)
from .const import (
    COST_KEYS,
    CONF_KIND,
    CONF_TUYA_PATCH,
    KIND_GENERAL,
    CONF_CLIMATE_ENTITY,
    CONF_DP30_ENTITY,
    CONF_DP106_ENTITY,
    CONF_NAME,
    DISPLAY_ALWAYS_OFF_TIME,
    DISPLAY_DEFAULT_END,
    DISPLAY_DEFAULT_START,
    DOMAIN,
    PLATFORMS,
)
from .auto_profiles import AutoProfiles
from .contact_guard import ContactGuard
from .health import HealthCheck, OutageWatch
from .heating import HeatingTracker
from .calendars import normalize as normalize_calendars, rule_profiles
from .holidays import HolidayPlans
from .preheat import PreheatLearner
from .notifier import Notifier
from .profiles import ProfileManager
from . import tuya_patch, websocket

_LOGGER = logging.getLogger(__name__)

URL_BASE = "/ezaiot_bridge_static"
JS_FILENAME = "ezaiot-thermostat-card.js"


def _same_slots(a: list, b: list) -> bool:
    """Gleiche Zeitfenster (Uhrzeit und Temperatur)?"""
    return len(a) == len(b) and all(
        (x.hour, x.minute, round(float(x.temp) * 2)) == (y.hour, y.minute, round(float(y.temp) * 2))
        for x, y in zip(a, b)
    )


class EzaiotBridgeCoordinator:
    """Hält die Werte eines Thermostats und synchronisiert mit den erkannten tuya_local-Entitäten."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.name: str = entry.data[CONF_NAME]
        self.climate_entity: str = entry.data[CONF_CLIMATE_ENTITY]
        self.dp30_entity: str = entry.data[CONF_DP30_ENTITY]
        self.dp106_entity: str | None = entry.data.get(CONF_DP106_ENTITY)
        self.state = ThermostatState()
        self.contact_guard = ContactGuard(hass, entry)
        self.profiles = ProfileManager(hass, entry, self)
        self.notifier = Notifier(hass, entry, self.name, self.climate_entity)
        self.health = HealthCheck(hass, entry)
        self.outage = OutageWatch(hass, entry, self.name, self.climate_entity)
        self.holidays = HolidayPlans(hass, entry, self.profiles)
        self.auto_profiles = AutoProfiles(hass, entry, self.profiles)
        self.heating = HeatingTracker(hass, entry, self.climate_entity)
        self.preheat = PreheatLearner(hass, entry, self.profiles)
        self._listeners: list[Callable[[], None]] = []
        self._schedule_listeners: list[Callable[[str], None]] = []
        # Benutzerdefinierter Modus: wandelt den echten Zeitplan in den Tagesplan fürs
        # Gerät um. Solange gesetzt, gehört der echte Zeitplan der Bridge und
        # Zeitfenster-Rückmeldungen vom Gerät werden nicht übernommen.
        self.dp30_transform: Callable[[list], list] | None = None
        # Zeitfenster, wie sie das Gerät zuletzt gemeldet hat (zum Vermeiden unnötiger Schreibvorgänge)
        self.device_slots: list | None = None

    def add_schedule_listener(self, cb: Callable[[str], None]) -> Callable[[], None]:
        """Wird bei jeder Änderung der 8 Zeitfenster aufgerufen ('user' oder 'device')."""
        self._schedule_listeners.append(cb)
        return lambda: self._schedule_listeners.remove(cb)

    @callback
    def schedule_changed(self, source: str) -> None:
        for cb in list(self._schedule_listeners):
            cb(source)

    def add_listener(self, update_callback: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(update_callback)
        return lambda: self._listeners.remove(update_callback)

    def notify_listeners(self) -> None:
        for listener in list(self._listeners):
            listener()

    @callback
    def sync_from_tuya(self) -> None:
        """Liest DP 30 und DP 106 aus tuya_local ein."""
        dp30_state = self.hass.states.get(self.dp30_entity)
        if dp30_state:
            decoded_30 = decode_dp30(dp30_state.state)
            if decoded_30:
                self.device_slots = list(decoded_30[0])
                if self.dp30_transform is None:
                    self.state.slots, self.state.dp30_prefix = decoded_30
                    self.schedule_changed("device")
                else:
                    self.state.dp30_prefix = decoded_30[1]

        if self.dp106_entity:
            dp106_state = self.hass.states.get(self.dp106_entity)
            if dp106_state:
                disp = decode_dp106(dp106_state.state)
                if disp:
                    self.state.dim_start = disp["dim_start"]
                    self.state.dim_end = disp["dim_end"]
                    self.state.brightness = disp["brightness"]
                    self.state.auto_dim = disp["auto_dim"]
                    self.state.dp106_prefix = disp["prefix"]

        self.notify_listeners()

    async def async_push_dp30(self) -> None:
        """Kodiert nur den Wochenplan (DP 30) und sendet ihn an tuya_local."""
        slots = self.dp30_transform(self.state.slots) if self.dp30_transform else self.state.slots
        if self.dp30_transform and self.device_slots and _same_slots(slots[:6], self.device_slots[:6]):
            # Gerät hat schon genau diesen Plan: nicht schreiben (Display bliebe sonst nicht dunkel)
            return
        b64_dp30 = encode_dp30(slots, self.state.dp30_prefix)
        await self.hass.services.async_call(
            "text",
            "set_value",
            {"entity_id": self.dp30_entity, "value": b64_dp30},
            blocking=True,
        )

    # ---- Display immer aus (Dimmzeit 0:00–0:00 mit Auto-Dimmung)
    @property
    def display_always_off(self) -> bool:
        st = self.state
        off = dt_time(*DISPLAY_ALWAYS_OFF_TIME)
        return bool(self.dp106_entity) and st.auto_dim and st.dim_start == off and st.dim_end == off

    def check_display_editable(self) -> None:
        """Solange 'Display immer aus' an ist, lassen sich die Display-Werte nicht ändern."""
        if self.display_always_off:
            raise ServiceValidationError(
                "Das Display ist auf 'immer aus' gestellt. Erst 'Display immer aus' ausschalten."
            )

    async def async_set_display_always_off(self, on: bool) -> None:
        """An: Dimmzeit 0:00–0:00. Aus: wieder 20:00–8:00. Wird sofort ans Thermostat geschickt."""
        if not self.dp106_entity or on == self.display_always_off:
            return
        st = self.state
        if on:
            st.dim_start = st.dim_end = dt_time(*DISPLAY_ALWAYS_OFF_TIME)
        else:
            st.dim_start, st.dim_end = dt_time(*DISPLAY_DEFAULT_START), dt_time(*DISPLAY_DEFAULT_END)
        st.auto_dim = True
        self.notify_listeners()
        await self.async_push_dp106()

    async def async_push_dp106(self) -> None:
        """Kodiert nur die Displaydimmung (DP 106) und sendet sie an tuya_local."""
        if not self.dp106_entity:
            return
        b64_dp106 = encode_dp106(self.state)
        await self.hass.services.async_call(
            "text",
            "set_value",
            {"entity_id": self.dp106_entity, "value": b64_dp106},
            blocking=True,
        )


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Registriert den statischen Karten-Pfad und lädt die Lovelace-Karte mit Versions-Query."""
    www_path = Path(__file__).parent / "www"
    if www_path.is_dir():
        integration = await async_get_integration(hass, DOMAIN)
        version = integration.version or "0"
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    URL_BASE,
                    str(www_path),
                    cache_headers=False,
                )
            ]
        )
        add_extra_js_url(hass, f"{URL_BASE}/{JS_FILENAME}?v={version}")

    # Dienste für Profile/Urlaub/Boost einmalig registrieren
    from .select import async_register_services  # noqa: PLC0415

    if async_register_services(hass):
        hass.data[f"{DOMAIN}_services_registered"] = True

    # Schon beim Laden der Integration einspielen, auch ohne eingerichtetes Thermostat
    # (z. B. beim ersten Hinzufügen): erst damit gibt es die Wochenplan-Entität (DP 30).
    try:
        await tuya_patch.async_apply(hass)
    except Exception:  # noqa: BLE001 - darf das Laden nie verhindern
        _LOGGER.exception("Anpassungen für Tuya Local konnten nicht geprüft werden")

    async def _restore_tuya_local(call: ServiceCall) -> None:
        await tuya_patch.async_restore(hass)

    # Nur Administratoren; Automationen ohne Benutzer dürfen weiterhin
    async_register_admin_service(hass, DOMAIN, "restore_tuya_local", _restore_tuya_local)

    # Einstellungen in der Karte (Optionen-Dialog per WebSocket, mit Rechteprüfung)
    websocket.async_register(hass)

    # Eintrag „EZAIoT Bridge – Allgemein“ einmalig anlegen (Einstellungen der ganzen
    # Integration). Der Schalter für Tuya Local stand früher in jedem Thermostat.
    if tuya_patch.general_entry(hass) is None:
        hass.async_create_task(
            hass.config_entries.flow.async_init(
                DOMAIN,
                context={"source": SOURCE_IMPORT},
                data={CONF_TUYA_PATCH: tuya_patch.patch_enabled(hass)},
            )
        )
    return True


GENERAL_PLATFORMS = ["sensor", "button"]


def _is_general(entry: ConfigEntry) -> bool:
    return entry.data.get(CONF_KIND) == KIND_GENERAL


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Richtet die Integration für ein Thermostat (oder den allgemeinen Eintrag) ein."""
    hass.data.setdefault(DOMAIN, {})
    # Eigene Anpassungen nach einem Tuya-Local-Update wieder einspielen (einmal pro Start)
    try:
        await tuya_patch.async_apply(hass)
    except Exception:  # noqa: BLE001 - darf die Einrichtung nie verhindern
        _LOGGER.exception("Anpassungen für Tuya Local konnten nicht geprüft werden")
    if _is_general(entry):
        # Nur Status-Sensoren (Dienst-Gerät), kein Thermostat
        entry.async_on_unload(entry.add_update_listener(_async_general_options_updated))
        await hass.config_entries.async_forward_entry_setups(entry, GENERAL_PLATFORMS)
        return True
    coordinator = EzaiotBridgeCoordinator(hass, entry)
    hass.data[DOMAIN][entry.entry_id] = coordinator

    tracked = [coordinator.dp30_entity]
    if coordinator.dp106_entity:
        tracked.append(coordinator.dp106_entity)

    @callback
    def _on_tuya_change(event: Event) -> None:
        coordinator.sync_from_tuya()

    entry.async_on_unload(
        async_track_state_change_event(hass, tracked, _on_tuya_change)
    )

    @callback
    def _on_ha_started(_hass: HomeAssistant) -> None:
        coordinator.sync_from_tuya()

    # Sofort, wenn HA schon läuft, sonst nach dem Start. Anders als async_listen_once
    # lässt sich das auch nach dem Start abmelden (sonst Fehler im Log beim Neuladen).
    entry.async_on_unload(async_at_started(hass, _on_ha_started))

    await coordinator.contact_guard.async_start()
    entry.async_on_unload(coordinator.contact_guard.async_stop)
    await coordinator.holidays.async_start()
    entry.async_on_unload(coordinator.holidays.async_stop)
    await coordinator.preheat.async_start()
    entry.async_on_unload(coordinator.preheat.async_stop)
    await coordinator.profiles.async_start()
    entry.async_on_unload(coordinator.profiles.async_stop)
    # Profile aus den Kalender-Regeln, die es noch nicht gibt, anlegen (Kopie des Grundprofils)
    coordinator.profiles.ensure_profiles(rule_profiles(normalize_calendars(entry.options)))
    await coordinator.auto_profiles.async_start()
    entry.async_on_unload(coordinator.auto_profiles.async_stop)
    await coordinator.heating.async_start()
    entry.async_on_unload(coordinator.heating.async_stop)
    await coordinator.notifier.async_start()
    entry.async_on_unload(coordinator.notifier.async_stop)
    await coordinator.health.async_start()
    entry.async_on_unload(coordinator.health.async_stop)
    await coordinator.outage.async_start()
    entry.async_on_unload(coordinator.outage.async_stop)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Lädt die Integration neu, wenn die Optionen (Kontakte, Verzögerungen, Boost) geändert wurden."""
    await hass.config_entries.async_reload(entry.entry_id)


async def _async_general_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Allgemeine Optionen geändert: neu laden, Thermostate nur, wenn sich die Heizkosten geändert haben."""
    costs = {k: entry.options.get(k) for k in COST_KEYS}
    previous = hass.data.setdefault(DOMAIN, {}).get("_general_costs")
    hass.data[DOMAIN]["_general_costs"] = costs
    await hass.config_entries.async_reload(entry.entry_id)
    if previous is not None and previous == costs:
        return
    for other in hass.config_entries.async_entries(DOMAIN):
        if other.entry_id != entry.entry_id and not _is_general(other) and other.state.recoverable:
            hass.async_create_task(hass.config_entries.async_reload(other.entry_id))


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Entlädt die Integration."""
    platforms = GENERAL_PLATFORMS if _is_general(entry) else PLATFORMS
    unload_ok = await hass.config_entries.async_unload_platforms(entry, platforms)
    if unload_ok:
        if not _is_general(entry):
            hass.data[DOMAIN].pop(entry.entry_id, None)
        if not any(
            other.entry_id != entry.entry_id and other.state is ConfigEntryState.LOADED
            for other in hass.config_entries.async_entries(DOMAIN)
        ):
            tuya_patch.async_stop_watch(hass)
    return unload_ok
