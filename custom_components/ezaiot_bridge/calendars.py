"""Kalender-Regeln: Liste „Kalender → Profil oder Plan eines Wochentags“.

Die Regeln stehen in jedem Thermostat. Der Eintrag „EZAIoT Bridge“ (Dienst) kann sie
zentral festlegen; beim Speichern werden sie in alle Thermostate eingetragen.
"""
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
    CONF_CALENDAR_RULES,
    CONF_HOLIDAY_CALENDARS,
    CONF_HOLIDAY_PLAN_DAY,
    CONF_HOLIDAY_PROFILE,
    CONF_HOLIDAY_SENSOR,
    CONF_KIND,
    DEFAULT_HOLIDAY_PLAN_DAY,
    DOMAIN,
    KIND_GENERAL,
)

# Felder im Abschnitt „Kalender“ (werden zentral verteilt)
CAL_FIELDS = (CONF_CALENDAR_RULES, CONF_CALENDAR_ENTITY, CONF_HOLIDAY_SENSOR, CONF_HOLIDAY_PLAN_DAY)
# Ältere Einstellungen, die in den Regeln aufgehen
OLD_FIELDS = (
    CONF_CAL_VACATION,
    CONF_CAL_VACATION_PROFILE,
    CONF_CAL_SCHOOL,
    CONF_CAL_SCHOOL_PROFILE,
    CONF_HOLIDAY_CALENDARS,
    CONF_HOLIDAY_PROFILE,
    CONF_CALENDAR_FIXED,
    CONF_CALENDAR_FIXED_PROFILE,
)

WEEKDAYS_DE = ("Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag")
WEEKDAYS_EN = ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")
SUGGESTED_DE = ("Urlaub", "Ferien", "Feiertag")
SUGGESTED_EN = ("Vacation", "School holidays", "Holiday")


def german(hass: HomeAssistant) -> bool:
    return str(hass.config.language or "").startswith("de")


def as_list(value: Any) -> list[str]:
    if not value:
        return []
    if isinstance(value, str):
        return [value]
    return [str(v) for v in value if v]


def normalize_target(value: Any) -> str | None:
    text = str(value or "").strip()
    if not text:
        return None
    if text.startswith("weekday:"):
        day = text.split(":", 1)[1]
        return f"weekday:{int(day)}" if day.isdigit() and 0 <= int(day) <= 6 else None
    if text.startswith("profile:"):
        name = text.split(":", 1)[1].strip()
        return f"profile:{name}" if name else None
    return f"profile:{text}"  # eigener Wert im Auswahlfeld = Profilname


def normalize_rules(raw: Any) -> list[dict[str, str]]:
    rules: list[dict[str, str]] = []
    seen: set[tuple[str, str]] = set()
    for item in raw if isinstance(raw, list) else []:
        if not isinstance(item, dict):
            continue
        calendar = str(item.get("calendar") or "").strip()
        target = normalize_target(item.get("target"))
        if not calendar.startswith("calendar.") or not target:
            continue
        key = (calendar, target.casefold())
        if key in seen:
            continue
        seen.add(key)
        rule = {"calendar": calendar, "target": target}
        if item.get("icon"):
            rule["icon"] = str(item["icon"])
        rules.append(rule)
    return rules


def _migrated_rules(opts: dict) -> list[dict[str, str]]:
    """Regeln aus den älteren Feldern (Urlaub, Ferien, festes Profil, Feiertage)."""
    raw: list[dict[str, str]] = []
    pairs = (
        (CONF_CAL_VACATION, CONF_CAL_VACATION_PROFILE),
        (CONF_CAL_SCHOOL, CONF_CAL_SCHOOL_PROFILE),
        (CONF_CALENDAR_FIXED, CONF_CALENDAR_FIXED_PROFILE),
    )
    for cal_key, profile_key in pairs:
        profile = str(opts.get(profile_key) or "").strip()
        if profile:
            raw += [{"calendar": c, "target": f"profile:{profile}"} for c in as_list(opts.get(cal_key))]
    plan_day = str(opts.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY)
    holiday_profile = str(opts.get(CONF_HOLIDAY_PROFILE) or "").strip()
    for c in as_list(opts.get(CONF_HOLIDAY_CALENDARS)):
        raw.append({"calendar": c, "target": f"weekday:{plan_day}"})
        if holiday_profile:
            raw.append({"calendar": c, "target": f"profile:{holiday_profile}"})
    return normalize_rules(raw)


