"""Spielt die EZAIoT-Gerätedefinition nach einem Tuya-Local-Update wieder in Tuya Local ein.

Ein Update von Tuya Local über HACS ersetzt den ganzen Ordner custom_components/tuya_local.
Damit gehen unsere Änderungen verloren: die Gerätedefinition ezaiot_r9lite_thermostat.yaml
(u. a. DP 30 und DP 106 als Text-Entitäten) sowie die Namen und Symbole in icons.json,
translations/de.json und translations/en.json.

Beim Start prüft die Bridge das einmal:
- Die YAML wird durch unsere Fassung ersetzt, wenn sie abweicht.
- In die JSON-Dateien werden nur fehlende Schlüssel ergänzt. Vorhandene Einträge von
  Tuya Local bleiben unverändert.
Hat sich etwas geändert, erscheint unter Reparaturen ein Hinweis mit Neustart-Knopf,
denn Namen und Symbole liest Home Assistant nur beim Start ein.
"""
from __future__ import annotations

from dataclasses import dataclass, field
import json
import logging
import os
from pathlib import Path
import tempfile

from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir
from homeassistant.loader import IntegrationNotFound, async_get_integration

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

TUYA_DOMAIN = "tuya_local"
DEVICE_FILE = "ezaiot_r9lite_thermostat.yaml"
JSON_FILES = ("icons.json", "translations/de.json", "translations/en.json")
PATCH_DIR = Path(__file__).parent / "tuya_local_patch"
ISSUE_ID = "tuya_local_patched"
DATA_DONE = f"{DOMAIN}_tuya_patch_done"


@dataclass
class PatchResult:
    """Was beim Einspielen geändert wurde (relative Pfade in tuya_local)."""

    changed: list[str] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)

    @property
    def device_changed(self) -> bool:
        return f"devices/{DEVICE_FILE}" in self.changed


def _merge_missing(target: dict, extra: dict) -> bool:
    """Ergänzt fehlende Schlüssel aus extra in target (rekursiv). True, wenn etwas fehlte."""
    changed = False
    for key, value in extra.items():
        if key not in target:
            target[key] = value
            changed = True
        elif isinstance(value, dict) and isinstance(target[key], dict):
            changed |= _merge_missing(target[key], value)
    return changed


def _write_atomic(path: Path, text: str) -> None:
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=f".{path.name}.", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
        os.replace(tmp, path)
    except BaseException:
        Path(tmp).unlink(missing_ok=True)
        raise


def apply_patch(tuya_dir: Path, patch_dir: Path = PATCH_DIR) -> PatchResult:
    """Spielt die Dateien ein (blockierend, im Executor aufrufen)."""
    result = PatchResult()

    rel = f"devices/{DEVICE_FILE}"
    try:
        ours = (patch_dir / DEVICE_FILE).read_text(encoding="utf-8")
        target = tuya_dir / rel
        current = target.read_text(encoding="utf-8") if target.is_file() else None
        if current != ours:
            _write_atomic(target, ours)
            result.changed.append(rel)
    except OSError as err:
        result.errors.append(f"{rel}: {err}")

    for rel in JSON_FILES:
        target = tuya_dir / rel
        try:
            if not target.is_file():
                continue  # Sprache fehlt in Tuya Local: nichts anlegen
            text = target.read_text(encoding="utf-8")
            data = json.loads(text)
            extra = json.loads((patch_dir / rel).read_text(encoding="utf-8"))
            if _merge_missing(data, extra):
                # Gleiches Format wie Tuya Local (4 Leerzeichen, Umlaute direkt)
                out = json.dumps(data, indent=4, ensure_ascii=False)
                _write_atomic(target, out + ("\n" if text.endswith("\n") else ""))
                result.changed.append(rel)
        except (OSError, ValueError) as err:
            result.errors.append(f"{rel}: {err}")

    return result


async def async_tuya_local_dir(hass: HomeAssistant) -> Path | None:
    """Ordner der Tuya-Local-Integration (nur als benutzerdefinierte Integration)."""
    try:
        integration = await async_get_integration(hass, TUYA_DOMAIN)
    except IntegrationNotFound:
        return None
    if integration.is_built_in:
        return None
    path = Path(integration.file_path)
    return path if (path / "devices").is_dir() else None


async def async_apply(hass: HomeAssistant) -> PatchResult | None:
    """Einmal pro Start einspielen und bei Änderungen Hinweis unter Reparaturen zeigen."""
    if hass.data.get(DATA_DONE):
        return None
    hass.data[DATA_DONE] = True

    tuya_dir = await async_tuya_local_dir(hass)
    if tuya_dir is None:
        _LOGGER.debug("Tuya Local nicht als benutzerdefinierte Integration gefunden")
        return None

    result = await hass.async_add_executor_job(apply_patch, tuya_dir)
    for err in result.errors:
        _LOGGER.warning("Tuya Local konnte nicht angepasst werden: %s", err)
    if not result.changed:
        ir.async_delete_issue(hass, DOMAIN, ISSUE_ID)
        return result

    _LOGGER.info("EZAIoT-Anpassungen in Tuya Local eingespielt: %s", ", ".join(result.changed))
    ir.async_create_issue(
        hass,
        DOMAIN,
        ISSUE_ID,
        is_fixable=True,
        is_persistent=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key=ISSUE_ID,
        translation_placeholders={"files": ", ".join(result.changed)},
    )
    return result
