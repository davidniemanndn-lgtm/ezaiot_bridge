"""Feiertage im Modus „Benutzerdefiniert“: an freien Werktagen gilt der Plan eines anderen Tags."""
from __future__ import annotations

from datetime import date, datetime, time, timedelta
import logging
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from .calendars import normalize
from .const import CONF_CALENDAR_RULES, CONF_HOLIDAY_PLAN_DAY, CONF_HOLIDAY_SENSOR

if TYPE_CHECKING:
    from .profiles import ProfileManager

_LOGGER = logging.getLogger(__name__)


class HolidayPlans:
    """Prüft, ob gestern, heute oder morgen ein freier Werktag ist.

    Quellen: Kalender-Regeln „Kalender → Wochenplan von …“ (jeder ganztägige Termin an
    dem Tag zählt, die erste passende Regel gewinnt) und der Workday-Sensor (Plan des
    eingestellten Tags, Standard: Sonntag). Gilt nur Montag bis Freitag; Wochenenden
    behalten ihren eigenen Plan.
    Ohne Sensor und Kalender passiert nichts.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, profiles: ProfileManager) -> None:
        self.hass = hass
        self.profiles = profiles
        cal = normalize(entry.options)
        self.sensor: str | None = cal[CONF_HOLIDAY_SENSOR]
        self.plan_day = int(cal[CONF_HOLIDAY_PLAN_DAY])
        # Kalender-Regeln „Kalender → Wochenplan von …“ in ihrer Reihenfolge
        self.rules: list[tuple[str, int]] = [
            (r["calendar"], int(r["target"].split(":", 1)[1]))
            for r in cal[CONF_CALENDAR_RULES]
            if r["target"].startswith("weekday:")
        ]
        self.calendars: list[str] = list(dict.fromkeys(c for c, _ in self.rules))
        # Datum -> Wochentag, dessen Plan gilt (None = normaler Arbeitstag)
        self.cache: dict[date, int | None] = {}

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
        plan = self.cache.get(day)
        if day.weekday() < 5 and plan is not None:
            return plan
        return day.weekday()

    async def async_refresh(self) -> None:
        today = dt_util.now().date()
        for offset in (-1, 0, 1):
            day = today + timedelta(days=offset)
            known, plan = await self._plan_for(day, today)
            if known:
                self.cache[day] = plan
        for day in [d for d in self.cache if d < today - timedelta(days=1)]:
            del self.cache[day]

    async def _plan_for(self, day: date, today: date) -> tuple[bool, int | None]:
        """(Aussage möglich, Wochentag des Plans oder None). Kalender-Regeln vor Workday."""
        unknown = False
        if self.calendars:
            hits = await self._calendar_hits(day)
            if hits is None:
                unknown = True
            else:
                for calendar, weekday in self.rules:
                    if calendar in hits:
                        return True, weekday
        if self.sensor:
            free = await self._workday_free(day, today)
            if free is True:
                return True, self.plan_day
            if free is None:
                unknown = True
        return (not unknown), None

    async def _calendar_hits(self, day: date) -> set[str] | None:
        """Kalender mit ganztägigem Termin an diesem Tag (None = keine Aussage)."""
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
        return {
            entity_id
            for entity_id, result in (response or {}).items()
            if any(_all_day_on(event, day) for event in (result or {}).get("events") or [])
        }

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
