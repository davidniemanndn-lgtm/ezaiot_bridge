"""Kalender-Regeln: Felder, Formular und Verteilung aus dem allgemeinen Eintrag an alle Thermostate."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import selector

from .const import (
    CONF_CAL_SCHOOL,
    CONF_CAL_SCHOOL_PROFILE,
    CONF_CAL_VACATION,
    CONF_CAL_VACATION_PROFILE,
    CONF_CALENDAR_ENTITY,
    CONF_CALENDAR_FIXED,
    CONF_CALENDAR_FIXED_PROFILE,
    CONF_HOLIDAY_CALENDARS,
    CONF_HOLIDAY_PLAN_DAY,
    CONF_HOLIDAY_PROFILE,
    CONF_HOLIDAY_SENSOR,
    CONF_KIND,
    DEFAULT_HOLIDAY_PLAN_DAY,
    DOMAIN,
    KIND_GENERAL,
)

# Reihenfolge im Formular: Urlaub, Ferien, Feiertage, dann Termin = Profilname
CAL_FIELDS = (
    CONF_CAL_VACATION,
    CONF_CAL_VACATION_PROFILE,
    CONF_CAL_SCHOOL,
    CONF_CAL_SCHOOL_PROFILE,
    CONF_HOLIDAY_CALENDARS,
    CONF_HOLIDAY_SENSOR,
    CONF_HOLIDAY_PLAN_DAY,
    CONF_HOLIDAY_PROFILE,
    CONF_CALENDAR_ENTITY,
)
MULTI = (CONF_CAL_VACATION, CONF_CAL_SCHOOL, CONF_HOLIDAY_CALENDARS, CONF_CALENDAR_ENTITY)
# Paare Kalender -> Profil, die gemeinsam gelten
PROFILE_OF = {
    CONF_CAL_VACATION: CONF_CAL_VACATION_PROFILE,
    CONF_CAL_SCHOOL: CONF_CAL_SCHOOL_PROFILE,
}


def as_list(value: Any) -> list[str]:
    if not value:
        return []
    if isinstance(value, str):
        return [value]
    return [str(v) for v in value if v]


def normalize(options: dict) -> dict[str, Any]:
    """Kalender-Werte eines Eintrags (ältere Optionen: festes Profil -> Ferien)."""
    opts = dict(options)
    if not opts.get(CONF_CAL_SCHOOL) and opts.get(CONF_CALENDAR_FIXED):
        opts[CONF_CAL_SCHOOL] = opts.get(CONF_CALENDAR_FIXED)
        opts[CONF_CAL_SCHOOL_PROFILE] = opts.get(CONF_CALENDAR_FIXED_PROFILE)
    values: dict[str, Any] = {}
    for key in CAL_FIELDS:
        value = opts.get(key)
        if key in MULTI:
            value = as_list(value)
        elif key == CONF_HOLIDAY_PLAN_DAY:
            value = str(value) if value not in (None, "") else None
        else:
            value = str(value).strip() if value not in (None, "") else None
        values[key] = value
    return values


def comparable(key: str, value: Any) -> Any:
    if key in MULTI:
        return tuple(sorted(as_list(value)))
    if key == CONF_HOLIDAY_PLAN_DAY:
        return str(value) if value not in (None, "") else str(DEFAULT_HOLIDAY_PLAN_DAY)
    if isinstance(value, str):
        return value.strip().casefold() or None
    return value or None


def differs(key: str, a: Any, b: Any) -> bool:
    return comparable(key, a) != comparable(key, b)


def clean(values: dict[str, Any]) -> dict[str, Any]:
    """Leere Werte weglassen (werden aus den Optionen entfernt)."""
    return {k: v for k, v in values.items() if v not in (None, "", [])}


def apply_to_options(options: dict, values: dict[str, Any]) -> dict:
    """Kalender-Werte in die Optionen eines Thermostats schreiben (alte Schlüssel entfernen)."""
    data = {k: v for k, v in options.items() if k not in CAL_FIELDS}
    data.pop(CONF_CALENDAR_FIXED, None)
    data.pop(CONF_CALENDAR_FIXED_PROFILE, None)
    data.update(clean(values))
    return data


def general_entry(hass: HomeAssistant) -> ConfigEntry | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.data.get(CONF_KIND) == KIND_GENERAL:
            return entry
    return None


def thermostat_entries(hass: HomeAssistant) -> list[ConfigEntry]:
    return [e for e in hass.config_entries.async_entries(DOMAIN) if e.data.get(CONF_KIND) != KIND_GENERAL]


def hub_values(hass: HomeAssistant) -> dict[str, Any] | None:
    """Kalender-Werte der Zentrale (allgemeiner Eintrag) oder None, wenn dort nichts festgelegt ist."""
    entry = general_entry(hass)
    if entry is None:
        return None
    values = normalize(entry.options)
    return values if clean(values) else None


def profile_names(hass: HomeAssistant, entries: list[ConfigEntry]) -> list[str]:
    names: list[str] = []
    for entry in entries:
        coordinator = hass.data.get(DOMAIN, {}).get(entry.entry_id)
        profiles = getattr(getattr(coordinator, "profiles", None), "profiles", None) or {}
        for name in profiles:
            if name not in names:
                names.append(name)
    return names


def schema_fields(values: dict[str, Any], names: list[str]) -> dict:
    """Formularfelder für die Kalender-Regeln (Thermostat und Zentrale)."""
    calendars = selector.EntitySelector(selector.EntitySelectorConfig(domain="calendar", multiple=True))
    profile = selector.SelectSelector(
        selector.SelectSelectorConfig(options=names, custom_value=True, mode=selector.SelectSelectorMode.DROPDOWN)
    )
    weekdays = selector.SelectSelector(
        selector.SelectSelectorConfig(
            options=[str(d) for d in range(7)], translation_key="weekday", mode=selector.SelectSelectorMode.DROPDOWN
        )
    )

    def sug(key: str) -> dict:
        value = values.get(key)
        return {"suggested_value": value} if value not in (None, "", []) else {}

    return {
        vol.Optional(CONF_CAL_VACATION, description=sug(CONF_CAL_VACATION)): calendars,
        vol.Optional(CONF_CAL_VACATION_PROFILE, description=sug(CONF_CAL_VACATION_PROFILE)): profile,
        vol.Optional(CONF_CAL_SCHOOL, description=sug(CONF_CAL_SCHOOL)): calendars,
        vol.Optional(CONF_CAL_SCHOOL_PROFILE, description=sug(CONF_CAL_SCHOOL_PROFILE)): profile,
        vol.Optional(CONF_HOLIDAY_CALENDARS, description=sug(CONF_HOLIDAY_CALENDARS)): calendars,
        vol.Optional(CONF_HOLIDAY_SENSOR, description=sug(CONF_HOLIDAY_SENSOR)): selector.EntitySelector(
            selector.EntitySelectorConfig(domain="binary_sensor", integration="workday")
        ),
        vol.Optional(
            CONF_HOLIDAY_PLAN_DAY, default=str(values.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY)
        ): weekdays,
        vol.Optional(CONF_HOLIDAY_PROFILE, description=sug(CONF_HOLIDAY_PROFILE)): profile,
        vol.Optional(CONF_CALENDAR_ENTITY, description=sug(CONF_CALENDAR_ENTITY)): calendars,
    }


def from_input(section_input: dict) -> dict[str, Any]:
    """Werte aus dem Formular-Abschnitt (fehlende Felder = leer)."""
    return normalize({k: section_input.get(k) for k in CAL_FIELDS})


def missing_profile(values: dict[str, Any]) -> str | None:
    """Fehlerschlüssel, wenn zu Urlaubs-/Ferienkalendern das Profil fehlt."""
    for cal_key, profile_key in PROFILE_OF.items():
        if values.get(cal_key) and not values.get(profile_key):
            return "calendar_profile_missing"
    return None


def deviations(
    hass: HomeAssistant, old_hub: dict[str, Any], new_hub: dict[str, Any]
) -> list[tuple[ConfigEntry, str, Any, Any]]:
    """Thermostate, deren Wert in einem geänderten Feld von der bisherigen Zentrale abweicht.

    Rückgabe: (Eintrag, Feld, Wert im Thermostat, bisheriger Wert der Zentrale)
    """
    changed = [k for k in CAL_FIELDS if differs(k, old_hub.get(k), new_hub.get(k))]
    result = []
    for entry in thermostat_entries(hass):
        own = normalize(entry.options)
        for key in changed:
            if differs(key, own.get(key), old_hub.get(key)) and differs(key, own.get(key), new_hub.get(key)):
                result.append((entry, key, own.get(key), old_hub.get(key)))
    return result


def distribute(hass: HomeAssistant, old_hub: dict[str, Any], new_hub: dict[str, Any], keep_deviations: bool) -> int:
    """Geänderte Felder der Zentrale in alle Thermostate eintragen. Gibt die Anzahl geänderter Thermostate zurück."""
    changed = [k for k in CAL_FIELDS if differs(k, old_hub.get(k), new_hub.get(k))]
    count = 0
    for entry in thermostat_entries(hass):
        own = normalize(entry.options)
        new = dict(own)
        for key in changed:
            if keep_deviations and differs(key, own.get(key), old_hub.get(key)):
                continue
            new[key] = new_hub.get(key)
        if any(differs(k, own.get(k), new.get(k)) for k in CAL_FIELDS) or entry.options.get(CONF_CALENDAR_FIXED):
            hass.config_entries.async_update_entry(entry, options=apply_to_options(entry.options, new))
            count += 1
    return count


def describe(
    hass: HomeAssistant,
    key_labels: dict[str, str],
    items: list[tuple[ConfigEntry, str, Any, Any]],
    against_current_hub: bool = False,
) -> str:
    """Liste der Abweichungen für die Rückfrage (Markdown)."""

    def fmt(value: Any) -> str:
        if value in (None, "", [], ()):
            return "–"
        if isinstance(value, (list, tuple)):
            return ", ".join(_name(hass, v) for v in value)
        return _name(hass, str(value))

    german = str(hass.config.language or "").startswith("de")
    if against_current_hub:
        was = "Zentrale" if german else "hub"
    else:
        was = "Zentrale bisher" if german else "hub before"
    return "\n".join(
        f"- {entry.title} – {key_labels.get(key, key)}: {fmt(own)} ({was}: {fmt(old)})"
        for entry, key, own, old in items
    )


def _name(hass: HomeAssistant, value: str) -> str:
    state = hass.states.get(value) if "." in value else None
    return state.attributes.get("friendly_name", value) if state else value
