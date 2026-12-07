"""Aufheizzeit lernen und wärmere Zeitfenster früher beginnen (standardmäßig aus)."""
from __future__ import annotations

from datetime import datetime
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import CONF_PREHEAT_LEARN, CONF_PREHEAT_MAX_MINUTES, DEFAULT_PREHEAT_MAX_MINUTES, DOMAIN

if TYPE_CHECKING:
    from .profiles import ProfileManager

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
INVALID = (None, STATE_UNAVAILABLE, STATE_UNKNOWN)

MIN_STEP = 0.5          # Zieltemperatur muss um mindestens so viel steigen
MIN_DELTA = 0.5         # und so weit über der Raumtemperatur liegen
REACHED = 0.2           # Ziel gilt als erreicht ab Ziel - 0,2 °C
MIN_SECONDS = 10 * 60   # kürzere Messungen sind zu ungenau
MAX_SECONDS = 6 * 3600  # längere (z. B. Fenster offen) zählen nicht
MIN_RATE = 0.2          # °C/h
MAX_RATE = 10.0
ALPHA = 0.3             # Gewicht einer neuen Messung im gleitenden Mittel
MIN_SAMPLES = 2         # erst ab so vielen Messungen wird vorgeheizt


def _float(value: Any) -> float | None:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _minute(slot: list[float]) -> int:
    return int(slot[0]) * 60 + int(slot[1])


