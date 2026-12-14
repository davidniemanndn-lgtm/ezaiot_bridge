"""Konstanten für EZAIoT Thermostat (Tuya Local)."""

DOMAIN = "ezaiot_bridge"

CONF_CLIMATE_ENTITY = "climate_entity"
CONF_NAME = "name"
CONF_DP30_ENTITY = "dp30_entity"
CONF_DP106_ENTITY = "dp106_entity"

# Display: Dimmzeit (Display aus). "Immer aus" = 0:00–0:00, sonst Standard 20:00–8:00
DISPLAY_ALWAYS_OFF_TIME = (0, 0)
DISPLAY_DEFAULT_START = (20, 0)
DISPLAY_DEFAULT_END = (8, 0)

# Fenster-/Türkontakte (Optionen)
CONF_CONTACT_SENSORS = "contact_sensors"
CONF_OPEN_DELAY = "open_delay"
CONF_CLOSE_DELAY = "close_delay"
DEFAULT_OPEN_DELAY = 30
DEFAULT_CLOSE_DELAY = 10

# Boost (Optionen)
CONF_BOOST_DURATION = "boost_duration"
CONF_BOOST_TEMPERATURE = "boost_temperature"
DEFAULT_BOOST_DURATION = 30
DEFAULT_BOOST_TEMPERATURE = 24.0

# Benutzerdefinierter Wochenplan: Uhrzeiten, zu denen der Plan ans Thermostat geht
# (nicht um Mitternacht, weil das Display beim Schreiben kurz aufleuchtet)
CONF_CUSTOM_DAY_TIME = "custom_day_time"
CONF_CUSTOM_EVENING_TIME = "custom_evening_time"
DEFAULT_CUSTOM_DAY_TIME = "09:00"
DEFAULT_CUSTOM_EVENING_TIME = "18:00"

# (key, Prefix-Zeit, Prefix-Temp, Anzeigename, Icon)
SLOTS_META = [
    ("morgens", "1.1", "1.2", "Morgens", "mdi:weather-sunset-up"),
    ("vormittags", "2.1", "2.2", "Vormittags", "mdi:briefcase-outline"),
    ("mittags", "3.1", "3.2", "Mittags", "mdi:weather-sunny"),
    ("nachmittags", "4.1", "4.2", "Nachmittags", "mdi:sofa-outline"),
    ("abends", "5.1", "5.2", "Abends", "mdi:weather-sunset-down"),
    ("nachts", "6.1", "6.2", "Nachts", "mdi:weather-night"),
    ("we_tag", "7.1", "7.2", "WE: Tag", "mdi:weather-sunny"),
    ("we_nacht", "8.1", "8.2", "WE: Nacht", "mdi:bed-outline"),
]

# Allgemeiner Eintrag (Einstellungen der ganzen Integration, kein Thermostat)
CONF_KIND = "kind"
KIND_GENERAL = "general"
GENERAL_UNIQUE_ID = "general"

# Tuya Local: eigene Anpassungen nach Updates automatisch einspielen (Optionen, standardmäßig an)
CONF_TUYA_PATCH = "tuya_local_patch"
# Neuinstallationen: aus, bis ausdrücklich zugestimmt wurde
DEFAULT_TUYA_PATCH = False
# Einträge aus früheren Versionen ohne gespeicherten Wert: dort war die Funktion immer an
LEGACY_TUYA_PATCH = True

PLATFORMS = ["time", "number", "switch", "button", "select", "sensor", "binary_sensor"]

# Hinweise (Optionen; Push standardmäßig aus, Reparaturmeldungen an)
CONF_NOTIFY_SERVICE = "notify_service"
CONF_NOTIFY_WINDOW_MINUTES = "notify_window_minutes"
CONF_NOTIFY_OFFLINE_MINUTES = "notify_offline_minutes"
CONF_REPAIR_HINTS = "repair_hints"
DEFAULT_REPAIR_HINTS = True  # Hinweis bei fehlenden Entitäten (seit dem Ausfall-Standard an)
# Ausfall-Meldung nach gemeinsamem Standard (Reparaturmeldung, standardmäßig an)
CONF_OUTAGE_ISSUE = "outage_issue"
CONF_OUTAGE_MINUTES = "outage_minutes"
DEFAULT_OUTAGE_ISSUE = True
DEFAULT_OUTAGE_MINUTES = 15
DEFAULT_NOTIFY_WINDOW_MINUTES = 0
DEFAULT_NOTIFY_OFFLINE_MINUTES = 0

