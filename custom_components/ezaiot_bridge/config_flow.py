"""Config Flow mit automatischer Erkennung der tuya_local Base64-Entitäten."""
from __future__ import annotations

import base64
from pathlib import Path
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import section
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er, issue_registry as ir, selector

from .const import (
    CONF_AWAY_DELAY,
    CONF_AWAY_PERSONS,
    CONF_AWAY_PROFILE,
    CONF_AWAY_RETURN_ZONE,
    CONF_CLIMATE_ENTITY,
    CONF_CLOSE_DELAY,
    CONF_CONTACT_SENSORS,
    CONF_CUSTOM_DAY_TIME,
    CONF_CUSTOM_EVENING_TIME,
    SECTION_CALENDARS,
    CONF_DP30_ENTITY,
    CONF_DP106_ENTITY,
    CONF_FEED_IN,
    CONF_BATTERY_POWER,
    CONF_COST_MODEL,
    CONF_GRID_POWER,
    CONF_HOLIDAY_PLAN_DAY,
    CONF_HOLIDAY_SENSOR,
    CONF_PV_PRICE,
    CONF_TUYA_RESTORE,
    COST_KEYS,
    COST_MODELS,
    DEFAULT_COST_MODEL,
    DEFAULT_HOLIDAY_PLAN_DAY,
    SECTION_TUYA,
    SECTION_PERMISSIONS,
    CONF_SETTINGS_USERS,
    CONTEXT_ADMIN,
    CONF_HOUSE_POWER,
    CONF_PRICE,
    CONF_PRICE_ENTITY,
    CONF_PV_POWER,
    SECTION_COSTS,
    CONF_HEATER_POWER,
    CONF_NAME,
    NEW_ENTRY_OPTIONS,
    CONF_NOTIFY_OFFLINE_MINUTES,
    CONF_NOTIFY_SERVICE,
    CONF_NOTIFY_WINDOW_MINUTES,
    CONF_OPEN_DELAY,
    CONF_PREHEAT_LEARN,
    CONF_PREHEAT_MAX_MINUTES,
    CONF_OUTAGE_ISSUE,
    CONF_OUTAGE_MINUTES,
    CONF_REPAIR_HINTS,
    DEFAULT_OUTAGE_ISSUE,
    DEFAULT_OUTAGE_MINUTES,
    DEFAULT_REPAIR_HINTS,
    CONF_KIND,
    CONF_TRACK_HEATING,
    CONF_TUYA_PATCH,
    DEFAULT_AWAY_DELAY,
    DEFAULT_CLOSE_DELAY,
    DEFAULT_CUSTOM_DAY_TIME,
    DEFAULT_CUSTOM_EVENING_TIME,
    DEFAULT_HEATER_POWER,
    DEFAULT_NOTIFY_OFFLINE_MINUTES,
    DEFAULT_NOTIFY_WINDOW_MINUTES,
    DEFAULT_OPEN_DELAY,
    DEFAULT_PREHEAT_MAX_MINUTES,
    DEFAULT_TUYA_PATCH,
    DOMAIN,
    GENERAL_UNIQUE_ID,
    KIND_GENERAL,
)
from . import calendars, tuya_patch

CONF_ALLOW_OTHER = "allow_other"
# Name der Gerätedefinition in Tuya Local (R9Lite und V8W)
EZAIOT_DEVICE_TYPE = tuya_patch.DEVICE_FILE.removesuffix(".yaml")

# Zusätzliche Funktionen stehen in einklappbaren Abschnitten. Gespeichert werden die
# Werte trotzdem flach in den Optionen, wie die bisherigen.
SECTION_NOTIFICATIONS = "notifications"
SECTION_AUTOMATION = "automation"
SECTION_ENERGY = "energy"
SECTION_PREHEAT = "preheat"
SECTIONS = {
    SECTION_NOTIFICATIONS: (
        CONF_OUTAGE_ISSUE,
        CONF_OUTAGE_MINUTES,
        CONF_NOTIFY_SERVICE,
        CONF_NOTIFY_WINDOW_MINUTES,
        CONF_NOTIFY_OFFLINE_MINUTES,
        CONF_REPAIR_HINTS,
    ),
    SECTION_AUTOMATION: (
        CONF_AWAY_PERSONS,
        CONF_AWAY_PROFILE,
        CONF_AWAY_DELAY,
        CONF_AWAY_RETURN_ZONE,
        CONF_HOLIDAY_SENSOR,
        CONF_HOLIDAY_PLAN_DAY,
    ),
    SECTION_ENERGY: (
        CONF_TRACK_HEATING,
        CONF_HEATER_POWER,
    ),
    SECTION_PREHEAT: (
        CONF_PREHEAT_LEARN,
        CONF_PREHEAT_MAX_MINUTES,
    ),
}