class PreheatLearner:
    """Lernt, wie schnell der Raum warm wird, und verschiebt Zeitfenster im eigenen Wochenplan.

    - Messung: Die Zieltemperatur steigt (Zeitplan oder von Hand) und liegt über der
      Raumtemperatur. Gemessen wird bis die Raumtemperatur das Ziel erreicht.
      Daraus wird eine Aufheizrate in °C pro Stunde (gleitendes Mittel).
    - Anwendung: Nur im benutzerdefinierten Wochenplan. Ein Zeitfenster mit höherer
      Temperatur als das vorherige beginnt um (Unterschied ÷ Rate) früher, in
      5-Minuten-Schritten und höchstens ``max_minutes``. Der gespeicherte Plan bleibt
      unverändert, verschoben wird nur, was ans Thermostat geht.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, profiles: ProfileManager) -> None:
        self.hass = hass
        self.profiles = profiles
        self.climate_entity = profiles.climate_entity
        options = entry.options
        self.enabled = bool(options.get(CONF_PREHEAT_LEARN, False))
        try:
            self.max_minutes = max(0, int(float(options.get(CONF_PREHEAT_MAX_MINUTES, DEFAULT_PREHEAT_MAX_MINUTES))))
        except (TypeError, ValueError):
            self.max_minutes = DEFAULT_PREHEAT_MAX_MINUTES
        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.preheat.{entry.entry_id}")
        self.rate: float | None = None
        self.samples = 0
        self.last: dict[str, Any] | None = None
        self._session: dict[str, Any] | None = None
        self._unsubs: list[CALLBACK_TYPE] = []

    # ------------------------------------------------------------------ Lebenszyklus
    async def async_start(self) -> None:
        if not self.enabled:
            return
        data = await self._store.async_load() or {}
        rate = _float(data.get("rate"))
        self.rate = rate if rate and rate > 0 else None
        self.samples = int(data.get("samples", 0) or 0)
        self.last = data.get("last")
        self._unsubs.append(
            async_track_state_change_event(self.hass, [self.climate_entity], self._on_climate_change)
        )
        self.profiles.plan_adjust = self.adjust_week
        self.profiles.preheat_info = self.as_attributes

    @callback
    def async_stop(self) -> None:
        if not self.enabled:
            return
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        self._session = None
        self.profiles.plan_adjust = None
        self.profiles.preheat_info = None

    def _save(self) -> None:
        self._store.async_delay_save(
            lambda: {"rate": self.rate, "samples": self.samples, "last": self.last}, 10
        )

    # ------------------------------------------------------------------ Messen
    @callback
    def _on_climate_change(self, event: Event) -> None:
        new = event.data.get("new_state")
        old = event.data.get("old_state")
        if new is None or new.state in INVALID or new.state == "off":
            self._set_session(None)
            return
        target = _float(new.attributes.get("temperature"))
        current = _float(new.attributes.get("current_temperature"))
        if target is None or current is None:
            return
        old_target = (
            _float(old.attributes.get("temperature")) if old is not None and old.state not in INVALID else None
        )
        now = dt_util.utcnow()
        session = self._session
        if session is not None and target != session["target"]:
            session = None
            self._set_session(None)
        if session is None:
            if old_target is not None and target - old_target >= MIN_STEP and target - current >= MIN_DELTA:
                self._set_session({"start": now, "from": current, "target": target})
            return
        elapsed = (now - session["start"]).total_seconds()
        if elapsed > MAX_SECONDS:
            self._set_session(None)
            return
        if current >= target - REACHED:
            self._set_session(None)
            delta = current - session["from"]
            if elapsed >= MIN_SECONDS and delta >= MIN_DELTA - REACHED:
                self._learn(delta / (elapsed / 3600), delta, elapsed, now)

    def _set_session(self, session: dict[str, Any] | None) -> None:
        changed = (session is None) != (self._session is None)
        self._session = session
        if changed:
            self.profiles._notify()

    def _learn(self, rate: float, delta: float, elapsed: float, now: datetime) -> None:
        rate = min(MAX_RATE, max(MIN_RATE, rate))
        self.rate = rate if self.rate is None else self.rate * (1 - ALPHA) + rate * ALPHA
        self.samples += 1
        self.last = {
            "at": now.isoformat(),
            "delta": round(delta, 1),
            "minutes": round(elapsed / 60),
            "rate": round(rate, 2),
        }
        _LOGGER.debug("%s: Aufheizrate %.2f °C/h gemessen, Mittel %.2f °C/h", self.climate_entity, rate, self.rate)
        self._save()
        self.profiles._notify()

    # ------------------------------------------------------------------ Anwenden
    @property
    def active(self) -> bool:
        return self.enabled and self.rate is not None and self.samples >= MIN_SAMPLES and self.max_minutes > 0

    def lead_minutes(self, delta: float) -> int:
        """Vorlauf für einen Temperaturanstieg um ``delta`` °C (0 wenn nicht aktiv)."""
        if not self.active or delta <= 0:
            return 0
        minutes = min(float(self.max_minutes), delta / self.rate * 60)
        return int(5 * round(minutes / 5))

    def adjust_week(self, week: dict[str, list[list[float]]]) -> dict[str, list[list[float]]]:
        """Kopie des Wochenplans mit früher beginnenden wärmeren Zeitfenstern."""
        if not self.active:
            return week
        out: dict[str, list[list[float]]] = {}
        for d in range(7):
            slots = sorted(week.get(str(d)) or [], key=_minute)
            prev_day = sorted(week.get(str((d - 1) % 7)) or [], key=_minute)
            before = prev_day[-1][2] if prev_day else None
            new: list[list[float]] = []
            for slot in slots:
                m = _minute(slot)
                temp = slot[2]
                lead = self.lead_minutes(temp - before) if before is not None else 0
                if lead:
                    # nicht vor das vorherige Zeitfenster (5 min Abstand) und nicht vor 00:00
                    floor = _minute(new[-1]) + 5 if new else 0
                    m = max(m - lead, min(m, floor))
                new.append([m // 60, m % 60, temp])
                before = temp
            out[str(d)] = new
        return out

    def as_attributes(self) -> dict[str, Any]:
        return {
            "active": self.active,
            "rate": round(self.rate, 2) if self.rate is not None else None,
            "samples": self.samples,
            "max_minutes": self.max_minutes,
            "measuring": self._session is not None,
            "last": dict(self.last) if self.last else None,
        }
