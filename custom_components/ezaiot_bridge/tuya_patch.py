"""Spielt die EZAIoT-Anpassungen nach einem Tuya-Local-Update wieder in Tuya Local ein.

Ein Update von Tuya Local über HACS ersetzt den ganzen Ordner custom_components/tuya_local.
Damit gehen unsere Änderungen verloren: die Gerätedefinition ezaiot_r9lite_thermostat.yaml
(u. a. DP 30 und DP 106 als Text-Entitäten) sowie die Namen und Symbole in icons.json,
translations/de.json und translations/en.json.

Geändert wird nur mit Zustimmung (bei der Einrichtung oder per Schalter im Eintrag
„EZAIoT Bridge – Allgemein“). Ältere Einrichtungen behalten die Funktion.
Ist sie an, prüft die Bridge beim Start:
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
from datetime import timedelta
import json
import logging
import os
from pathlib import Path
import shutil
import tempfile

from homeassistant.components import persistent_notification
from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.loader import IntegrationNotFound, async_get_integration
from homeassistant.util import dt as dt_util

from .const import CONF_KIND, CONF_TUYA_PATCH, DOMAIN, KIND_GENERAL, LEGACY_TUYA_PATCH

_LOGGER = logging.getLogger(__name__)

TUYA_DOMAIN = "tuya_local"
DEVICE_FILE = "ezaiot_r9lite_thermostat.yaml"
DEVICE_REL = f"devices/{DEVICE_FILE}"
JSON_FILES = ("icons.json", "translations/de.json", "translations/en.json")
PATCH_DIR = Path(__file__).parent / "tuya_local_patch"
BACKUP_SUBDIR = "ezaiot_bridge_backup/tuya_local"
BACKUP_INDEX = "backup.json"
KEEP_OLD_BACKUPS = 2  # außer dem der installierten Version, damit der Ordner nicht vollläuft
ISSUE_PATCHED = "tuya_local_patched"
ISSUE_RESTORED = "tuya_local_restored"
RESTART_ISSUES = (ISSUE_PATCHED, ISSUE_RESTORED)
DATA_DONE = f"{DOMAIN}_tuya_patch_done"
NOTIFICATION_ID = f"{DOMAIN}_tuya_local_error"
DATA_WATCH = f"{DOMAIN}_tuya_patch_watch"
WATCH_INTERVAL = timedelta(minutes=5)
DATA_STATUS = f"{DOMAIN}_tuya_patch_status"
SIGNAL_STATUS = f"{DOMAIN}_tuya_patch_status"

# Zustände für den Status-Sensor
STATE_OK = "ok"
STATE_ERROR = "error"
STATE_DISABLED = "disabled"
STATE_NOT_FOUND = "not_found"
STATE_RESTORED = "restored"
STATUS_STATES = [STATE_OK, STATE_ERROR, STATE_DISABLED, STATE_NOT_FOUND, STATE_RESTORED]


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
    index.setdefault("created", dt_util.now().isoformat(timespec="seconds"))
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

    if result.changed:
        prune_backups(config_dir, tuya.version)
        # Zeitpunkt der letzten Anpassung (übersteht Neustarts, für den Sensor)
        try:
            index = _read_index(folder)
            if index.get("files"):
                index["applied"] = dt_util.now().isoformat(timespec="seconds")
                _write_atomic(folder / BACKUP_INDEX, json.dumps(index, indent=2, ensure_ascii=False) + "\n")
        except OSError as err:
            _LOGGER.debug("Backup-Index nicht aktualisiert: %s", err)
    return result


def restore_backup(tuya: TuyaLocal, config_dir: Path) -> PatchResult:
    """Spielt das Backup der installierten Version zurück (blockierend)."""
    folder = backup_dir(config_dir, tuya.version)
    files = _read_index(folder).get("files") or {}
    if not files:
        raise FileNotFoundError(str(folder))
    result = PatchResult()
    base = tuya.path.resolve()
    for rel, existed in files.items():
        target = tuya.path / rel
        try:
            # Nur Dateien innerhalb von Tuya Local, auch wenn der Backup-Index verändert wurde
            if Path(rel).is_absolute() or ".." in Path(rel).parts:
                raise ValueError(rel)
            target.resolve().relative_to(base)
        except (OSError, ValueError):
            _LOGGER.warning("Eintrag im Backup-Index übersprungen: %s", rel)
            continue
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
    return {
        "folder": str(folder),
        "version": index.get("version") or version,
        "created": index.get("created", ""),
        "applied": index.get("applied", ""),
        "files": list(index["files"]),
    }


def prune_backups(config_dir: Path, current: str, keep: int = KEEP_OLD_BACKUPS) -> list[str]:
    """Löscht Backups älterer Versionen bis auf die neuesten `keep`. Gibt die gelöschten zurück.

    Wiederherstellen nutzt nur das Backup der installierten Version; ein paar ältere
    bleiben für den Fall, dass man Tuya Local in HACS zurücksetzt.
    """
    root = config_dir / BACKUP_SUBDIR
    if not root.is_dir():
        return []
    current_folder = backup_dir(config_dir, current).name
    old = []
    for folder in root.iterdir():
        if folder.name == current_folder or not folder.is_dir():
            continue
        index = _read_index(folder)
        if index.get("files"):  # nur eigene Backup-Ordner anfassen
            old.append((str(index.get("created", "")), folder))
    old.sort(reverse=True)
    removed = []
    for _created, folder in old[keep:]:
        try:
            shutil.rmtree(folder)
            removed.append(folder.name)
        except OSError as err:
            _LOGGER.warning("Altes Backup %s nicht gelöscht: %s", folder, err)
    if removed:
        _LOGGER.info("Alte Tuya-Local-Backups gelöscht: %s", ", ".join(removed))
    return removed


def all_backups(config_dir: Path) -> list[dict]:
    """Alle Backups (auch älterer Tuya-Local-Versionen), neueste zuerst."""
    root = config_dir / BACKUP_SUBDIR
    found = []
    if root.is_dir():
        for folder in root.iterdir():
            index = _read_index(folder) if folder.is_dir() else {}
            if index.get("files"):
                found.append({"version": index.get("version") or folder.name, "created": index.get("created", "")})
    return sorted(found, key=lambda b: b["created"], reverse=True)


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
    # Version von der Festplatte lesen: Home Assistant merkt sich die beim Start geladene,
    # nach einem HACS-Update vor dem Neustart ist aber schon die neue installiert.
    version = await hass.async_add_executor_job(_disk_version, path)
    if version is None:
        return None
    return TuyaLocal(path, version or str(integration.version or "unbekannt"))


def _disk_version(path: Path) -> str | None:
    """Version aus manifest.json ("" wenn unlesbar), None wenn kein Tuya-Local-Ordner."""
    if not (path / "devices").is_dir():
        return None
    try:
        return str(json.loads((path / "manifest.json").read_text(encoding="utf-8")).get("version") or "")
    except (OSError, ValueError):
        return ""


def _watch_key(path: Path) -> tuple | None:
    """Version und Änderungszeit von manifest.json (ändern sich bei jedem Update)."""
    try:
        return (_disk_version(path), (path / "manifest.json").stat().st_mtime_ns)
    except OSError:
        return None


def general_entry(hass: HomeAssistant):
    """Eintrag „EZAIoT Bridge – Allgemein“ (Einstellungen der ganzen Integration) oder None."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.data.get(CONF_KIND) == KIND_GENERAL:
            return entry
    return None


