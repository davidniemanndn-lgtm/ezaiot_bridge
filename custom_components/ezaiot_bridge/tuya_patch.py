"""Spielt die EZAIoT-Anpassungen nach einem Tuya-Local-Update wieder in Tuya Local ein.

Ein Update von Tuya Local über HACS ersetzt den ganzen Ordner custom_components/tuya_local.
Damit gehen unsere Änderungen verloren: die Gerätedefinition ezaiot_r9lite_thermostat.yaml
(u. a. DP 30 und DP 106 als Text-Entitäten) sowie die Namen und Symbole in icons.json,
translations/de.json und translations/en.json.

Beim Start prüft die Bridge das einmal (abschaltbar in den Optionen):
- Die YAML wird durch unsere Fassung ersetzt, wenn sie abweicht.
- In die JSON-Dateien werden nur fehlende Schlüssel ergänzt. Vorhandene Einträge von
  Tuya Local bleiben unverändert.
- Vor der ersten Änderung an einer Tuya-Local-Version werden die Originaldateien in
  /config/ezaiot_bridge_backup/tuya_local/<Version>/ gesichert. Dieser Ordner liegt
  außerhalb von custom_components und übersteht so Updates über HACS.
Hat sich etwas geändert, erscheint unter Reparaturen ein Hinweis mit Neustart-Knopf,
denn Namen und Symbole liest Home Assistant nur beim Start ein.

Wiederherstellen spielt das Backup der installierten Tuya-Local-Version zurück.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
import json
import logging
import os
from pathlib import Path
import shutil
import tempfile

from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import issue_registry as ir
from homeassistant.loader import IntegrationNotFound, async_get_integration

from .const import CONF_TUYA_PATCH, DEFAULT_TUYA_PATCH, DOMAIN

_LOGGER = logging.getLogger(__name__)

TUYA_DOMAIN = "tuya_local"
DEVICE_FILE = "ezaiot_r9lite_thermostat.yaml"
DEVICE_REL = f"devices/{DEVICE_FILE}"
JSON_FILES = ("icons.json", "translations/de.json", "translations/en.json")
PATCH_DIR = Path(__file__).parent / "tuya_local_patch"
BACKUP_SUBDIR = "ezaiot_bridge_backup/tuya_local"
BACKUP_INDEX = "backup.json"
ISSUE_PATCHED = "tuya_local_patched"
ISSUE_RESTORED = "tuya_local_restored"
RESTART_ISSUES = (ISSUE_PATCHED, ISSUE_RESTORED)
DATA_DONE = f"{DOMAIN}_tuya_patch_done"


@dataclass
class PatchResult:
    """Was geändert wurde (relative Pfade in tuya_local)."""

    changed: list[str] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)


@dataclass
class TuyaLocal:
    """Installierte Tuya-Local-Integration."""

    path: Path
    version: str


# --------------------------------------------------------------------- Dateien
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
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=f".{path.name}.", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
        os.replace(tmp, path)
    except BaseException:
        Path(tmp).unlink(missing_ok=True)
        raise


def _safe_version(version: str) -> str:
    return "".join(c if c.isalnum() or c in ".-_" else "_" for c in version) or "unbekannt"


def backup_dir(config_dir: Path, version: str) -> Path:
    return config_dir / BACKUP_SUBDIR / _safe_version(version)


def _read_index(folder: Path) -> dict:
    try:
        return json.loads((folder / BACKUP_INDEX).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def _backup_original(tuya: TuyaLocal, folder: Path, rel: str) -> None:
    """Sichert die Originaldatei einmal pro Tuya-Local-Version (vor der ersten Änderung)."""
    index = _read_index(folder)
    files: dict = index.setdefault("files", {})
    if rel in files:
        return  # schon gesichert: das Backup bleibt der unveränderte Stand
    source = tuya.path / rel
    existed = source.is_file()
    if existed:
        target = folder / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
    files[rel] = existed
    index["version"] = tuya.version
    index.setdefault("created", datetime.now().isoformat(timespec="seconds"))
    _write_atomic(folder / BACKUP_INDEX, json.dumps(index, indent=2, ensure_ascii=False) + "\n")


def apply_patch(tuya: TuyaLocal, config_dir: Path, patch_dir: Path = PATCH_DIR) -> PatchResult:
    """Spielt die Anpassungen ein (blockierend, im Executor aufrufen)."""
    result = PatchResult()
    folder = backup_dir(config_dir, tuya.version)

    try:
        ours = (patch_dir / DEVICE_FILE).read_text(encoding="utf-8")
        target = tuya.path / DEVICE_REL
        current = target.read_text(encoding="utf-8") if target.is_file() else None
        if current != ours:
            _backup_original(tuya, folder, DEVICE_REL)
            _write_atomic(target, ours)
            result.changed.append(DEVICE_REL)
    except OSError as err:
        result.errors.append(f"{DEVICE_REL}: {err}")

    for rel in JSON_FILES:
        target = tuya.path / rel
        try:
            if not target.is_file():
                continue  # Sprache fehlt in Tuya Local: nichts anlegen
            text = target.read_text(encoding="utf-8")
            data = json.loads(text)
            extra = json.loads((patch_dir / rel).read_text(encoding="utf-8"))
            if _merge_missing(data, extra):
                _backup_original(tuya, folder, rel)
                # Gleiches Format wie Tuya Local (4 Leerzeichen, Umlaute direkt)
                out = json.dumps(data, indent=4, ensure_ascii=False)
                _write_atomic(target, out + ("\n" if text.endswith("\n") else ""))
                result.changed.append(rel)
        except (OSError, ValueError) as err:
            result.errors.append(f"{rel}: {err}")

    return result


def restore_backup(tuya: TuyaLocal, config_dir: Path) -> PatchResult:
    """Spielt das Backup der installierten Version zurück (blockierend)."""
    folder = backup_dir(config_dir, tuya.version)
    files = _read_index(folder).get("files") or {}
    if not files:
        raise FileNotFoundError(str(folder))
    result = PatchResult()
    for rel, existed in files.items():
        if ".." in Path(rel).parts:
            continue
        target = tuya.path / rel
        try:
            if existed:
                _write_atomic(target, (folder / rel).read_text(encoding="utf-8"))
                result.changed.append(rel)
            elif target.is_file():
                target.unlink()  # gab es im Original nicht
                result.changed.append(rel)
        except OSError as err:
            result.errors.append(f"{rel}: {err}")
    return result


def backup_info(config_dir: Path, version: str) -> dict | None:
    """Backup der Version (Ordner, Datum, Dateien) oder None."""
    folder = backup_dir(config_dir, version)
    index = _read_index(folder)
    if not index.get("files"):
        return None
    return {"folder": str(folder), "created": index.get("created", ""), "files": list(index["files"])}


# ------------------------------------------------------------------ Home Assistant
async def async_tuya_local(hass: HomeAssistant) -> TuyaLocal | None:
    """Tuya Local als benutzerdefinierte Integration (sonst None)."""
    try:
        integration = await async_get_integration(hass, TUYA_DOMAIN)
    except IntegrationNotFound:
        return None
    if integration.is_built_in:
        return None
    path = Path(integration.file_path)
    if not (path / "devices").is_dir():
        return None
    return TuyaLocal(path, str(integration.version or "unbekannt"))


def patch_enabled(hass: HomeAssistant) -> bool:
    """Automatik an? Der Schalter wird in allen Thermostaten gleich gehalten."""
    entries = hass.config_entries.async_entries(DOMAIN)
    return bool(entries) and all(
        e.options.get(CONF_TUYA_PATCH, DEFAULT_TUYA_PATCH) for e in entries
    )


@callback
def async_set_patch_enabled(hass: HomeAssistant, enabled: bool, exclude: str | None = None) -> None:
    """Schalter für alle Thermostate gleich setzen (Tuya Local gibt es nur einmal)."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.entry_id == exclude:
            continue
        if entry.options.get(CONF_TUYA_PATCH, DEFAULT_TUYA_PATCH) != enabled:
            hass.config_entries.async_update_entry(
                entry, options={**entry.options, CONF_TUYA_PATCH: enabled}
            )