def normalize(options: dict) -> dict[str, Any]:
    """Kalender-Einstellungen eines Eintrags (ältere Felder werden übernommen)."""
    opts = dict(options)
    if CONF_CALENDAR_RULES in opts:
        rules = normalize_rules(opts.get(CONF_CALENDAR_RULES))
    else:
        rules = _migrated_rules(opts)
    plan_day = str(opts.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY)
    return {
        CONF_CALENDAR_RULES: rules,
        CONF_CALENDAR_ENTITY: as_list(opts.get(CONF_CALENDAR_ENTITY)),
        CONF_HOLIDAY_SENSOR: str(opts.get(CONF_HOLIDAY_SENSOR) or "").strip() or None,
        CONF_HOLIDAY_PLAN_DAY: plan_day if plan_day.isdigit() and int(plan_day) <= 6 else DEFAULT_HOLIDAY_PLAN_DAY,
    }


def key(values: dict[str, Any]) -> tuple:
    """Zum Vergleichen (ohne Symbole, Profilnamen ohne Groß-/Kleinschreibung)."""
    return (
        tuple((r["calendar"], r["target"].casefold()) for r in values.get(CONF_CALENDAR_RULES) or []),
        tuple(sorted(as_list(values.get(CONF_CALENDAR_ENTITY)))),
        values.get(CONF_HOLIDAY_SENSOR) or None,
        str(values.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY) if values.get(CONF_HOLIDAY_SENSOR) else None,
    )


def is_empty(values: dict[str, Any]) -> bool:
    return not (values.get(CONF_CALENDAR_RULES) or values.get(CONF_CALENDAR_ENTITY) or values.get(CONF_HOLIDAY_SENSOR))


def apply_to_options(options: dict, values: dict[str, Any]) -> dict:
    """Kalender-Einstellungen in Optionen schreiben (ältere Felder entfernen)."""
    data = {k: v for k, v in options.items() if k not in CAL_FIELDS and k not in OLD_FIELDS}
    data[CONF_CALENDAR_RULES] = list(values.get(CONF_CALENDAR_RULES) or [])
    if values.get(CONF_CALENDAR_ENTITY):
        data[CONF_CALENDAR_ENTITY] = list(values[CONF_CALENDAR_ENTITY])
    if values.get(CONF_HOLIDAY_SENSOR):
        data[CONF_HOLIDAY_SENSOR] = values[CONF_HOLIDAY_SENSOR]
    data[CONF_HOLIDAY_PLAN_DAY] = str(values.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY)
    return data


def from_input(section_input: dict) -> dict[str, Any]:
    """Werte aus dem Formular-Abschnitt (fehlende Felder = leer)."""
    return normalize({k: section_input.get(k) for k in CAL_FIELDS} | {CONF_CALENDAR_RULES: section_input.get(CONF_CALENDAR_RULES) or []})


def rule_profiles(values: dict[str, Any]) -> list[str]:
    return [r["target"].split(":", 1)[1] for r in values.get(CONF_CALENDAR_RULES) or [] if r["target"].startswith("profile:")]


def general_entry(hass: HomeAssistant) -> ConfigEntry | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.data.get(CONF_KIND) == KIND_GENERAL:
            return entry
    return None


def thermostat_entries(hass: HomeAssistant) -> list[ConfigEntry]:
    return [e for e in hass.config_entries.async_entries(DOMAIN) if e.data.get(CONF_KIND) != KIND_GENERAL]


def hub_values(hass: HomeAssistant) -> dict[str, Any] | None:
    """Kalender der Zentrale (Eintrag „EZAIoT Bridge“) oder None, wenn dort nichts festgelegt ist."""
    entry = general_entry(hass)
    if entry is None:
        return None
    values = normalize(entry.options)
    return None if is_empty(values) else values


def profile_names(hass: HomeAssistant, entries: list[ConfigEntry]) -> list[str]:
    names: list[str] = []
    for entry in entries:
        coordinator = hass.data.get(DOMAIN, {}).get(entry.entry_id)
        profiles = getattr(getattr(coordinator, "profiles", None), "profiles", None) or {}
        for name in profiles:
            if name not in names:
                names.append(name)
    return names