def patch_enabled(hass: HomeAssistant) -> bool:
    """Automatik an? Steht im allgemeinen Eintrag."""
    if (general := general_entry(hass)) is not None:
        return bool(general.options.get(CONF_TUYA_PATCH, LEGACY_TUYA_PATCH))
    # Allgemeiner Eintrag noch nicht angelegt (erster Start nach dem Update): früher stand der
    # Schalter in jedem Thermostat. Ohne Eintrag (Neuinstallation) wird nichts geändert.
    entries = hass.config_entries.async_entries(DOMAIN)
    if not entries:
        return False
    return all(
        e.options.get(CONF_TUYA_PATCH, e.data.get(CONF_TUYA_PATCH, LEGACY_TUYA_PATCH)) for e in entries
    )


@callback
def async_set_patch_enabled(hass: HomeAssistant, enabled: bool) -> None:
    """Schalter im allgemeinen Eintrag setzen (ohne ihn: in allen Einträgen, wie früher)."""
    general = general_entry(hass)
    entries = [general] if general is not None else hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.options.get(CONF_TUYA_PATCH) != enabled:
            hass.config_entries.async_update_entry(
                entry, options={**entry.options, CONF_TUYA_PATCH: enabled}
            )


def status(hass: HomeAssistant) -> dict:
    """Stand für die Sensoren des allgemeinen Eintrags."""
    return hass.data.setdefault(
        DATA_STATUS,
        {
            "state": None,
            "version": None,
            "backup": None,
            "backups": [],
            "last_check": None,
            "changed": [],
            "errors": [],
        },
    )


