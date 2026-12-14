"""Einstellungen in der Karte: der Optionen-Dialog per WebSocket, auch für berechtigte Nicht-Admins.

Home Assistant zeigt „Konfigurieren“ nur Administratoren. Damit z. B. Mitbewohner die Heizung
einstellen können, ohne Administrator zu werden, öffnet die Karte über diese Befehle denselben Optionen-Dialog.
Dadurch gelten dieselben Felder, Prüfungen und Rückfragen wie in HA selbst.

Wer darf: Administratoren und die Benutzer in `settings_users` (Optionen des Eintrags
„EZAIoT Bridge – Allgemein“). Das prüft das Backend bei jedem Befehl, die Karte blendet nur aus.
Nur für Administratoren: die Liste selbst und „Tuya Local jetzt wiederherstellen“.
"""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import UnknownFlow, section
from homeassistant.helpers import selector
from homeassistant.helpers.translation import async_get_translations

from .const import (
    CONF_CLIMATE_ENTITY,
    CONF_KIND,
    CONF_SETTINGS_USERS,
    CONTEXT_ADMIN,
    CONF_TUYA_RESTORE,
    DOMAIN,
    KIND_GENERAL,
    SECTION_PERMISSIONS,
    SECTION_TUYA,
)
from . import tuya_patch

_FLOWS = f"{DOMAIN}_settings_flows"
# Schlüssel aus dem Ergebnis eines Dialogschritts, die die Karte braucht
_RESULT_KEYS = (
    "type",
    "flow_id",
    "step_id",
    "errors",
    "description_placeholders",
    "menu_options",
    "last_step",
    "reason",
)


@callback
def async_register(hass: HomeAssistant) -> None:
    """WebSocket-Befehle einmalig registrieren."""
    websocket_api.async_register_command(hass, ws_access)
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_set)
    websocket_api.async_register_command(hass, ws_abort)
    websocket_api.async_register_command(hass, ws_users)


def settings_users(hass: HomeAssistant) -> list[str]:
    """Benutzer, die zusätzlich zu den Administratoren Einstellungen ändern dürfen."""
    general = tuya_patch.general_entry(hass)
    users = general.options.get(CONF_SETTINGS_USERS) if general else None
    return [u for u in users or [] if isinstance(u, str)]


def may_change(hass: HomeAssistant, user) -> bool:
    """Darf dieser Benutzer die Einstellungen der EZAIoT Bridge ändern?"""
    return bool(user and (user.is_admin or user.id in settings_users(hass)))


