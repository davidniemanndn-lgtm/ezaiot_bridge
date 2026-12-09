"""Feiertage im Modus „Benutzerdefiniert“: an freien Werktagen gilt der Plan eines anderen Tags."""
from __future__ import annotations

from datetime import date, datetime, time, timedelta
import logging
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from .const import CONF_HOLIDAY_CALENDARS, CONF_HOLIDAY_PLAN_DAY, CONF_HOLIDAY_SENSOR, DEFAULT_HOLIDAY_PLAN_DAY

if TYPE_CHECKING:
    from .profiles import ProfileManager

_LOGGER = logging.getLogger(__name__)


class HolidayPlans:
    """Prüft, ob gestern, heute oder morgen ein freier Werktag ist.

    Quellen: der Workday-Sensor und/oder Kalender (z. B. aus der Integration „Holiday“,
    Schulferien, eigener Kalender). Bei Kalendern zählt jeder ganztägige Termin an dem
    Tag als frei. Ein freier Montag bis Freitag (z. B. Feiertag) bekommt den Plan des
    eingestellten Tags (Standard: Sonntag). Wochenenden behalten ihren eigenen Plan.
    Ohne Sensor und Kalender passiert nichts.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, profiles: ProfileManager) -> None:
        self.hass = hass
        self.profiles = profiles
        self.sensor: str | None = entry.options.get(CONF_HOLIDAY_SENSOR) or None
        raw = entry.options.get(CONF_HOLIDAY_CALENDARS) or []
        self.calendars: list[str] = [raw] if isinstance(raw, str) else [c for c in raw if c]
        try:
            self.plan_day = int(entry.options.get(CONF_HOLIDAY_PLAN_DAY, DEFAULT_HOLIDAY_PLAN_DAY))
        except (TypeError, ValueError):
            self.plan_day = int(DEFAULT_HOLIDAY_PLAN_DAY)
        if not 0 <= self.plan_day <= 6:
            self.plan_day = int(DEFAULT_HOLIDAY_PLAN_DAY)
        # Datum -> freier Tag laut Workday (True) oder Arbeitstag (False)
        self.cache: dict[date, bool] = {}

    async def async_start(self) -> None:
        if not self.sensor and not self.calendars:
            return
        self.profiles.plan_day_for = self.plan_day_for
        self.profiles.before_transfer.append(self.async_refresh)
        await self.async_refresh()

    @callback
    def async_stop(self) -> None:
        if self.profiles.plan_day_for == self.plan_day_for:
            self.profiles.plan_day_for = None
        if self.async_refresh in self.profiles.before_transfer:
            self.profiles.before_transfer.remove(self.async_refresh)

    def plan_day_for(self, day: date) -> int:
        if day.weekday() < 5 and self.cache.get(day) is True:
            return self.plan_day
        return day.weekday()

    async def async_refresh(self) -> None:
        today = dt_util.now().date()
        for offset in (-1, 0, 1):
            day = today + timedelta(days=offset)
            free = await self._is_free(day, today)
            if free is not None:
                self.cache[day] = free
        for day in [d for d in self.cache if d < today - timedelta(days=1)]:
            del self.cache[day]

    async def _is_free(self, day: date, today: date) -> bool | None:
        results = []
        if self.sensor:
            results.append(await self._workday_free(day, today))
        if self.calendars:
            results.append(await self._calendar_free(day))
        if True in results:
            return True
        if False in results:
            return False
        return None

    async def _calendar_free(self, day: date) -> bool | None:
        """Ganztägiger Termin an diesem Tag in einem der Kalender -> frei."""
        if not self.hass.services.has_service("calendar", "get_events"):
            return None
        tz = dt_util.get_default_time_zone()
        start = datetime.combine(day, time.min, tzinfo=tz)
        end = start + timedelta(days=1)
        try:
            response = await self.hass.services.async_call(
                "calendar",
                "get_events",
                {"entity_id": self.calendars, "start_date_time": start.isoformat(), "end_date_time": end.isoformat()},
                blocking=True,
                return_response=True,
            )
        except Exception as err:  # noqa: BLE001 – Kalender nicht erreichbar: keine Aussage
            _LOGGER.debug("calendar.get_events für %s fehlgeschlagen: %s", day, err)
            return None
        for result in (response or {}).values():
            for event in (result or {}).get("events") or []:
                if _all_day_on(event, day):
                    return True
        return False

    async def _workday_free(self, day: date, today: date) -> bool | None:
        if self.hass.services.has_service("workday", "check_date"):
            try:
                response = await self.hass.services.async_call(
                    "workday",
                    "check_date",
                    {"entity_id": self.sensor, "check_date": day.isoformat()},
                    blocking=True,
                    return_response=True,
                )
                result = (response or {}).get(self.sensor) or {}
                if "workday" in result:
                    return not bool(result["workday"])
            except Exception as err:  # noqa: BLE001 – dann wenigstens den Zustand für heute nutzen
                _LOGGER.debug("workday.check_date für %s fehlgeschlagen: %s", day, err)
        if day == today:
            state = self.hass.states.get(self.sensor)
            if state and state.state in ("on", "off"):
                return state.state == "off"
        return None


def _all_day_on(event: dict, day: date) -> bool:
    """Ganztägiger Termin (Start ohne Uhrzeit), der diesen Tag abdeckt."""
    start, end = str(event.get("start") or ""), str(event.get("end") or "")
    if len(start) != 10:
        return False
    try:
        first = date.fromisoformat(start)
        last = date.fromisoformat(end) if len(end) == 10 else first + timedelta(days=1)
    except ValueError:
        return False
    return first <= day < max(last, first + timedelta(days=1))