# Abschnitte im Dialog des allgemeinen Eintrags (flach gespeichert)
GENERAL_SECTIONS = {
    SECTION_COSTS: COST_KEYS,
}


def _suggested(options: dict, key: str) -> dict:
    value = options.get(key)
    return {"suggested_value": value} if value not in (None, "", []) else {}


def _flatten(user_input: dict, previous: dict) -> dict:
    """Abschnitte auflösen. Fehlt ein Abschnitt ganz, bleiben seine bisherigen Werte erhalten."""
    flat: dict = {}
    for key, value in user_input.items():
        if key in SECTIONS and isinstance(value, dict):
            flat.update(value)
        else:
            flat[key] = value
    for name, keys in SECTIONS.items():
        if name not in user_input:
            for key in keys:
                if key in previous and key not in flat:
                    flat[key] = previous[key]
    return flat


def _notify_target_exists(hass: HomeAssistant, target: str) -> bool:
    domain, _, service = target.partition(".")
    if not service:
        domain, service = "notify", target
    # Nur Benachrichtigungen: sonst ließe sich hier jeder beliebige Dienst eintragen
    if domain != "notify":
        return False
    return hass.services.has_service(domain, service) or hass.states.get(target) is not None


def _detect_tuya_text_entities(
    hass: HomeAssistant, climate_entity_id: str
) -> tuple[str | None, str | None]:
    """Findet automatisch die DP30 (32 Byte) und DP106 (8 Byte) Text-Entitäten desselben Geräts."""
    ent_reg = er.async_get(hass)
    climate_entry = ent_reg.async_get(climate_entity_id)

    candidate_texts: list[str] = []

    if climate_entry and climate_entry.device_id:
        for entry in er.async_entries_for_device(ent_reg, climate_entry.device_id):
            if entry.domain == "text" and not entry.disabled:
                candidate_texts.append(entry.entity_id)

    # Fallback über gleichen Namensstamm (z. B. wohnzimmer_heizung -> text.wohnzimmer_heizung_*)
    if not candidate_texts:
        base_prefix = climate_entity_id.replace("climate.", "text.")
        for state in hass.states.async_all("text"):
            if state.entity_id.startswith(base_prefix):
                candidate_texts.append(state.entity_id)

    dp30_entity: str | None = None
    dp106_entity: str | None = None

    for entity_id in candidate_texts:
        state = hass.states.get(entity_id)
        if state and state.state not in ("unknown", "unavailable", "None", ""):
            try:
                raw = base64.b64decode(state.state.strip())
                if len(raw) in (32, 33):
                    dp30_entity = entity_id
                    continue
                if len(raw) in (8, 9):
                    dp106_entity = entity_id
                    continue
            except Exception:
                pass

        # Fallback über Entity-ID-Schlüsselwörter, falls Zustand beim Einrichten noch leer ist
        low = entity_id.lower()
        if not dp30_entity and any(k in low for k in ("wochenplan", "schedule", "dp30", "30")):
            dp30_entity = entity_id
        elif not dp106_entity and any(
            k in low for k in ("beleuchtung", "backlight", "display", "dimm", "dp106", "106")
        ):
            dp106_entity = entity_id

    return dp30_entity, dp106_entity


def _ezaiot_climates(hass: HomeAssistant, include_configured: bool = False) -> list[str]:
    """climate-Entitäten, die Tuya Local mit der EZAIoT-Gerätedefinition eingebunden hat.

    Tuya Local speichert im Eintrag jedes Geräts, welche Gerätedefinition es nutzt ("type").
    Bereits eingerichtete Thermostate werden nicht noch einmal angeboten.
    """
    configured = {e.data.get(CONF_CLIMATE_ENTITY) for e in hass.config_entries.async_entries(DOMAIN)}
    result: list[str] = []
    for entry in er.async_get(hass).entities.values():
        if entry.domain != "climate" or entry.platform != tuya_patch.TUYA_DOMAIN or entry.disabled:
            continue
        tuya_entry = hass.config_entries.async_get_entry(entry.config_entry_id or "")
        if tuya_entry is None:
            continue
        device_type = tuya_entry.data.get("type") or tuya_entry.options.get("type")
        if device_type == EZAIOT_DEVICE_TYPE and (include_configured or entry.entity_id not in configured):
            result.append(entry.entity_id)
    return sorted(result)


class EzaiotBridgeConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Einrichtungsassistent – wählt nur das climate-Thermostat aus."""

    VERSION = 3

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        if config_entry.data.get(CONF_KIND) == KIND_GENERAL:
            return EzaiotGeneralOptionsFlow()
        return EzaiotBridgeOptionsFlow()

    async def async_step_import(self, import_data=None):
        """Allgemeiner Eintrag (Einstellungen der Integration), wird automatisch angelegt."""
        await self.async_set_unique_id(GENERAL_UNIQUE_ID)
        self._abort_if_unique_id_configured()
        german = (self.hass.config.language or "").startswith("de")
        return self.async_create_entry(
            title="EZAIoT Bridge – Allgemein" if german else "EZAIoT Bridge – General",
            data={CONF_KIND: KIND_GENERAL},
            options={
                CONF_TUYA_PATCH: bool((import_data or {}).get(CONF_TUYA_PATCH, DEFAULT_TUYA_PATCH))
            },
        )

    async def async_step_user(self, user_input=None):
        """Thermostat wählen. Angeboten werden nur EZAIoT-Thermostate aus Tuya Local."""
        errors: dict[str, str] = {}
        eligible = _ezaiot_climates(self.hass)

        # Ohne Zustimmung wird Tuya Local nicht angefasst: zuerst fragen, wenn noch kein
        # EZAIoT-Thermostat da ist (ohne die Gerätedefinition kann es keins geben)
        if (
            user_input is None
            and not getattr(self, "_asked", False)
            and not tuya_patch.patch_enabled(self.hass)
            and not _ezaiot_climates(self.hass, include_configured=True)
        ):
            return await self.async_step_tuya_consent()

        if user_input is not None:
            if user_input.get(CONF_ALLOW_OTHER):
                return await self.async_step_other()
            climate_id = user_input.get(CONF_CLIMATE_ENTITY)
            if climate_id and climate_id in eligible:
                return await self._async_create(climate_id, errors)
            errors["base"] = self._missing_error()

        fields: dict = {}
        if eligible:
            fields[vol.Optional(CONF_CLIMATE_ENTITY)] = selector.EntitySelector(
                selector.EntitySelectorConfig(domain="climate", include_entities=eligible)
            )
        elif user_input is None:
            errors["base"] = self._missing_error()
        fields[vol.Optional(CONF_ALLOW_OTHER, default=False)] = selector.BooleanSelector()
        return self.async_show_form(step_id="user", data_schema=vol.Schema(fields), errors=errors)

    async def async_step_tuya_consent(self, user_input=None):
        """Erklären, was an Tuya Local geändert wird, und nur mit Haken einspielen."""
        errors: dict[str, str] = {}
        if user_input is not None:
            self._asked = True
            if not user_input.get(CONF_TUYA_PATCH):
                return await self.async_step_user()
            try:
                result = await tuya_patch.async_apply_now(self.hass)
            except HomeAssistantError as err:
                errors["base"] = getattr(err, "translation_key", None) or "tuya_local_apply_failed"
            else:
                if tuya_patch.general_entry(self.hass) is None:
                    await self.hass.config_entries.flow.async_init(
                        DOMAIN, context={"source": config_entries.SOURCE_IMPORT}, data={CONF_TUYA_PATCH: True}
                    )
                if result is not None and result.changed:
                    return self.async_abort(reason="tuya_restart")
                return await self.async_step_user()
        return self.async_show_form(
            step_id="tuya_consent",
            data_schema=vol.Schema(
                {vol.Required(CONF_TUYA_PATCH, default=False): selector.BooleanSelector()}
            ),
            errors=errors,
            description_placeholders={"backup": f"{tuya_patch.BACKUP_SUBDIR}/<Version>/"},
        )

    async def async_step_other(self, user_input=None):
        """Anderes Tuya-Local-Thermostat auf eigenes Risiko (ohne Prüfung der Gerätedefinition).

        Auch hier nur Thermostate aus Tuya Local: DP 30 und DP 106 sind Tuya-Datenpunkte,
        andere Integrationen liefern die Daten anders.
        """
        errors: dict[str, str] = {}
        if user_input is not None:
            climate_id = user_input[CONF_CLIMATE_ENTITY]
            entry = er.async_get(self.hass).async_get(climate_id)
            if entry is None or entry.platform != tuya_patch.TUYA_DOMAIN:
                errors["base"] = "not_tuya_local"
            else:
                return await self._async_create(climate_id, errors, step_id="other")
        return self._show_other(errors)

    def _show_other(self, errors: dict[str, str]):
        return self.async_show_form(
            step_id="other",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_CLIMATE_ENTITY): selector.EntitySelector(
                        selector.EntitySelectorConfig(
                            domain="climate", integration=tuya_patch.TUYA_DOMAIN
                        )
                    ),
                }
            ),
            errors=errors,
        )

    def _missing_error(self) -> str:
        """Kein EZAIoT-Thermostat: wegen fehlendem Neustart oder weil keins eingebunden ist."""
        registry = ir.async_get(self.hass)
        restart = any(
            (issue := registry.async_get_issue(DOMAIN, issue_id)) is not None and issue.active
            for issue_id in tuya_patch.RESTART_ISSUES
        )
        if restart:
            return "dp30_restart_needed"
        if _ezaiot_climates(self.hass, include_configured=True):
            return "all_configured"
        return "no_ezaiot_found"

    async def _async_create(self, climate_id: str, errors: dict[str, str], step_id: str = "user"):
        dp30_id, dp106_id = _detect_tuya_text_entities(self.hass, climate_id)
        if not dp30_id:
            missing = self._missing_error()
            errors["base"] = "dp30_restart_needed" if missing == "dp30_restart_needed" else "dp30_not_found"
            if step_id == "other":
                return self._show_other(errors)
            return self.async_show_form(
                step_id="user",
                data_schema=vol.Schema({vol.Optional(CONF_ALLOW_OTHER, default=False): selector.BooleanSelector()}),
                errors=errors,
            )
        climate_state = self.hass.states.get(climate_id)
        friendly = (
            climate_state.attributes.get("friendly_name")
            if climate_state
            else climate_id.split(".")[-1]
        )
        suffix = "Zeitplan" if (self.hass.config.language or "").startswith("de") else "Schedule"
        title = f"{friendly} {suffix}"

        await self.async_set_unique_id(climate_id)
        self._abort_if_unique_id_configured()

        # Neue Thermostate starten mit den Standardwerten für neue Einträge und einer
        # Kopie der Kalender-Regeln der Zentrale (bestehende Einträge bleiben unverändert)
        options = dict(NEW_ENTRY_OPTIONS)
        hub = calendars.hub_values(self.hass)
        if hub:
            options = calendars.apply_to_options(options, hub)

        return self.async_create_entry(
            title=title,
            data={
                CONF_NAME: title,
                CONF_CLIMATE_ENTITY: climate_id,
                CONF_DP30_ENTITY: dp30_id,
                CONF_DP106_ENTITY: dp106_id,
                # Neu eingerichtet: ohne allgemeinen Eintrag gilt keine Zustimmung
                CONF_TUYA_PATCH: False,
            },
            options=options,
        )


class EzaiotBridgeOptionsFlow(config_entries.OptionsFlow):
    """Optionen eines Thermostats (Boost-Dauer/-Temperatur stehen im Zeitplan der Karte)."""

    async def async_step_init(self, user_input=None):
        errors: dict[str, str] = {}
        if user_input is not None:
            cal_input = user_input.pop(SECTION_CALENDARS, None)
            cal_values = (
                calendars.from_input(cal_input)
                if isinstance(cal_input, dict)
                else calendars.normalize(self.config_entry.options)
            )
            user_input = _flatten(user_input, dict(self.config_entry.options))
            day = str(user_input.get(CONF_CUSTOM_DAY_TIME, DEFAULT_CUSTOM_DAY_TIME))[:5]
            evening = str(user_input.get(CONF_CUSTOM_EVENING_TIME, DEFAULT_CUSTOM_EVENING_TIME))[:5]
            notify_target = str(user_input.get(CONF_NOTIFY_SERVICE) or "").strip()
            if notify_target:
                user_input[CONF_NOTIFY_SERVICE] = notify_target
            if evening <= day:
                errors[CONF_CUSTOM_EVENING_TIME] = "evening_before_day"
            elif notify_target and not _notify_target_exists(self.hass, notify_target):
                errors["base"] = "notify_unknown"
            elif user_input.get(CONF_AWAY_PERSONS) and not str(user_input.get(CONF_AWAY_PROFILE) or "").strip():
                errors["base"] = "away_profile_missing"
            elif str(user_input.get(CONF_AWAY_PROFILE) or "").strip() and not self._profile_exists(
                str(user_input[CONF_AWAY_PROFILE]).strip()
            ):
                errors["base"] = "away_profile_unknown"
            else:
                data = calendars.apply_to_options(user_input, cal_values)
                # Weichen die Kalender dadurch neu von der Zentrale ab? Dann erst nachfragen.
                hub = calendars.hub_values(self.hass)
                own_before = calendars.normalize(self.config_entry.options)
                if (
                    hub is not None
                    and calendars.key(cal_values) != calendars.key(own_before)
                    and calendars.key(cal_values) != calendars.key(hub)
                ):
                    self._pending = (data, cal_values, hub)
                    return await self.async_step_calendar_deviation()
                return self.async_create_entry(title="", data=data)

        options = {**self.config_entry.options, **(user_input or {})}
        cal_form = cal_values if user_input is not None else calendars.normalize(self.config_entry.options)
        profile_names = self._profile_names()
        minutes = selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=0, max=1440, step=1, unit_of_measurement="min",
                mode=selector.NumberSelectorMode.BOX,
            )
        )
        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_CONTACT_SENSORS,
                    default=options.get(CONF_CONTACT_SENSORS, []),
                ): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="binary_sensor", multiple=True)
                ),
                vol.Optional(
                    CONF_OPEN_DELAY,
                    default=options.get(CONF_OPEN_DELAY, DEFAULT_OPEN_DELAY),
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=0, max=1800, step=5, unit_of_measurement="s",
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
                vol.Optional(
                    CONF_CLOSE_DELAY,
                    default=options.get(CONF_CLOSE_DELAY, DEFAULT_CLOSE_DELAY),
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=0, max=1800, step=5, unit_of_measurement="s",
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
                vol.Optional(
                    CONF_CUSTOM_DAY_TIME,
                    default=options.get(CONF_CUSTOM_DAY_TIME, DEFAULT_CUSTOM_DAY_TIME),
                ): selector.TimeSelector(),
                vol.Optional(
                    CONF_CUSTOM_EVENING_TIME,
                    default=options.get(CONF_CUSTOM_EVENING_TIME, DEFAULT_CUSTOM_EVENING_TIME),
                ): selector.TimeSelector(),
                vol.Optional(SECTION_NOTIFICATIONS): section(
                    vol.Schema(
                        {
                            vol.Optional(
                                CONF_OUTAGE_ISSUE,
                                default=options.get(CONF_OUTAGE_ISSUE, DEFAULT_OUTAGE_ISSUE),
                            ): selector.BooleanSelector(),
                            vol.Optional(
                                CONF_OUTAGE_MINUTES,
                                default=options.get(CONF_OUTAGE_MINUTES, DEFAULT_OUTAGE_MINUTES),
                            ): selector.NumberSelector(
                                selector.NumberSelectorConfig(
                                    min=1, max=1440, step=1, unit_of_measurement="min",
                                    mode=selector.NumberSelectorMode.BOX,
                                )
                            ),
                            vol.Optional(
                                CONF_NOTIFY_SERVICE,
                                default=options.get(CONF_NOTIFY_SERVICE, ""),
                            ): selector.TextSelector(),
                            vol.Optional(
                                CONF_NOTIFY_WINDOW_MINUTES,
                                default=options.get(
                                    CONF_NOTIFY_WINDOW_MINUTES, DEFAULT_NOTIFY_WINDOW_MINUTES
                                ),
                            ): minutes,
                            vol.Optional(
                                CONF_NOTIFY_OFFLINE_MINUTES,
                                default=options.get(
                                    CONF_NOTIFY_OFFLINE_MINUTES, DEFAULT_NOTIFY_OFFLINE_MINUTES
                                ),
                            ): minutes,
                            vol.Optional(
                                CONF_REPAIR_HINTS,
                                default=options.get(CONF_REPAIR_HINTS, DEFAULT_REPAIR_HINTS),
                            ): selector.BooleanSelector(),
                        }
                    ),
                    {"collapsed": True},
                ),
                vol.Optional(SECTION_AUTOMATION): section(
                    vol.Schema(
                        {
                            vol.Optional(
                                CONF_AWAY_PERSONS, description=_suggested(options, CONF_AWAY_PERSONS)
                            ): selector.EntitySelector(
                                selector.EntitySelectorConfig(domain="person", multiple=True)
                            ),
                            vol.Optional(
                                CONF_AWAY_PROFILE, description=_suggested(options, CONF_AWAY_PROFILE)
                            ): selector.SelectSelector(
                                selector.SelectSelectorConfig(
                                    options=profile_names,
                                    custom_value=True,
                                    mode=selector.SelectSelectorMode.DROPDOWN,
                                )
                            ),
                            vol.Optional(
                                CONF_AWAY_DELAY,
                                default=options.get(CONF_AWAY_DELAY, DEFAULT_AWAY_DELAY),
                            ): minutes,
                            vol.Optional(
                                CONF_AWAY_RETURN_ZONE, description=_suggested(options, CONF_AWAY_RETURN_ZONE)
                            ): selector.EntitySelector(selector.EntitySelectorConfig(domain="zone")),
                            vol.Optional(
                                CONF_HOLIDAY_SENSOR, description=_suggested(options, CONF_HOLIDAY_SENSOR)
                            ): selector.EntitySelector(
                                selector.EntitySelectorConfig(domain="binary_sensor", integration="workday")
                            ),
                            vol.Optional(
                                CONF_HOLIDAY_PLAN_DAY,
                                default=str(options.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY),
                            ): selector.SelectSelector(
                                selector.SelectSelectorConfig(
                                    options=[str(d) for d in range(7)],
                                    translation_key="weekday",
                                    mode=selector.SelectSelectorMode.DROPDOWN,
                                )
                            ),
                        }
                    ),
                    {"collapsed": True},
                ),
                vol.Optional(SECTION_CALENDARS): section(
                    vol.Schema(calendars.schema_fields(self.hass, cal_form, profile_names)),
                    {"collapsed": calendars.is_empty(cal_form)},
                ),
                vol.Optional(SECTION_ENERGY): section(
                    vol.Schema(
                        {
                            vol.Optional(
                                CONF_TRACK_HEATING,
                                default=options.get(CONF_TRACK_HEATING, False),
                            ): selector.BooleanSelector(),
                            vol.Optional(
                                CONF_HEATER_POWER,
                                default=options.get(CONF_HEATER_POWER, DEFAULT_HEATER_POWER),
                            ): selector.NumberSelector(
                                selector.NumberSelectorConfig(
                                    min=0, max=10000, step=10, unit_of_measurement="W",
                                    mode=selector.NumberSelectorMode.BOX,
                                )
                            ),
                        }
                    ),
                    {"collapsed": True},
                ),
                vol.Optional(SECTION_PREHEAT): section(
                    vol.Schema(
                        {
                            vol.Optional(
                                CONF_PREHEAT_LEARN,
                                default=options.get(CONF_PREHEAT_LEARN, False),
                            ): selector.BooleanSelector(),
                            vol.Optional(
                                CONF_PREHEAT_MAX_MINUTES,
                                default=options.get(CONF_PREHEAT_MAX_MINUTES, DEFAULT_PREHEAT_MAX_MINUTES),
                            ): selector.NumberSelector(
                                selector.NumberSelectorConfig(
                                    min=15, max=240, step=5, unit_of_measurement="min",
                                    mode=selector.NumberSelectorMode.BOX,
                                )
                            ),
                        }
                    ),
                    {"collapsed": True},
                ),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema, errors=errors)

    async def async_step_calendar_deviation(self, user_input=None):
        """Rückfrage: die Kalender dieses Thermostats weichen damit von der Zentrale ab."""
        _data, cal_values, hub = self._pending
        return self.async_show_menu(
            step_id="calendar_deviation",
            menu_options=["deviation_keep", "deviation_hub"],
            description_placeholders={
                "own": calendars.describe(self.hass, cal_values),
                "hub": calendars.describe(self.hass, hub),
            },
        )

    async def async_step_deviation_keep(self, user_input=None):
        return self.async_create_entry(title="", data=self._pending[0])

    async def async_step_deviation_hub(self, user_input=None):
        data, _cal_values, hub = self._pending
        return self.async_create_entry(title="", data=calendars.apply_to_options(data, hub))

    def _profile_names(self) -> list[str]:
        coordinator = self.hass.data.get(DOMAIN, {}).get(self.config_entry.entry_id)
        profiles = getattr(getattr(coordinator, "profiles", None), "profiles", None) or {}
        return list(profiles)

    def _profile_exists(self, name: str) -> bool:
        names = self._profile_names()
        # Ohne geladene Profile (z. B. Integration gerade nicht geladen) nicht blockieren
        return not names or any(n.casefold() == name.casefold() for n in names)


class EzaiotGeneralOptionsFlow(config_entries.OptionsFlow):
    """Zentrale (Eintrag „EZAIoT Bridge“): Kalender-Regeln für alle Thermostate, Heizkosten, Tuya Local.

    Die Kalender-Regeln werden beim Speichern in alle Thermostate geschrieben; weicht ein
    Thermostat bisher ab, wird vorher gefragt.
    """

    async def async_step_init(self, user_input=None):
        return await self.async_step_general(user_input)

    async def async_step_general(self, user_input=None):
        opts = dict(self.config_entry.options)
        if user_input is not None:
            cal_input = user_input.pop(SECTION_CALENDARS, None)
            tuya_input = user_input.pop(SECTION_TUYA, None)
            perm_input = user_input.pop(SECTION_PERMISSIONS, None)
            data = {**opts}
            # „Wer darf Einstellungen ändern“ (nur Administratoren sehen den Abschnitt)
            if isinstance(perm_input, dict) and self._admin():
                users = [u for u in perm_input.get(CONF_SETTINGS_USERS) or [] if u]
                data.pop(CONF_SETTINGS_USERS, None)
                if users:
                    data[CONF_SETTINGS_USERS] = users
            for key, value in user_input.items():
                if key in GENERAL_SECTIONS and isinstance(value, dict):
                    # leere Felder eines Abschnitts entfernen (z. B. Sensor abgewählt)
                    for field in GENERAL_SECTIONS[key]:
                        data.pop(field, None)
                    data.update({k: v for k, v in value.items() if v not in (None, "", [])})
                else:
                    data[key] = value
            restore = False
            if isinstance(tuya_input, dict) and self._admin():
                data[CONF_TUYA_PATCH] = bool(tuya_input.get(CONF_TUYA_PATCH, tuya_patch.patch_enabled(self.hass)))
                restore = bool(tuya_input.get(CONF_TUYA_RESTORE))
            old_hub = calendars.normalize(opts)
            new_hub = calendars.from_input(cal_input) if isinstance(cal_input, dict) else old_hub
            data = calendars.apply_to_options(data, new_hub)
            self._pending = (data, new_hub, [])
            self._restore = restore
            # Leer = jedes Thermostat behält seine Kalender; sonst bei Änderung verteilen
            if calendars.key(new_hub) != calendars.key(old_hub) and not calendars.is_empty(new_hub):
                deviating = calendars.deviating(self.hass, old_hub, new_hub)
                if deviating:
                    self._pending = (data, new_hub, deviating)
                    return await self.async_step_calendar_distribute()
                calendars.distribute(self.hass, new_hub)
            return await self._async_finish()

        hub_form = calendars.normalize(opts)
        names = calendars.profile_names(self.hass, calendars.thermostat_entries(self.hass))
        power = selector.EntitySelector(selector.EntitySelectorConfig(domain="sensor", device_class="power"))
        cents = selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=0, max=200, step=0.01, unit_of_measurement="ct/kWh", mode=selector.NumberSelectorMode.BOX
            )
        )
        model = opts.get(CONF_COST_MODEL) or (DEFAULT_COST_MODEL if opts.get(CONF_PV_POWER) else "grid_only")
        costs = {
            vol.Optional(CONF_PRICE, description=_suggested(opts, CONF_PRICE)): cents,
            vol.Optional(CONF_PRICE_ENTITY, description=_suggested(opts, CONF_PRICE_ENTITY)): selector.EntitySelector(
                selector.EntitySelectorConfig(domain=["sensor", "input_number"])
            ),
            vol.Optional(CONF_COST_MODEL, default=model): selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=list(COST_MODELS), translation_key="cost_model", mode=selector.SelectSelectorMode.LIST
                )
            ),
            vol.Optional(CONF_PV_PRICE, description=_suggested(opts, CONF_PV_PRICE)): cents,
            vol.Optional(CONF_FEED_IN, description=_suggested(opts, CONF_FEED_IN)): cents,
            vol.Optional(CONF_HOUSE_POWER, description=_suggested(opts, CONF_HOUSE_POWER)): power,
            vol.Optional(CONF_GRID_POWER, description=_suggested(opts, CONF_GRID_POWER)): power,
            vol.Optional(CONF_PV_POWER, description=_suggested(opts, CONF_PV_POWER)): power,
            vol.Optional(CONF_BATTERY_POWER, description=_suggested(opts, CONF_BATTERY_POWER)): power,
        }
        backup = await _tuya_backup_text(self.hass)
        tuya = {
            vol.Optional(CONF_TUYA_PATCH, default=tuya_patch.patch_enabled(self.hass)): selector.BooleanSelector(),
        }
        if backup != "–" and self._admin():
            tuya[vol.Optional(CONF_TUYA_RESTORE, default=False)] = selector.BooleanSelector()
        fields = {
            vol.Optional(SECTION_CALENDARS): section(
                vol.Schema(calendars.schema_fields(self.hass, hub_form, names)),
                {"collapsed": False},
            ),
            vol.Optional(SECTION_COSTS): section(vol.Schema(costs), {"collapsed": True}),
        }
        # Tuya Local ändert Dateien: Abschnitt nur für Administratoren
        if self._admin():
            fields[vol.Optional(SECTION_TUYA)] = section(vol.Schema(tuya), {"collapsed": True})
            fields[vol.Optional(SECTION_PERMISSIONS)] = section(
                vol.Schema(await self._permission_fields(opts)), {"collapsed": True}
            )
        return self.async_show_form(
            step_id="general",
            data_schema=vol.Schema(fields),
            description_placeholders={"tuya_backup": backup},
        )

    def _admin(self) -> bool:
        """Von einem Administrator geöffnet? (HA-Dialog: immer; Karte: steht im Kontext)"""
        return bool((getattr(self, "context", None) or {}).get(CONTEXT_ADMIN, True))

    async def _permission_fields(self, opts: dict) -> dict:
        """Abschnitt „Benutzerrechte“: wer außer den Administratoren Einstellungen ändern darf."""
        chosen = [u for u in opts.get(CONF_SETTINGS_USERS) or [] if isinstance(u, str)]
        options = []
        for user in await self.hass.auth.async_get_users():
            if user.system_generated or not user.is_active or user.is_admin:
                continue
            options.append({"value": user.id, "label": user.name or user.id})
        known = {o["value"] for o in options}
        options += [{"value": u, "label": u} for u in chosen if u not in known]
        options.sort(key=lambda o: o["label"].casefold())
        return {
            vol.Optional(CONF_SETTINGS_USERS, default=chosen): selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=options, multiple=True, mode=selector.SelectSelectorMode.LIST
                )
            ),
        }

    async def _async_finish(self):
        """Speichern; war „Tuya Local wiederherstellen“ angehakt, zuerst die Rückfrage dazu."""
        if getattr(self, "_restore", False):
            return await self.async_step_restore()
        return self.async_create_entry(title="", data=self._pending[0])

    async def async_step_calendar_distribute(self, user_input=None):
        """Rückfrage: Thermostate mit abweichenden Kalendern überschreiben oder behalten."""
        _data, new_hub, deviating = self._pending
        lines = [f"**{entry.title}**\n{calendars.describe(self.hass, own)}" for entry, own in deviating]
        return self.async_show_menu(
            step_id="calendar_distribute",
            menu_options=["distribute_overwrite", "distribute_keep"],
            description_placeholders={
                "thermostats": "\n\n".join(lines),
                "new": calendars.describe(self.hass, new_hub),
            },
        )

    async def async_step_distribute_overwrite(self, user_input=None):
        _data, new_hub, _deviating = self._pending
        calendars.distribute(self.hass, new_hub)
        return await self._async_finish()

    async def async_step_distribute_keep(self, user_input=None):
        _data, new_hub, deviating = self._pending
        calendars.distribute(self.hass, new_hub, keep={entry.entry_id for entry, _ in deviating})
        return await self._async_finish()

    async def async_step_restore(self, user_input=None):
        """Tuya Local wiederherstellen: bestätigen und ausführen."""
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                await tuya_patch.async_restore(self.hass)
            except HomeAssistantError as err:
                errors["base"] = getattr(err, "translation_key", None) or "tuya_local_restore_failed"
            else:
                base = self._pending[0] if getattr(self, "_pending", None) else self.config_entry.options
                return self.async_create_entry(title="", data={**base, CONF_TUYA_PATCH: False})
        return self.async_show_form(
            step_id="restore",
            data_schema=vol.Schema({}),
            errors=errors,
            description_placeholders={"tuya_backup": await _tuya_backup_text(self.hass)},
        )


async def _tuya_backup_text(hass: HomeAssistant) -> str:
    """Backup der installierten Tuya-Local-Version (sprachneutral, für Beschreibungen)."""
    tuya, info = await tuya_patch.async_backup_info(hass)
    if tuya is None or info is None:
        return "–"
    created = str(info["created"]).replace("T", " ")[:16]
    folder = f"{tuya_patch.BACKUP_SUBDIR}/{Path(info['folder']).name}"
    return f"Tuya Local {tuya.version} · {created} · {folder}"