# Automatik (Optionen, standardmäßig aus)
CONF_AWAY_PERSONS = "away_persons"
CONF_AWAY_PROFILE = "away_profile"
CONF_AWAY_DELAY = "away_delay"
CONF_AWAY_RETURN_ZONE = "away_return_zone"
DEFAULT_AWAY_DELAY = 30
CONF_HOLIDAY_SENSOR = "holiday_sensor"
CONF_HOLIDAY_PLAN_DAY = "holiday_plan_day"
DEFAULT_HOLIDAY_PLAN_DAY = "6"
CONF_CALENDAR_ENTITY = "calendar_entity"
# Feiertags-/Ferienkalender (z. B. aus der Integration „Holiday“): ganztägige Termine = freier Tag
CONF_HOLIDAY_CALENDARS = "holiday_calendars"
# Kalender, deren Termine immer ein festes Profil wählen (z. B. Schulferien -> „Ferien“)
CONF_CALENDAR_FIXED = "calendar_fixed_entities"
CONF_CALENDAR_FIXED_PROFILE = "calendar_fixed_profile"
# Ältere Kalender-Felder (Urlaub, Ferien, Feiertage mit Profil), gehen in den Kalender-Regeln auf.
# Im allgemeinen Eintrag festgelegt und an alle Thermostate verteilt (jedes hat eine Kopie).
CONF_CAL_VACATION = "calendar_vacation_entities"
CONF_CAL_VACATION_PROFILE = "calendar_vacation_profile"
CONF_CAL_SCHOOL = "calendar_school_entities"
CONF_CAL_SCHOOL_PROFILE = "calendar_school_profile"
CONF_HOLIDAY_PROFILE = "holiday_profile"
SECTION_CALENDARS = "calendars"
# Liste {"calendar": entity_id, "target": "profile:Name" | "weekday:0..6"}
CONF_CALENDAR_RULES = "calendar_rules"

# Heizdauer und Energie (Optionen, standardmäßig aus)
CONF_TRACK_HEATING = "track_heating"
CONF_HEATER_POWER = "heater_power"
DEFAULT_HEATER_POWER = 0

# Heizkosten (allgemeiner Eintrag „EZAIoT Bridge“, gilt für alle Thermostate)
CONF_PRICE = "energy_price"  # ct/kWh, 0 = aus (außer mit Preis-Sensor)
CONF_PRICE_ENTITY = "energy_price_entity"  # Sensor mit dem aktuellen Preis (€/kWh oder ct/kWh)
CONF_FEED_IN = "feed_in_tariff"  # ct/kWh: Wert des selbst genutzten PV-Stroms
CONF_PV_POWER = "pv_power_entity"  # aktuelle PV-Leistung (W oder kW)
CONF_HOUSE_POWER = "house_power_entity"  # aktueller Hausverbrauch (W oder kW)
SECTION_COSTS = "costs"
# Abrechnung des Stroms aus PV-Anlage/Batterie:
# grid_only = nur Netzstrom (keine PV), pv_free = PV/Batterie kostenlos (Mieter zahlt nur Netz),
# pv_price = PV/Batterie zu eigenem Preis (Mieterstrom), own_pv = eigene Anlage (entgangene Einspeisevergütung)
SECTION_TUYA = "tuya_local"
CONF_TUYA_RESTORE = "tuya_local_restore"  # Haken im Dialog, kein gespeicherter Wert
# Einstellungen in der Karte: Benutzer, die zusätzlich zu den Administratoren die Optionen
# ändern dürfen (gespeichert im allgemeinen Eintrag). Leer = nur Administratoren.
SECTION_PERMISSIONS = "permissions"
CONF_SETTINGS_USERS = "settings_users"
# Kennzeichen im Kontext des Optionen-Dialogs: False = von der Karte für einen Nicht-Admin geöffnet
CONTEXT_ADMIN = "ezaiot_admin"
CONF_COST_MODEL = "cost_model"
COST_MODELS = ("grid_only", "pv_free", "pv_price", "own_pv")
DEFAULT_COST_MODEL = "own_pv"
CONF_PV_PRICE = "pv_price"  # ct/kWh, Preis für PV-/Batteriestrom (Mieterstrom)
CONF_GRID_POWER = "grid_power_entity"  # aktueller Netzbezug (W oder kW), genauester Weg zum Eigenanteil
CONF_BATTERY_POWER = "battery_power_entity"  # aktuelle Entladeleistung der Batterie (W oder kW)
COST_KEYS = (
    CONF_PRICE,
    CONF_PRICE_ENTITY,
    CONF_COST_MODEL,
    CONF_PV_PRICE,
    CONF_FEED_IN,
    CONF_PV_POWER,
    CONF_BATTERY_POWER,
    CONF_GRID_POWER,
    CONF_HOUSE_POWER,
)

# Aufheizzeit lernen (Optionen, standardmäßig aus)
CONF_PREHEAT_LEARN = "preheat_learn"
CONF_PREHEAT_MAX_MINUTES = "preheat_max_minutes"
DEFAULT_PREHEAT_MAX_MINUTES = 120

# Standardwerte für neu angelegte Thermostate (vom Nutzer festgelegt, wie im Wohnzimmer).
# Bestehende Einträge behalten ihre bisherigen Werte; die DEFAULT_* oben bleiben deshalb gleich.
NEW_ENTRY_OPTIONS = {
    CONF_OPEN_DELAY: 10,
    CONF_TRACK_HEATING: True,
}
