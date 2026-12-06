"""Config Flow mit automatischer Erkennung der tuya_local Base64-Entitäten."""
from __future__ import annotations

import base64
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er, selector

from .const import (
    CONF_BOOST_DURATION,
    CONF_BOOST_TEMPERATURE,
    CONF_CLIMATE_ENTITY,
    CONF_CLOSE_DELAY,
    CONF_CONTACT_SENSORS,
    CONF_CUSTOM_DAY_TIME,
    CONF_CUSTOM_EVENING_TIME,
    CONF_DP30_ENTITY,
    CONF_DP106_ENTITY,
    CONF_NAME,
    CONF_OPEN_DELAY,
    DEFAULT_BOOST_DURATION,
    DEFAULT_BOOST_TEMPERATURE,
    DEFAULT_CLOSE_DELAY,
    DEFAULT_CUSTOM_DAY_TIME,
    DEFAULT_CUSTOM_EVENING_TIME,
    DEFAULT_OPEN_DELAY,
    DOMAIN,
)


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


class EzaiotBridgeConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Einrichtungsassistent – wählt nur das climate-Thermostat aus."""

    VERSION = 3

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return EzaiotBridgeOptionsFlow()

    async def async_step_user(self, user_input=None):
        errors: dict[str, str] = {}

        if user_input is not None:
            climate_id: str = user_input[CONF_CLIMATE_ENTITY]
            dp30_id, dp106_id = _detect_tuya_text_entities(self.hass, climate_id)

            if not dp30_id:
                errors["base"] = "dp30_not_found"
            else:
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

                return self.async_create_entry(
                    title=title,
                    data={
                        CONF_NAME: title,
                        CONF_CLIMATE_ENTITY: climate_id,
                        CONF_DP30_ENTITY: dp30_id,
                        CONF_DP106_ENTITY: dp106_id,
                    },
                )

        schema = vol.Schema(
            {
                vol.Required(CONF_CLIMATE_ENTITY): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="climate")
                ),
            }
        )

        return self.async_show_form(
            step_id="user",
            data_schema=schema,
            errors=errors,
        )


class EzaiotBridgeOptionsFlow(config_entries.OptionsFlow):
    """Optionen: Fenster-/Türkontakte und Boost."""

    async def async_step_init(self, user_input=None):
        errors: dict[str, str] = {}
        if user_input is not None:
            day = str(user_input.get(CONF_CUSTOM_DAY_TIME, DEFAULT_CUSTOM_DAY_TIME))[:5]
            evening = str(user_input.get(CONF_CUSTOM_EVENING_TIME, DEFAULT_CUSTOM_EVENING_TIME))[:5]
            if evening <= day:
                errors[CONF_CUSTOM_EVENING_TIME] = "evening_before_day"
            else:
                return self.async_create_entry(title="", data=user_input)

        options = {**self.config_entry.options, **(user_input or {})}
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
                    CONF_BOOST_DURATION,
                    default=options.get(CONF_BOOST_DURATION, DEFAULT_BOOST_DURATION),
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=5, max=240, step=5, unit_of_measurement="min",
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
                vol.Optional(
                    CONF_BOOST_TEMPERATURE,
                    default=options.get(CONF_BOOST_TEMPERATURE, DEFAULT_BOOST_TEMPERATURE),
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=10, max=35, step=0.5, unit_of_measurement="°C",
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
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema, errors=errors)