def _restart_issue(hass: HomeAssistant, issue_id: str, files: list[str]) -> None:
    for other in RESTART_ISSUES:
        if other != issue_id:
            ir.async_delete_issue(hass, DOMAIN, other)
    ir.async_create_issue(
        hass,
        DOMAIN,
        issue_id,
        is_fixable=True,
        is_persistent=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key=issue_id,
        translation_placeholders={"files": ", ".join(files)},
    )


async def async_apply(hass: HomeAssistant) -> PatchResult | None:
    """Einmal pro Start einspielen und bei Änderungen einen Neustart anbieten."""
    if hass.data.get(DATA_DONE) or not patch_enabled(hass):
        return None
    hass.data[DATA_DONE] = True

    tuya = await async_tuya_local(hass)
    if tuya is None:
        _LOGGER.debug("Tuya Local nicht als benutzerdefinierte Integration gefunden")
        return None

    result = await hass.async_add_executor_job(apply_patch, tuya, Path(hass.config.config_dir))
    for err in result.errors:
        _LOGGER.warning("Tuya Local konnte nicht angepasst werden: %s", err)
    if result.changed:
        _LOGGER.info(
            "EZAIoT-Anpassungen in Tuya Local %s eingespielt: %s", tuya.version, ", ".join(result.changed)
        )
        _restart_issue(hass, ISSUE_PATCHED, result.changed)
    return result


async def async_backup_info(hass: HomeAssistant) -> tuple[TuyaLocal | None, dict | None]:
    tuya = await async_tuya_local(hass)
    if tuya is None:
        return None, None
    info = await hass.async_add_executor_job(backup_info, Path(hass.config.config_dir), tuya.version)
    return tuya, info


async def async_restore(hass: HomeAssistant) -> PatchResult:
    """Backup zurückspielen, Automatik in allen Thermostaten aus, Neustart anbieten."""
    tuya = await async_tuya_local(hass)
    if tuya is None:
        raise HomeAssistantError(
            translation_domain=DOMAIN, translation_key="tuya_local_not_found"
        )
    try:
        result = await hass.async_add_executor_job(
            restore_backup, tuya, Path(hass.config.config_dir)
        )
    except FileNotFoundError as err:
        raise HomeAssistantError(
            translation_domain=DOMAIN,
            translation_key="tuya_local_no_backup",
            translation_placeholders={"version": tuya.version},
        ) from err
    if result.errors:
        raise HomeAssistantError(
            translation_domain=DOMAIN,
            translation_key="tuya_local_restore_failed",
            translation_placeholders={"errors": "; ".join(result.errors)},
        )
    _LOGGER.info("Tuya Local %s wiederhergestellt: %s", tuya.version, ", ".join(result.changed))
    hass.data.pop(DATA_DONE, None)  # wird die Automatik wieder eingeschaltet, sofort einspielen
    # Sonst spielt die Automatik beim nächsten Start alles wieder ein
    async_set_patch_enabled(hass, False)
    _restart_issue(hass, ISSUE_RESTORED, result.changed)
    return result