@callback
def _set_status(hass: HomeAssistant, **values) -> None:
    status(hass).update(values)
    async_dispatcher_send(hass, SIGNAL_STATUS)


async def async_refresh_status(hass: HomeAssistant) -> dict:
    """Version und Backup neu lesen (z. B. beim Laden der Sensoren)."""
    tuya, info = await async_backup_info(hass)
    current = status(hass)
    state = current["state"]
    if tuya is None:
        state = STATE_NOT_FOUND
    elif not patch_enabled(hass):
        state = STATE_RESTORED if state == STATE_RESTORED else STATE_DISABLED
    elif state in (None, STATE_DISABLED, STATE_NOT_FOUND):
        state = STATE_OK if current["last_check"] else None
    backups = await hass.async_add_executor_job(all_backups, Path(hass.config.config_dir))
    _set_status(hass, state=state, version=tuya.version if tuya else None, backup=info, backups=backups)
    return status(hass)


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


@callback
def _error_notification(hass: HomeAssistant, tuya: TuyaLocal, result: PatchResult) -> None:
    """Fehlermeldung als Benachrichtigung (lässt sich verwerfen)."""
    errors = "\n".join(f"- `{e}`" for e in result.errors)
    if (hass.config.language or "").startswith("de"):
        title = "EZAIoT: Tuya Local konnte nicht angepasst werden"
        message = (
            f"Die EZAIoT Bridge konnte ihre Anpassungen nicht vollständig in Tuya Local "
            f"{tuya.version} einspielen:\n\n{errors}\n\n"
            "Ohne die EZAIoT-Gerätedefinition fehlen der Bridge eventuell Wochenplan und "
            "Display-Einstellungen. Mögliche Ursachen: Die Datei ist beschädigt oder nicht "
            "beschreibbar. Abhilfe: Tuya Local in HACS erneut herunterladen und Home Assistant "
            "neu starten. Die Bridge versucht es bei jedem Start und nach jedem Tuya-Local-Update "
            "erneut; klappt es, verschwindet diese Meldung von selbst."
        )
    else:
        title = "EZAIoT: Tuya Local could not be updated"
        message = (
            f"The EZAIoT bridge could not fully apply its changes to Tuya Local "
            f"{tuya.version}:\n\n{errors}\n\n"
            "Without the EZAIoT device definition, the bridge may be missing the schedule and "
            "display settings. Possible causes: the file is damaged or not writable. To fix it, "
            "download Tuya Local again in HACS and restart Home Assistant. The bridge tries again "
            "on every start and after every Tuya Local update; once it works, this message "
            "disappears by itself."
        )
    persistent_notification.async_create(hass, message, title=title, notification_id=NOTIFICATION_ID)


async def async_apply(hass: HomeAssistant) -> PatchResult | None:
    """Beim Start einmal einspielen. Nur hier ist danach noch ein Neustart nötig."""
    if hass.data.get(DATA_DONE) or not patch_enabled(hass):
        return None
    hass.data[DATA_DONE] = True
    tuya = await async_tuya_local(hass)
    if tuya is None:
        _LOGGER.debug("Tuya Local nicht als benutzerdefinierte Integration gefunden")
        _set_status(hass, state=STATE_NOT_FOUND, version=None)
        return None
    result = await _async_patch(hass, "start", tuya)
    await _async_start_watch(hass, tuya.path)
    return result