def rule_selector(hass: HomeAssistant, profiles: list[str]) -> selector.ObjectSelector:
    """Liste der Regeln mit Bearbeiten, Löschen und Verschieben (Reihenfolge = Vorrang)."""
    de = german(hass)
    options = [{"value": f"profile:{n}", "label": f"Profil: {n}" if de else f"Profile: {n}"} for n in profiles]
    known = {n.casefold() for n in profiles}
    for n in SUGGESTED_DE if de else SUGGESTED_EN:
        if n.casefold() not in known:
            options.append(
                {"value": f"profile:{n}", "label": f"Profil: {n} (wird angelegt)" if de else f"Profile: {n} (will be created)"}
            )
    days = WEEKDAYS_DE if de else WEEKDAYS_EN
    options += [
        {"value": f"weekday:{i}", "label": f"Wochenplan von {d} (nur „Benutzerdefiniert“)" if de else f"Week plan of {d} (\"Custom\" only)"}
        for i, d in enumerate(days)
    ]
    return selector.ObjectSelector(
        selector.ObjectSelectorConfig(
            multiple=True,
            label_field="calendar",
            description_field="target",
            translation_key="calendar_rules",
            fields={
                "calendar": {"required": True, "selector": {"entity": {"domain": "calendar"}}},
                "target": {
                    "required": True,
                    "selector": {"select": {"options": options, "custom_value": True, "mode": "dropdown"}},
                },
            },
        )
    )


def schema_fields(hass: HomeAssistant, values: dict[str, Any], names: list[str]) -> dict:
    """Formularfelder des Abschnitts „Kalender“ (Thermostat und Zentrale)."""

    def sug(field: str) -> dict:
        value = values.get(field)
        return {"suggested_value": value} if value not in (None, "", []) else {}

    return {
        vol.Optional(CONF_CALENDAR_RULES, description=sug(CONF_CALENDAR_RULES)): rule_selector(hass, names),
        vol.Optional(CONF_CALENDAR_ENTITY, description=sug(CONF_CALENDAR_ENTITY)): selector.EntitySelector(
            selector.EntitySelectorConfig(domain="calendar", multiple=True)
        ),
        vol.Optional(CONF_HOLIDAY_SENSOR, description=sug(CONF_HOLIDAY_SENSOR)): selector.EntitySelector(
            selector.EntitySelectorConfig(domain="binary_sensor", integration="workday")
        ),
        vol.Optional(
            CONF_HOLIDAY_PLAN_DAY, default=str(values.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY)
        ): selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=[str(d) for d in range(7)], translation_key="weekday", mode=selector.SelectSelectorMode.DROPDOWN
            )
        ),
    }


def _name(hass: HomeAssistant, entity_id: str) -> str:
    state = hass.states.get(entity_id)
    return state.attributes.get("friendly_name", entity_id) if state else entity_id


def describe(hass: HomeAssistant, values: dict[str, Any]) -> str:
    """Einstellungen lesbar, z. B. „• Schulferien → Ferien“."""
    de = german(hass)
    days = WEEKDAYS_DE if de else WEEKDAYS_EN
    lines = []
    for rule in values.get(CONF_CALENDAR_RULES) or []:
        kind, _, value = rule["target"].partition(":")
        if kind == "weekday":
            target = (f"Wochenplan von {days[int(value)]}" if de else f"week plan of {days[int(value)]}")
        else:
            target = value
        lines.append(f"• {_name(hass, rule['calendar'])} → {target}")
    if values.get(CONF_CALENDAR_ENTITY):
        names = ", ".join(_name(hass, c) for c in values[CONF_CALENDAR_ENTITY])
        lines.append(f"• {'Profil per Terminname' if de else 'Profile by event title'}: {names}")
    if values.get(CONF_HOLIDAY_SENSOR):
        day = days[int(values.get(CONF_HOLIDAY_PLAN_DAY) or DEFAULT_HOLIDAY_PLAN_DAY)]
        lines.append(f"• {_name(hass, values[CONF_HOLIDAY_SENSOR])} → {('Wochenplan von ' if de else 'week plan of ') + day}")
    return "\n".join(lines) if lines else ("• keine" if de else "• none")


def deviating(hass: HomeAssistant, old_hub: dict[str, Any], new_hub: dict[str, Any]) -> list[tuple[ConfigEntry, dict[str, Any]]]:
    """Thermostate, deren Kalender weder dem bisherigen noch dem neuen Stand der Zentrale entsprechen."""
    result = []
    for entry in thermostat_entries(hass):
        own = normalize(entry.options)
        if key(own) not in (key(old_hub), key(new_hub)):
            result.append((entry, own))
    return result


def distribute(hass: HomeAssistant, new_hub: dict[str, Any], keep: set[str] | None = None) -> int:
    """Kalender der Zentrale in alle Thermostate eintragen (außer den behaltenen). Anzahl geänderter."""
    keep = keep or set()
    count = 0
    for entry in thermostat_entries(hass):
        if entry.entry_id in keep:
            continue
        own = normalize(entry.options)
        if key(own) == key(new_hub) and not any(k in entry.options for k in OLD_FIELDS):
            continue
        hass.config_entries.async_update_entry(entry, options=apply_to_options(entry.options, new_hub))
        count += 1
    return count