def _entry(hass: HomeAssistant, msg: dict[str, Any]):
    """Eintrag zum Befehl: allgemeiner Eintrag, Eintrag-ID oder Thermostat (climate-Entität)."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if msg.get("general") and entry.data.get(CONF_KIND) == KIND_GENERAL:
            return entry
        if msg.get("entry_id") and entry.entry_id == msg["entry_id"]:
            return entry
        if msg.get("climate_entity") and entry.data.get(CONF_CLIMATE_ENTITY) == msg["climate_entity"]:
            return entry
    return None


def _serialize_schema(schema: vol.Schema, nested: bool = False) -> list[dict[str, Any]]:
    """Formular für die Karte in das Format des HA-Dialogs bringen (Felder, Abschnitte, Auswahl).

    Eigene Umsetzung, weil das Hilfspaket dafür nicht in jeder HA-Installation vorhanden ist.
    Die Formulare der Bridge nutzen nur Auswahlfelder (Selector) und Abschnitte (section).
    """
    fields: list[dict[str, Any]] = []
    for key, value in schema.schema.items():
        item: dict[str, Any] = {"name": str(key.schema), "required": isinstance(key, vol.Required)}
        if key.default is not vol.UNDEFINED:
            item["default"] = key.default()
        if getattr(key, "description", None):
            item["description"] = key.description
        if isinstance(value, section) and not nested:
            item.update(
                {
                    "type": "expandable",
                    "schema": _serialize_schema(value.schema, nested=True),
                    "expanded": not value.options.get("collapsed", False),
                }
            )
        elif isinstance(value, selector.Selector):
            item.update(value.serialize())
        else:
            # Kommt in den Formularen der Bridge nicht vor; als Textfeld anzeigen
            item["selector"] = {"text": {}}
        fields.append(item)
    return fields


def _result_json(result: dict[str, Any]) -> dict[str, Any]:
    """Dialogschritt für die Karte aufbereiten (wie es HA für seinen eigenen Dialog macht)."""
    data = {key: result[key] for key in _RESULT_KEYS if key in result}
    schema = result.get("data_schema")
    if schema is not None:
        data["data_schema"] = _serialize_schema(schema)
    return data


def _strip_admin_fields(user_input: dict[str, Any]) -> dict[str, Any]:
    """Felder, die nur Administratoren ändern dürfen, aus der Eingabe eines Nicht-Admins entfernen."""
    data = dict(user_input)
    data.pop(SECTION_PERMISSIONS, None)
    data.pop(CONF_SETTINGS_USERS, None)
    tuya = data.get(SECTION_TUYA)
    if isinstance(tuya, dict):
        data[SECTION_TUYA] = {k: v for k, v in tuya.items() if k != CONF_TUYA_RESTORE}
    return data


def _check_flow(hass: HomeAssistant, connection, msg) -> bool:
    """Gehört der Dialog diesem Benutzer und darf er noch ändern? Sonst Fehler senden."""
    owner = hass.data.get(_FLOWS, {}).get(msg["flow_id"])
    if owner is None or owner != connection.user.id:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Unknown flow")
        return False
    if not may_change(hass, connection.user):
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "Not allowed")
        return False
    return True


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/settings/access"})
@callback
def ws_access(hass: HomeAssistant, connection, msg) -> None:
    """Darf der Benutzer Einstellungen ändern? Für Admins auch die Liste der Berechtigten."""
    user = connection.user
    result: dict[str, Any] = {"allowed": may_change(hass, user), "admin": bool(user.is_admin)}
    if user.is_admin:
        result["settings_users"] = settings_users(hass)
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/settings/get",
        vol.Optional("entry_id"): str,
        vol.Optional("climate_entity"): str,
        vol.Optional("general"): bool,
        vol.Optional("language"): str,
    }
)
@websocket_api.async_response
async def ws_get(hass: HomeAssistant, connection, msg) -> None:
    """Optionen-Dialog eines Eintrags öffnen; liefert den ersten Schritt und die Texte."""
    user = connection.user
    if not may_change(hass, user):
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "Not allowed")
        return
    entry = _entry(hass, msg)
    if entry is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Entry not found")
        return
    result = await hass.config_entries.options.async_init(
        entry.entry_id, context={"source": "user", CONTEXT_ADMIN: bool(user.is_admin)}
    )
    hass.data.setdefault(_FLOWS, {})[result["flow_id"]] = user.id
    language = msg.get("language") or hass.config.language
    translations: dict[str, str] = {}
    for category in ("options", "selector"):
        translations.update(await async_get_translations(hass, language, category, [DOMAIN]))
    connection.send_result(
        msg["id"],
        {"entry_id": entry.entry_id, "title": entry.title, "step": _result_json(result), "translations": translations},
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/settings/set",
        vol.Required("flow_id"): str,
        vol.Optional("user_input"): dict,
        vol.Optional("next_step_id"): str,
    }
)
@websocket_api.async_response
async def ws_set(hass: HomeAssistant, connection, msg) -> None:
    """Formular absenden oder Menüpunkt wählen. Ist der Dialog fertig, wird der Eintrag gespeichert."""
    if not _check_flow(hass, connection, msg):
        return
    if "next_step_id" in msg:
        user_input: dict[str, Any] = {"next_step_id": msg["next_step_id"]}
    else:
        user_input = dict(msg.get("user_input") or {})
        if not connection.user.is_admin:
            user_input = _strip_admin_fields(user_input)
    try:
        result = await hass.config_entries.options.async_configure(msg["flow_id"], user_input)
    except UnknownFlow:
        hass.data.get(_FLOWS, {}).pop(msg["flow_id"], None)
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Unknown flow")
        return
    except vol.Invalid as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    if result.get("type") in ("create_entry", "abort"):
        hass.data.get(_FLOWS, {}).pop(msg["flow_id"], None)
    connection.send_result(msg["id"], _result_json(result))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/settings/abort", vol.Required("flow_id"): str}
)
@callback
def ws_abort(hass: HomeAssistant, connection, msg) -> None:
    """Dialog ohne Speichern schließen."""
    flows = hass.data.get(_FLOWS, {})
    # Erst den Eigentümer prüfen, dann entfernen: fremde Dialoge bleiben unberührt
    if flows.get(msg["flow_id"]) == connection.user.id:
        flows.pop(msg["flow_id"])
        try:
            hass.config_entries.options.async_abort(msg["flow_id"])
        except UnknownFlow:
            pass
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/settings/users", vol.Required("users"): [str]}
)
@websocket_api.require_admin
@callback
def ws_users(hass: HomeAssistant, connection, msg) -> None:
    """„Wer darf Einstellungen ändern“ speichern (nur Administratoren)."""
    general = tuya_patch.general_entry(hass)
    if general is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "General entry not found")
        return
    users = list(dict.fromkeys(u for u in msg["users"] if u))
    options = {k: v for k, v in general.options.items() if k != CONF_SETTINGS_USERS}
    if users:
        options[CONF_SETTINGS_USERS] = users
    hass.config_entries.async_update_entry(general, options=options)
    connection.send_result(msg["id"], {"settings_users": users})