async def _async_patch(hass: HomeAssistant, reason: str, tuya: TuyaLocal | None = None) -> PatchResult | None:
    """Einspielen. reason: start, manual (Taste), update (Tuya Local wurde gerade aktualisiert) oder stop."""
    if tuya is None:
        tuya = await async_tuya_local(hass)
    if tuya is None:
        return None

    try:
        result = await hass.async_add_executor_job(apply_patch, tuya, Path(hass.config.config_dir))
    except Exception as err:  # noqa: BLE001 - als Meldung zeigen, nicht abbrechen
        _LOGGER.exception("Tuya Local konnte nicht angepasst werden")
        result = PatchResult(errors=[f"{type(err).__name__}: {err}"])
    for err in result.errors:
        _LOGGER.warning("Tuya Local konnte nicht angepasst werden: %s", err)
    if result.errors:
        _error_notification(hass, tuya, result)
    else:
        persistent_notification.async_dismiss(hass, NOTIFICATION_ID)
    if result.changed:
        _LOGGER.info(
            "EZAIoT-Anpassungen in Tuya Local %s eingespielt (%s): %s",
            tuya.version, reason, ", ".join(result.changed),
        )
        # Vor dem Neustart eingespielt (update/stop): der Neustart, den Tuya Local nach dem
        # Update ohnehin braucht, reicht. Nur beim Start war Tuya Local schon ohne geladen.
        if reason in ("start", "manual"):
            _restart_issue(hass, ISSUE_PATCHED, result.changed)
    info = await hass.async_add_executor_job(backup_info, Path(hass.config.config_dir), tuya.version)
    backups = await hass.async_add_executor_job(all_backups, Path(hass.config.config_dir))
    _set_status(
        hass,
        backups=backups,
        state=STATE_ERROR if result.errors else STATE_OK,
        version=tuya.version,
        backup=info,
        last_check=dt_util.now().isoformat(timespec="seconds"),
        changed=list(result.changed),
        errors=list(result.errors),
    )
    return result


async def _async_start_watch(hass: HomeAssistant, path: Path) -> None:
    """Tuya-Local-Updates erkennen, bevor Home Assistant neu startet.

    Merkt sich Version und Änderungszeit von manifest.json. Nur wenn die sich ändern
    (Update über HACS), wird eingespielt: alle 5 Minuten geprüft und ein letztes Mal
    beim Herunterfahren. Ohne Update passiert beim Herunterfahren nichts.
    """
    if hass.data.get(DATA_WATCH):
        return
    state = {"key": await hass.async_add_executor_job(_watch_key, path)}

    async def _async_check(reason: str) -> None:
        key = await hass.async_add_executor_job(_watch_key, path)
        if key == state["key"]:
            return
        state["key"] = key
        if patch_enabled(hass):
            await _async_patch(hass, reason, TuyaLocal(path, (key or ("",))[0] or "unbekannt"))

    async def _async_on_interval(_now) -> None:
        await _async_check("update")

    async def _async_on_stop(_event) -> None:
        hass.data.pop(DATA_WATCH, None)  # einmaliger Listener: nicht mehr abmelden
        # Letzte Chance vor dem Neustart (z. B. direkt nach dem HACS-Update neu gestartet)
        await _async_check("stop")

    hass.data[DATA_WATCH] = (
        async_track_time_interval(hass, _async_on_interval, WATCH_INTERVAL, cancel_on_shutdown=True),
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, _async_on_stop),
    )


@callback
def async_stop_watch(hass: HomeAssistant) -> None:
    """Intervall und Stop-Listener abmelden (letzter Eintrag entladen)."""
    for unsub in hass.data.pop(DATA_WATCH, ()):
        unsub()
    hass.data.pop(DATA_DONE, None)  # beim nächsten Einrichten wieder prüfen und überwachen


async def async_apply_now(hass: HomeAssistant) -> PatchResult:
    """Taste „Anpassungen jetzt einspielen“: sofort, und die Automatik wieder an.

    Wer nach dem Wiederherstellen einspielt, will die Anpassungen zurück; sonst stünde
    die Automatik auf aus, obwohl alles eingespielt ist.
    """
    tuya = await async_tuya_local(hass)
    if tuya is None:
        raise HomeAssistantError(translation_domain=DOMAIN, translation_key="tuya_local_not_found")
    result = await _async_patch(hass, "manual", tuya)
    if not patch_enabled(hass):
        async_set_patch_enabled(hass, True)
    if result is not None and result.errors:
        raise HomeAssistantError(
            translation_domain=DOMAIN,
            translation_key="tuya_local_apply_failed",
            translation_placeholders={"errors": "; ".join(result.errors)},
        )
    return result


async def async_backup_info(hass: HomeAssistant) -> tuple[TuyaLocal | None, dict | None]:
    tuya = await async_tuya_local(hass)
    if tuya is None:
        return None, None
    info = await hass.async_add_executor_job(backup_info, Path(hass.config.config_dir), tuya.version)
    return tuya, info


async def async_restore(hass: HomeAssistant) -> PatchResult:
    """Backup zurückspielen, Automatik aus, Neustart anbieten."""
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
    _set_status(hass, state=STATE_RESTORED, version=tuya.version, changed=list(result.changed), errors=[])
    return result
