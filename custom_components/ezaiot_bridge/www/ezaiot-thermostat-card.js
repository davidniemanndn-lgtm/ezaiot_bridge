const SLOT_META = [
  { key: "morgens", timePrefix: "1_1", tempPrefix: "1_2", defaultLabel: "Morgens", icon: "mdi:weather-sunset-up" },
  { key: "vormittags", timePrefix: "2_1", tempPrefix: "2_2", defaultLabel: "Vormittags", icon: "mdi:briefcase-outline" },
  { key: "mittags", timePrefix: "3_1", tempPrefix: "3_2", defaultLabel: "Mittags", icon: "mdi:weather-sunny" },
  { key: "nachmittags", timePrefix: "4_1", tempPrefix: "4_2", defaultLabel: "Nachmittags", icon: "mdi:sofa-outline" },
  { key: "abends", timePrefix: "5_1", tempPrefix: "5_2", defaultLabel: "Abends", icon: "mdi:weather-sunset-down" },
  { key: "nachts", timePrefix: "6_1", tempPrefix: "6_2", defaultLabel: "Nachts", icon: "mdi:weather-night" },
  { key: "we_tag", timePrefix: "7_1", tempPrefix: "7_2", defaultLabel: "WE: Tag", icon: "mdi:weather-sunny" },
  { key: "we_nacht", timePrefix: "8_1", tempPrefix: "8_2", defaultLabel: "WE: Nacht", icon: "mdi:bed-outline" },
];

// ---------------------------------------------------------------- Übersetzungen
// Sprache kommt aus Home Assistant (Benutzerprofil); alles außer Deutsch -> Englisch.
const I18N = {
  de: {
    slots: {
      morgens: "Morgens", vormittags: "Vormittags", mittags: "Mittags", nachmittags: "Nachmittags",
      abends: "Abends", nachts: "Nachts", we_tag: "WE: Tag", we_nacht: "WE: Nacht",
    },
    modes: { "5_2": "Woche+Wochenende", "6_1": "Mo.-Sa.+So.", "7": "täglich", custom: "Benutzerdefiniert" },
    cm: {
      days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      days_long: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
      status: "Wochenplan · heute: {today} · Übertragung {t1} / {t2}",
      edit_day: "Tag bearbeiten",
      editing: "Zeitfenster für {day}",
      copy: "Auf andere Tage kopieren",
      copy_to: "{day} kopieren nach:",
      copy_do: "Kopieren",
      cancel: "Abbrechen",
      hint: "Jeder Tag hat eigene Zeiten und Temperaturen. Der Plan geht um {t1} und {t2} ans Thermostat, nachts nie. Was gerade gilt, wird sofort übertragen.",
      holiday: "Feiertag: Plan von {day}",
      send_now: "Jetzt senden",
      send_now_title: "Den Plan sofort ans Thermostat senden, nicht erst um {t1} oder {t2}",
      sent: "Plan ans Thermostat gesendet.",
      send_failed: "Senden fehlgeschlagen: {err}",
    },
    cd: { off_in: "Aus in {t}", on_in: "An in {t}", paused: "Heizung pausiert" },
    dial: { heating: "Heizen", idle: "Leerlauf", off: "Aus", minus: "Kälter", plus: "Wärmer", more: "Details", sched: "Zeitplan ein-/ausklappen" },
    wg: { title: "Wochenübersicht", now: "jetzt", tap: "Tag antippen zum Bearbeiten", preheat: "Vorheizen: {rate} °C/h" },
    rs: {
      chip_range: "Eingeschränkt: ±{r} °C",
      chip_profile: "Eingeschränkt: nur Profile",
      chip_view: "Nur Ansicht",
      range: "Hier darfst du nur die Temperatur ändern (±{r} °C um den Zeitplan).",
      profile: "Hier darfst du nur das Profil wechseln.",
      view: "Diese Karte ist für dich nur zur Ansicht.",
      clamped: "Begrenzt auf {t} °C (erlaubt {lo}–{hi} °C).",
      no_base: "Zeitplan-Temperatur unbekannt, die Änderung ist gesperrt.",
    },
    title_suffix: "Zeitplan",
    schedule_used: "verwendeter Zeitplan:",
    display_dimming: "Display-<br/>dimmung",
    boost_settings: "Boost",
    boost_settings_title: "Boost-Dauer und -Temperatur (gelten beim nächsten Boost)",
    auto_dim: "Auto-Dimmung",
    brightness: "Helligkeit",
    display_off: "Display immer aus",
    display_off_on: "Bleibt dunkel (0:00–0:00) · Zeiten und Helligkeit gesperrt",
    display_off_hint: "Aus nach den Zeiten unten",
    save: "Speichern",
    btn_frost: "Frostschutz",
    btn_lock: "Kindersicherung",
    btn_auto: "Zeitplan-Automatik (lange drücken: Zeitplan ein-/ausklappen)",
    btn_heat: "Handbetrieb (manuelle Temperatur)",
    btn_off: "Ausschalten",
    btn_on: "Einschalten (Automatik)",
    hub_btn: "Heizzeitplan Zentrale",
    lbl_frost: "Frost",
    lbl_lock: "Sperre",
    lbl_auto: "Auto",
    lbl_heat: "Hand",
    lbl_off: "Aus",
    pf: {
      profile: "Profil",
      list_title: "Zeitplan-Profile",
      hint: "Antippen: auswählen · Lang drücken: Zeitraum, Umbenennen, Löschen. Änderungen am Zeitplan unten werden im ausgewählten Profil gespeichert.",
      new_profile: "Neues Profil",
      new_hint: "Das neue Profil startet mit dem aktuellen Zeitplan und wird gleich ausgewählt. Danach stellst du unten seine Zeiten und Temperaturen ein.",
      name_placeholder: "Name, z. B. Urlaub",
      save: "Speichern",
      cancel: "Abbrechen",
      rename: "Umbenennen",
      delete: "Löschen",
      delete_confirm: "Wirklich löschen?",
      period: "Gilt",
      period_from: "von",
      period_to: "bis",
      period_save: "Zeitraum speichern",
      period_clear: "Zeitraum entfernen",
      period_running: "läuft",
      base_hint: "Grundprofil – gilt immer, wenn kein anderes Profil einen Zeitraum hat.",
      boost: "Boost",
      boost_hint: "Boost: {min} min mit {temp} °C",
      auto_away: "Automatisch gewählt: niemand zu Hause",
      auto_calendar: "Automatisch gewählt: Kalender-Termin",
      schedule_of: "Aktives Profil: {name}",
      error: "Fehler: {msg}",
    },
    err_entity: "Bitte 'entity' (z. B. climate.wohnzimmer_heizung) angeben.",
    warn_no_lock: "EZAIoT Card: keine Kindersicherung gefunden (Option 'lock_entity' setzen).",
    card_description: "Komplette Steuerung für EZAIoT R9Lite/V8W (Thermostat, Wochenzeitplan & Displaydimmung)",
    editor: {
      labels: {
        entity: "Thermostat",
        name: "Name (optional)",
        floor_sensor: "Bodentemperatur-Sensor",
        window_sensors: "Fensterkontakte",
        door_sensors: "Türkontakte",
        schedule_select: "Zeitplan-Modus (Auswahl)",
        frost_switch: "Frostschutz-Schalter",
        lock_entity: "Kindersicherung",
        schedule_collapsed: "Zeitplan beim Öffnen immer eingeklappt",
        floor_position: "Bodentemperatur anzeigen",
        show_profiles: "Profil-Reihe anzeigen",
        show_hub_button: "Taste „Heizzeitplan Zentrale“",
        icon_color: "Farbe der Symbole",
        text_color: "Farbe der Texte",
        show_countdown: "Countdown der Fensterabschaltung",
        show_week_graph: "Wochenübersicht als Grafik",
        card_style: "Design",
        button_labels: "Beschriftung unter den Modus-Buttons",
      },
      helpers: {
        entity: "Die climate-Entität deines EZAIoT-Thermostats.",
        name: "Leer lassen, um den Namen des Thermostats zu verwenden.",
        window_sensors:
          "Nur Anzeige: runde Fenster-Symbole im Rahmen unter dem Thermostat (offen/zu). Welche Kontakte die Heizung abschalten, stellst du unter Einstellungen → Geräte & Dienste → EZAIoT Thermostat (Tuya Local) → Konfigurieren ein.",
        door_sensors: "Nur Anzeige: runde Tür-Symbole im Rahmen unter dem Thermostat, vor den Fenstern.",
        schedule_select: "Leer lassen für automatische Erkennung.",
        floor_sensor: "Leer lassen für automatische Erkennung.",
        frost_switch: "Leer lassen für automatische Erkennung.",
        lock_entity: "Leer lassen für automatische Erkennung.",
        floor_position: "„Im Thermostat“ zeigt sie unter der Raumtemperatur, „Als Schildchen“ in der Reihe darunter.",
        show_profiles: "Profil- und Boost-Button unter den Modus-Buttons (Zeitplan-Profile mit Zeiträumen).",
        icon_color: "Leer = Standard (blau). Gilt für alle Symbole ohne Statusfarbe; orange (heizt), grün (Leerlauf) usw. bleiben.",
        text_color: "Leer = Standard (weiß, im hellen Design dunkel).",
        show_hub_button: "Zeigt im ausgeklappten Zeitplan eine Taste, die die Heizzeitplan Zentrale als Popup öffnet (die ganze Zentrale, alle Räume ausgewählt). Nicht bei eingeschränkten Benutzern.",
        schedule_collapsed:
          "An: Beim Betreten des Dashboards ist der Zeitplan immer eingeklappt. Aus: Der zuletzt gewählte Zustand bleibt erhalten. Ein-/Ausklappen jederzeit über den Pfeil oben rechts oder per langem Druck auf den Auto-Button.",
        show_countdown:
          "Zeigt im Thermostat-Kreis statt „Leerlauf“/„Heizen“ „Aus in 25 s“ / „An in 8 s“, solange die Fensterabschaltung der Bridge wartet, und „Heizung pausiert“, solange sie aus ist.",
        show_week_graph:
          "Farbige Zeitleiste Mo–So mit den Temperaturen und einer Jetzt-Markierung. „Immer anzeigen“: über dem Zeitplan, auch wenn er eingeklappt ist. „Mit dem Zeitplan“: im Zeitplan-Bereich, klappt mit ihm ein und aus.",
        card_style: "„Klassisch“ ist das bisherige Aussehen. „Glas“ zeigt die Karte im Glas-Look mit eingedrückten Tasten und eigenem Regler (Ring grün im Leerlauf, orange beim Heizen), hell, dunkel oder automatisch passend zum Hell-/Dunkel-Modus von Home Assistant.",
        button_labels: "Zeigt Frost, Sperre, Auto, Hand und Aus unter den Symbolen. Ohne Einstellung: an im Glas-Design, aus im klassischen.",
      },
      more_entities: "Weitere Entitäten (werden sonst automatisch erkannt)",
      floor_dial: "Im Thermostat (unter der Raumtemperatur)",
      wg_off: "Aus",
      wg_always: "Immer anzeigen",
      wg_schedule: "Mit dem Zeitplan ein- und ausklappen",
      style_classic: "Klassisch",
      style_prism: "Glas (dunkel)",
      style_prism_light: "Glas (hell)",
      style_prism_auto: "Glas, automatisch (folgt Home Assistant)",
      restrict_opt_range: "Temperatur ändern, aber begrenzt",
      restrict_opt_profile: "Nur das Profil wechseln",
      restrict_opt_view: "Nur ansehen",
      contact_names: "Anzeigenamen der Tür- und Fensterkontakte",
      contact_names_helper: "Leer lassen für den automatischen Namen.",
      floor_chip: "Als Schildchen",
    },
  },
  en: {
    slots: {
      morgens: "Morning", vormittags: "Late morning", mittags: "Midday", nachmittags: "Afternoon",
      abends: "Evening", nachts: "Night", we_tag: "Weekend: Day", we_nacht: "Weekend: Night",
    },
    modes: { "5_2": "Weekdays + weekend", "6_1": "Mon–Sat + Sun", "7": "Daily", custom: "Custom" },
    cm: {
      days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
      days_long: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      status: "Week plan · today: {today} · sent {t1} / {t2}",
      edit_day: "Edit day",
      editing: "Slots for {day}",
      copy: "Copy to other days",
      copy_to: "Copy {day} to:",
      copy_do: "Copy",
      cancel: "Cancel",
      hint: "Every day has its own times and temperatures. The plan is sent to the thermostat at {t1} and {t2}, never at night. Changes that apply right now are sent immediately.",
      holiday: "Holiday: plan of {day}",
      send_now: "Send now",
      send_now_title: "Send the plan to the thermostat right away instead of at {t1} or {t2}",
      sent: "Plan sent to the thermostat.",
      send_failed: "Sending failed: {err}",
    },
    cd: { off_in: "Off in {t}", on_in: "On in {t}", paused: "Heating paused" },
    dial: { heating: "Heating", idle: "Idle", off: "Off", minus: "Cooler", plus: "Warmer", more: "Details", sched: "Show / hide schedule" },
    wg: { title: "Week overview", now: "now", tap: "Tap a day to edit it", preheat: "Pre-heating: {rate} °C/h" },
    rs: {
      chip_range: "Restricted: ±{r} °C",
      chip_profile: "Restricted: profiles only",
      chip_view: "View only",
      range: "You may only change the temperature here (±{r} °C around the schedule).",
      profile: "You may only switch the profile here.",
      view: "This card is view-only for you.",
      clamped: "Limited to {t} °C (allowed {lo}–{hi} °C).",
      no_base: "Schedule temperature unknown, the change is blocked.",
    },
    title_suffix: "Schedule",
    schedule_used: "Schedule mode:",
    display_dimming: "Display<br/>dimming",
    boost_settings: "Boost",
    boost_settings_title: "Boost duration and temperature (used for the next boost)",
    auto_dim: "Auto dimming",
    brightness: "Brightness",
    display_off: "Display always off",
    display_off_on: "Stays dark (0:00–0:00) · times and brightness locked",
    display_off_hint: "Off by the times below",
    save: "Save",
    btn_frost: "Frost protection",
    btn_lock: "Child lock",
    btn_auto: "Schedule mode (long press: collapse/expand schedule)",
    btn_heat: "Manual mode (fixed temperature)",
    btn_off: "Turn off",
    btn_on: "Turn on (auto)",
    hub_btn: "Heating plan hub",
    lbl_frost: "Frost",
    lbl_lock: "Lock",
    lbl_auto: "Auto",
    lbl_heat: "Manual",
    lbl_off: "Off",
    pf: {
      profile: "Profile",
      list_title: "Schedule profiles",
      hint: "Tap: select · Long press: period, rename, delete. Changes to the schedule below are saved to the selected profile.",
      new_profile: "New profile",
      new_hint: "The new profile starts with the current schedule and is selected right away. Then set its times and temperatures below.",
      name_placeholder: "Name, e.g. Vacation",
      save: "Save",
      cancel: "Cancel",
      rename: "Rename",
      delete: "Delete",
      delete_confirm: "Really delete?",
      period: "Valid",
      period_from: "from",
      period_to: "until",
      period_save: "Save period",
      period_clear: "Remove period",
      period_running: "running",
      base_hint: "Base profile – applies whenever no other profile has a period.",
      boost: "Boost",
      boost_hint: "Boost: {min} min at {temp} °C",
      auto_away: "Selected automatically: nobody home",
      auto_calendar: "Selected automatically: calendar event",
      schedule_of: "Active profile: {name}",
      error: "Error: {msg}",
    },
    err_entity: "Please set 'entity' (e.g. climate.living_room_heating).",
    warn_no_lock: "EZAIoT Card: no child lock found (set the 'lock_entity' option).",
    card_description: "Full control for EZAIoT R9Lite/V8W (thermostat, weekly schedule & display dimming)",
    editor: {
      labels: {
        entity: "Thermostat",
        name: "Name (optional)",
        floor_sensor: "Floor temperature sensor",
        window_sensors: "Window contacts",
        door_sensors: "Door contacts",
        schedule_select: "Schedule mode (select)",
        frost_switch: "Frost protection switch",
        lock_entity: "Child lock",
        schedule_collapsed: "Always collapse schedule when opening",
        floor_position: "Show floor temperature",
        show_profiles: "Show profile row",
        show_hub_button: "\"Heating plan hub\" button",
        icon_color: "Icon colour",
        text_color: "Text colour",
        show_countdown: "Window shut-off countdown",
        show_week_graph: "Week overview graph",
        card_style: "Design",
        button_labels: "Labels under the mode buttons",
      },
      helpers: {
        entity: "The climate entity of your EZAIoT thermostat.",
        name: "Leave empty to use the thermostat's name.",
        window_sensors:
          "Display only: round window icons in the frame below the dial (open/closed). Which contacts turn the heating off is set under Settings → Devices & services → EZAIoT Thermostat (Tuya Local) → Configure.",
        door_sensors: "Display only: round door icons in the frame below the dial, before the windows.",
        schedule_select: "Leave empty for automatic detection.",
        floor_sensor: "Leave empty for automatic detection.",
        frost_switch: "Leave empty for automatic detection.",
        lock_entity: "Leave empty for automatic detection.",
        floor_position: "\"In the dial\" shows it below the room temperature, \"As chip\" in the row below.",
        show_profiles: "Profile and boost buttons below the mode buttons (schedule profiles with periods).",
        icon_color: "Empty = default (blue). Applies to all icons without a status colour; orange (heating), green (idle) etc. stay.",
        text_color: "Empty = default (white, dark in the light design).",
        show_hub_button: "Shows a button in the expanded schedule that opens the heating plan hub as a popup (the whole hub, all rooms selected). Not for restricted users.",
        schedule_collapsed:
          "On: the schedule is always collapsed when you open the dashboard. Off: the last state is kept. Collapse/expand at any time with the arrow at the top right or a long press on the auto button.",
        show_countdown:
          "Shows \"Off in 25 s\" / \"On in 8 s\" in the dial instead of \"Idle\" / \"Heating\" while the bridge's window shut-off is waiting, and \"Heating paused\" while the heating is off.",
        show_week_graph:
          "Coloured Mon–Sun timeline with the temperatures and a now marker. \"Always show\": above the schedule, even when it is collapsed. \"With the schedule\": inside the schedule section, collapses with it.",
        card_style: "\"Classic\" is the previous look. \"Glass\" shows the card in a glass look with pressed buttons and its own dial (ring green while idle, orange while heating), light, dark or automatically following the Home Assistant light/dark mode.",
        button_labels: "Shows Frost, Lock, Auto, Manual and Off under the icons. If not set: on in the glass design, off in the classic one.",
      },
      more_entities: "More entities (detected automatically otherwise)",
      floor_dial: "In the dial (below the room temperature)",
      wg_off: "Off",
      wg_always: "Always show",
      wg_schedule: "Collapse with the schedule",
      style_classic: "Classic",
      style_prism: "Glass (dark)",
      style_prism_light: "Glass (light)",
      style_prism_auto: "Glass, automatic (follows Home Assistant)",
      restrict_opt_range: "Change the temperature, within limits",
      restrict_opt_profile: "Only switch the profile",
      restrict_opt_view: "View only",
      contact_names: "Display names of door and window contacts",
      contact_names_helper: "Leave empty for the automatic name.",
      floor_chip: "As chip",
    },
  },
};

let currentLang = null;

const detectLang = (hass) => {
  const raw =
    hass?.locale?.language ||
    hass?.language ||
    currentLang ||
    (typeof document !== "undefined" && document.documentElement?.lang) ||
    (typeof navigator !== "undefined" && navigator.language) ||
    "en";
  return String(raw).toLowerCase().startsWith("de") ? "de" : "en";
};

const t = (hass) => I18N[detectLang(hass)];

// Genaue Sprachvariante für Datums-/Zahlenformate (z. B. "en-GB" statt nur "en")
const fmtLocale = (hass) => hass?.locale?.language || hass?.language || detectLang(hass);

// "Aus in {t}" + ISO-Zeitpunkt -> "Aus in 25 s" / "Aus in 4:30"
const fmtCountdown = (tpl, iso) => {
  const left = Math.max(0, Math.round((new Date(iso) - Date.now()) / 1000));
  const txt = left >= 60 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : `${left} s`;
  return String(tpl).replace("{t}", txt);
};

const fmt = (str, vars) => String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
const fmtNum = (n, hass) => Number(n).toLocaleString(detectLang(hass), { maximumFractionDigits: 1 });
// Markiert die geprüfte hass-Kopie für eingeschränkte Benutzer (zeigt auf das Original)
const GUARD_RAW = Symbol("ezaiotGuardRaw");

// Farben der Wochenübersicht: kühl pastellblau, ab 18 °C hellgelb über Orange bis Rot.
// Zwischen Blau und Gelb wird nicht gemischt (das ergäbe grau-grünliche Töne).
const WG_STOPS = [
  [15, [96, 165, 250]],
  [17.5, [191, 219, 254]],
  [18, [254, 240, 138], true],
  [20, [252, 211, 77]],
  [21, [251, 146, 60]],
  [22.5, [239, 68, 68]],
  [25, [153, 27, 27]],
];
// show_week_graph: false/fehlt = aus, true oder "always" = immer, "schedule" = mit dem Zeitplan
// Design der Karte: "classic" (bisher), "prism" (Glas-Look dunkel), "prism_light" (hell),
// "prism_auto" (hell oder dunkel wie Home Assistant)
function cardStyle(v) {
  return v === "prism" || v === "prism_light" || v === "prism_auto" ? v : "classic";
}

// Helles Prism? Bei "prism_auto" nach dem Dunkelmodus von Home Assistant
function prismLight(style, hass) {
  if (style === "prism_light") return true;
  if (style === "prism_auto") return hass?.themes?.darkMode === false;
  return false;
}

// Radius des Prism-Drehreglers (SVG-Einheiten, viewBox 300)
const PZ_R = 120;

// Prism: schlanke Linien-Symbole für Fenster und Türen (offen = Flügel schwenkt heraus)
const PZ_CONTACT_SVG = {
  window: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M12 3.5v17M3.5 12h17"/>',
  window_open: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.5" opacity=".45"/><path d="M3.5 3.5 12 1.8v20.4l-8.5-1.7z" fill="currentColor" fill-opacity=".18"/><path d="M7.75 2.65v18.7M3.5 12H12"/>',
  door: '<path d="M6.5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h8A1.5 1.5 0 0 1 17.5 5v15.5M4 20.5h16"/><circle cx="14.6" cy="12.5" r=".6" fill="currentColor"/>',
  door_open: '<path d="M6.5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h8A1.5 1.5 0 0 1 17.5 5v15.5M4 20.5h16" opacity=".45"/><path d="M6.5 3.5 13.5 1.8v20.4l-7-1.7z" fill="currentColor" fill-opacity=".18"/><circle cx="11.6" cy="12.3" r=".6" fill="currentColor"/>',
};
const pzContactIcon = (kind, open) =>
  `<span class="pz-ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${PZ_CONTACT_SVG[kind + (open ? "_open" : "")]}</svg></span>`;
// Grundlook „Prism“ (Farben, Flächen, Hintergrund) für Thermostat-Karte und Heizzeitplan Zentrale
const PZ_CARD_CSS = `
  ha-card.prism {
    --pz-accent: #fb923c;
    --pz-accent-2: #f97316;
    --pz-blue: #38bdf8;
    --pz-blue-2: #0ea5e9;
    --pz-blue-ink: var(--pz-blue);
    --pz-green: #4ade80;
    --pz-red: #f87171;
    --pz-text: #f4f4f5;
    --pz-muted: #a1a1aa;
    --pz-surface: linear-gradient(145deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.015));
    --pz-raised: 5px 5px 12px rgba(0, 0, 0, 0.45), -3px -3px 9px rgba(255, 255, 255, 0.045);
    --pz-inset-bg: rgba(0, 0, 0, 0.22);
    --pz-inset: inset 3px 3px 8px rgba(0, 0, 0, 0.5), inset -2px -2px 6px rgba(255, 255, 255, 0.045);
    --pz-ring: rgba(255, 255, 255, 0.09);
    --primary-text-color: var(--pz-text);
    --secondary-text-color: var(--pz-muted);
    --state-climate-heat-color: var(--pz-accent);
    --state-climate-auto-color: var(--pz-accent);
    --state-climate-heat_cool-color: var(--pz-accent);
    --state-climate-off-color: #71717a;
    color: var(--pz-text);
    border-radius: 28px;
    /* dunkel: graue Kartenfarbe des Dashboard-Themes, oben etwas heller, unten dunkler */
    --pz-base: var(--ha-card-background, var(--card-background-color, #1c1c1e));
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.015) 45%, rgba(0, 0, 0, 0.12)),
      var(--pz-base);
    border: 1px solid var(--pz-ring);
    box-shadow: 0 24px 50px -22px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.07);
    backdrop-filter: blur(22px) saturate(140%);
    -webkit-backdrop-filter: blur(22px) saturate(140%);
  }
  ha-card.prism.light {
    --pz-text: #1e293b;
    --pz-muted: #64748b;
    --pz-surface: linear-gradient(145deg, #f6f8fb, #e9eef5);
    --pz-raised: 5px 5px 11px #c3ccd9, -5px -5px 11px #ffffff;
    --pz-inset-bg: #e6ebf2;
    --pz-inset: inset 3px 3px 7px #c8d0dc, inset -3px -3px 7px #ffffff;
    --pz-ring: rgba(255, 255, 255, 0.9);
    --state-climate-off-color: #94a3b8;
    --pz-blue-ink: #0284c7;
    background:
      radial-gradient(120% 60% at 15% 0%, rgba(251, 146, 60, 0.14), transparent 60%),
      radial-gradient(120% 70% at 100% 100%, rgba(56, 189, 248, 0.1), transparent 60%),
      linear-gradient(160deg, rgba(248, 250, 252, 0.94), rgba(226, 232, 240, 0.94));
    box-shadow: 0 24px 50px -26px rgba(15, 23, 42, 0.35), inset 0 1px 0 #fff;
  }
`;

// Eigene Farben für Symbole und Texte (Editor: HA-Farbauswahl, YAML auch "#rrggbb", [r, g, b] oder CSS-Farbe)
const EZ_HA_COLORS = [
  "red", "pink", "purple", "deep-purple", "indigo", "blue", "light-blue", "cyan", "teal", "green", "light-green", "lime",
  "yellow", "amber", "orange", "deep-orange", "brown", "light-grey", "grey", "dark-grey", "blue-grey", "black", "white", "disabled",
];
function ezColor(value) {
  if (value === "none" || value === "default" || value === "state") return "";
  if (value === "primary" || value === "accent") return `var(--${value}-color)`;
  if (EZ_HA_COLORS.includes(value)) return `var(--${value}-color)`;
  if (Array.isArray(value) && value.length === 3 && value.every((n) => Number.isFinite(Number(n)))) {
    return `rgb(${value.map((n) => Math.max(0, Math.min(255, Math.round(Number(n))))).join(", ")})`;
  }
  if (typeof value === "string" && /^[#a-zA-Z0-9(),.%\s-]{1,40}$/.test(value.trim())) return value.trim();
  return "";
}
function ezColorStyle(cfg) {
  const icon = ezColor(cfg?.icon_color);
  const text = ezColor(cfg?.text_color);
  return [
    icon ? `--ez-icon: ${icon}; --pz-blue-ink: ${icon};` : "",
    text ? `--ez-text: ${text}; --pz-text: ${text}; --primary-text-color: ${text};` : "",
  ].join(" ");
}
function ezColorClass(cfg) {
  return ezColor(cfg?.icon_color) ? " ez-ic" : "";
}

// Beschriftung unter den Modus-Buttons: ohne Einstellung an im Prism-Design
function showButtonLabels(cfg) {
  if (typeof cfg?.button_labels === "boolean") return cfg.button_labels;
  return cardStyle(cfg?.card_style) !== "classic";
}

// Benutzerrechte nach dem gemeinsamen Standard aller Karten von David:
// "Wer sieht es" (*_visible_users + *_visible_mode only/except) und
// "Wer darf bedienen" (restricted_users + restricted_mode). Alte Schlüssel
// werden beim Laden übernommen; der Editor speichert nur noch die neuen.
const normalizeUserKeys = (config) => {
  if (!config || typeof config !== "object") return config;
  const c = { ...config };
  const move = (from, to) => {
    if (c[from] === undefined) return;
    if (c[to] === undefined) c[to] = c[from];
    delete c[from];
  };
  move("restrict_users", "restricted_users");
  move("restrict_mode", "restricted_mode");
  move("restrict_range", "restricted_range");
  move("profile_users", "profile_visible_users");
  if (c.profile_users_mode !== undefined) {
    if (c.profile_visible_mode === undefined) c.profile_visible_mode = c.profile_users_mode === "exclude" ? "except" : "only";
    delete c.profile_users_mode;
  }
  return c;
};

// „Wer sieht es“ nach dem gemeinsamen Standard: keine Auswahl = alle,
// mode "only" = nur ausgewählte Benutzer, "except" = alle außer ausgewählten
function ezVisibleFor(users, mode, hass) {
  const list = Array.isArray(users) ? users : [];
  if (!list.length) return true;
  const listed = list.includes(hass?.user?.id);
  return mode === "except" ? !listed : listed;
}

/** Taste „Zeitplan speichern“ der Bridge zum selben Gerät wie die Profil-Auswahl (oder null).
 *  Drücken sendet den Wochenplan sofort, im Modus „Benutzerdefiniert“ wie die geplante Übertragung. */
const ezSaveScheduleButton = (hass, selectId) => {
  const entities = hass?.entities || {};
  const device = entities[selectId]?.device_id;
  if (!device) return null;
  const hit = Object.entries(entities).find(
    ([id, e]) => id.startsWith("button.") && e?.platform === "ezaiot_bridge" && e.device_id === device && e.translation_key === "save_schedule"
  );
  return hit ? hit[0] : null;
};

// ---------------------------------------------------------------- Benutzerrechte im Editor
// Gleiche Bedienung wie in den anderen Karten von David (gemeinsamer Standard):
// Zusammenfassung, Haken-Liste der HA-Benutzer mit Bild/Initialen, Art der Auswahl
// erst sichtbar, wenn jemand angehakt ist.

/** Läuft die Karte in der Vorschau des Karteneditors? (über Shadow-DOM-Grenzen hinweg) */
const ezIsPreview = (el) => {
  if (el.preview === true || el.hasAttribute?.("preview")) return true;
  let n = el;
  for (let i = 0; n && i < 40; i++) {
    if (["HUI-CARD-PREVIEW", "HUI-DIALOG-EDIT-CARD", "HUI-CARD-PICKER"].includes(n.tagName)) return true;
    n = n.parentNode || n.host;
  }
  return false;
};

/** Hinweis „Für dich ausgeblendet“ oben in der Karte (nur in der Editor-Vorschau) */
const ezHiddenNote = (haCard, show, hass) => {
  let note = haCard.querySelector(":scope > .ez-hidden-note");
  if (!show) {
    note?.remove();
    return;
  }
  if (!note) {
    note = document.createElement("div");
    note.className = "ez-hidden-note";
    note.style.cssText =
      "display:flex;align-items:center;gap:8px;margin:10px 12px 0;padding:6px 10px;border-radius:8px;" +
      "background:rgba(255,152,0,0.15);color:var(--primary-text-color);font-size:13px;position:relative;z-index:1";
    note.innerHTML = `<ha-icon icon="mdi:eye-off-outline" style="--mdc-icon-size:18px;color:var(--warning-color,#ff9800)"></ha-icon><span></span>`;
    haCard.prepend(note);
  }
  note.querySelector("span").textContent = EZ_PERM[detectLang(hass)].hidden;
};

// Dienstkonten, die keine echten Menschen sind (Claude, mqtt, Supervisor usw.)
const EZ_SERVICE_NAMES = /^(claude|mqtt|mqtt[-_ ]?user|node[-_ ]?red|esphome|zigbee2mqtt|music assistant|supervisor|home assistant.*)$/i;
let ezUsersPromise = null;
/** HA-Benutzer laden (nur Admins dürfen das); Ergebnis: [{ id, name, pic }] */
const ezLoadUsers = (hass) => {
  if (!ezUsersPromise) {
    ezUsersPromise = Promise.resolve(hass.callWS({ type: "config/auth/list" }))
      .then((list) => {
        const pics = {};
        Object.entries(hass.states || {}).forEach(([id, s]) => {
          if (id.startsWith("person.") && s?.attributes?.user_id) pics[s.attributes.user_id] = s.attributes.entity_picture || null;
        });
        return (Array.isArray(list) ? list : [])
          .filter((u) => !u.system_generated && u.is_active !== false && !EZ_SERVICE_NAMES.test(u.name || u.username || ""))
          .map((u) => ({ id: u.id, name: u.name || u.username || u.id, pic: pics[u.id] || null,
            admin: (u.group_ids || []).includes("system-admin") || u.is_owner === true }))
          .sort((a, b) => a.name.localeCompare(b.name));
      })
      .catch(() => {
        // keine Admin-Rechte: beim nächsten Öffnen erneut versuchen
        ezUsersPromise = null;
        return [];
      });
  }
  return ezUsersPromise;
};

const EZ_PERM = {
  de: {
    title: "Benutzerrechte",
    see: "Wer sieht es",
    see_profile: "Wer sieht die Profil-Reihe",
    see_schedule: "Wer sieht den Zeitplan (Ausklappen)",
    control: "Wer darf bedienen",
    all: "Alle",
    only: "Nur ausgewählte Benutzer",
    except: "Alle außer ausgewählten Benutzern",
    sum: (n, total) => `Sichtbar für ${n} von ${total} Benutzern`,
    everyone_ctl: "Alle, die es sehen",
    ro: (n) => `${n} Benutzer eingeschränkt`,
    ro_label: "Eingeschränkte Benutzer:",
    may: "Diese Benutzer dürfen:",
    range: "Erlaubte Abweichung",
    range_hint: "So weit darf die Temperatur von der Zeitplan-Temperatur abweichen, z. B. 2 = 19–23 °C bei 21 °C im Plan.",
    hint: "Keine Auswahl = alle Benutzer.",
    hint_card: "Keine Auswahl = alle Benutzer. Wer die Karte nicht sehen darf, für den ist sie ausgeblendet.",
    hint_profile: "Keine Auswahl = alle Benutzer. Gilt nur für die Profil- und Boost-Buttons.",
    hint_schedule: "Keine Auswahl = alle Benutzer. Wer den Zeitplan nicht sehen darf, bekommt keinen Pfeil zum Ausklappen.",
    hint_ctl: "Keine Auswahl = alle, die es sehen, dürfen bedienen. Gilt nur in dieser Karte, nicht in anderen Dashboards oder in den Entitäten selbst.",
    may_hint: "Zeitplan, Modus-Buttons und Detail-Dialoge sind für diese Benutzer immer gesperrt.",
    loading: "Benutzer werden geladen …",
    no_users: "Die Benutzerliste können nur Administratoren sehen.",
    hidden: "Für dich ausgeblendet",
    dec: "Weniger",
    inc: "Mehr",
  },
  en: {
    title: "User permissions",
    see: "Who can see it",
    see_profile: "Who sees the profile row",
    see_schedule: "Who sees the schedule (expand)",
    control: "Who can operate it",
    all: "Everyone",
    only: "Only selected users",
    except: "Everyone except selected users",
    sum: (n, total) => `Visible to ${n} of ${total} users`,
    everyone_ctl: "Everyone who can see it",
    ro: (n) => `${n} ${n === 1 ? "user" : "users"} restricted`,
    ro_label: "Restricted users:",
    may: "These users may:",
    range: "Allowed deviation",
    range_hint: "How far the temperature may differ from the schedule temperature, e.g. 2 = 19–23 °C with 21 °C in the plan.",
    hint: "No selection = all users.",
    hint_card: "No selection = all users. The card is hidden for users who may not see it.",
    hint_profile: "No selection = all users. Applies to the profile and boost buttons only.",
    hint_schedule: "No selection = all users. Users who may not see the schedule get no arrow to expand it.",
    hint_ctl: "No selection = everyone who can see it may operate it. Applies to this card only, not to other dashboards or the entities themselves.",
    may_hint: "Schedule, mode buttons and detail dialogs are always locked for these users.",
    loading: "Loading users …",
    no_users: "Only administrators can see the user list.",
    hidden: "Hidden for you",
    dec: "Less",
    inc: "More",
  },
};
const ezPermT = (hass) => EZ_PERM[detectLang(hass)];

const EZ_PERM_CSS = `
  .ezp { display: flex; flex-direction: column; }
  .ezp .ph { font-weight: 500; font-size: 14px; margin: 16px 0 6px; }
  .ezp .ph:first-child { margin-top: 4px; }
  .ezp .sum { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 10px; margin-bottom: 6px; font-size: 14px; }
  .ezp .sum.ok { background: rgba(76, 175, 80, 0.12); }
  .ezp .sum.lim { background: rgba(255, 152, 0, 0.13); }
  .ezp .sum ha-icon { --mdc-icon-size: 20px; }
  .ezp .sum.ok ha-icon { color: var(--success-color, #4caf50); }
  .ezp .sum.lim ha-icon { color: var(--warning-color, #ff9800); }
  .ezp .modes { display: flex; flex-direction: column; gap: 4px; margin: 4px 0 6px; font-size: 14px; }
  .ezp .modes label, .ezp .u { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .ezp .u { padding: 4px 0; font-size: 14px; }
  .ezp input { width: 18px; height: 18px; accent-color: var(--primary-color); cursor: pointer; margin: 0; }
  .ezp .av { width: 26px; height: 26px; border-radius: 50%; object-fit: cover; display: inline-flex; align-items: center; justify-content: center;
    background: var(--secondary-background-color, #333); color: var(--secondary-text-color); font-size: 11px; font-weight: 600; flex: 0 0 auto; }
  .ezp .hint { color: var(--secondary-text-color); font-size: 12px; margin-top: 2px; }
  .ezp .rolab { font-size: 13px; color: var(--secondary-text-color); margin: 8px 0 2px; }
  .ezp .rng { display: flex; align-items: center; gap: 10px; margin: 8px 0 2px; font-size: 14px; }
  .ezp .rng .lab { flex: 1 1 auto; }
  .ezp .rng button { width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--divider-color); background: transparent;
    color: var(--primary-text-color); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; padding: 0; }
  .ezp .rng button:disabled { opacity: 0.35; cursor: default; }
  .ezp .rng button ha-icon { --mdc-icon-size: 18px; }
  .ezp .rng .val { min-width: 56px; text-align: center; font-weight: 500; }
  .ezp-sec { margin-top: 24px; }
  details.ezp-sec { border: 1px solid var(--divider-color); border-radius: 12px; }
  details.ezp-sec > summary { cursor: pointer; padding: 12px 16px; font-weight: 500; list-style: none; display: flex; align-items: center; gap: 12px; }
  details.ezp-sec > summary::-webkit-details-marker { display: none; }
  .ezp-head { display: flex; align-items: center; gap: 16px; }
  .ezp-head ha-icon { color: var(--secondary-text-color); }
  .ezp-body { padding: 0 16px 16px; }
  ha-expansion-panel .ezp-body { padding: 0 0 8px; }
`;

const ezRestrictMode = (m) => (["range", "profile", "view"].includes(m) ? m : "range");

/** Aufklappbarer Bereich „Benutzerrechte“ für einen Karten-Editor.
 *  blocks: [{ kind: "see", prefix: "" | "profile_" | "schedule_", title, hint }, { kind: "control", modes?, mayHint? },
 *           { kind: "settings" }]  settings = „Wer darf Einstellungen ändern“ (in der Integration gespeichert, nur Admins)
 *  modes: erlaubte Stufen (erste = Standard), Standard: range, profile, view
 *  onChange(patch): undefined in patch = Schlüssel entfernen. */
class EzPermPanel {
  constructor(onChange) {
    this._onChange = onChange;
    this.el = document.createElement("div");
    this.el.className = "ezp-sec";
    const style = document.createElement("style");
    style.textContent = EZ_PERM_CSS;
    this.el.appendChild(style);
    this._body = document.createElement("div");
    this._body.className = "ezp-body";
    this._users = null;
  }

  // Rahmen erst bauen, wenn hass da ist (Sprache); HA-Aufklapper, sonst <details>
  _frame(t) {
    if (this._head) {
      this._head.querySelector("span").textContent = t.title;
      return;
    }
    this._head = document.createElement("div");
    this._head.className = "ezp-head";
    this._head.innerHTML = `<ha-icon icon="mdi:account-lock-outline"></ha-icon><span></span>`;
    this._head.querySelector("span").textContent = t.title;
    let box;
    if (customElements.get("ha-expansion-panel")) {
      box = document.createElement("ha-expansion-panel");
      box.outlined = true;
      box.setAttribute("outlined", "");
      this._head.slot = "header";
      box.append(this._head, this._body);
    } else {
      box = document.createElement("details");
      box.className = "ezp-sec";
      const sum = document.createElement("summary");
      sum.appendChild(this._head);
      box.append(sum, this._body);
      this.el.className = "";
    }
    this.el.appendChild(box);
  }

  update(hass, cfg, blocks) {
    this._hass = hass;
    this._cfg = cfg || {};
    this._blocks = blocks;
    const t = ezPermT(hass);
    this._frame(t);
    if (this._users === null && !this._loading && hass?.callWS) {
      this._loading = true;
      ezLoadUsers(hass).then((users) => {
        this._users = users;
        this._loading = false;
        this._sig = null;
        this._draw();
      });
    }
    if (this._access === undefined && blocks.some((b) => b.kind === "settings") && hass?.callWS) {
      this._access = null;
      ezSettingsAccess(hass, true).then((a) => {
        this._access = a;
        this._sig = null;
        this._draw();
      });
    }
    this._draw();
  }

  // „Wer darf Einstellungen ändern“ speichern (Integration, nicht Karte)
  async _saveSettingsUsers(users) {
    const prev = this._access;
    this._access = { ...prev, settings_users: users };
    this._sig = null;
    this._draw();
    try {
      const res = await this._hass.callWS({ type: "ezaiot_bridge/settings/users", users });
      this._access = { ...this._access, settings_users: res.settings_users };
      ezSettingsAccess(this._hass, true);
    } catch (e) {
      this._access = prev;
      this._sig = null;
      this._draw();
      this._hass && document.querySelector("home-assistant")?.dispatchEvent(
        new CustomEvent("hass-notification", { detail: { message: `${ezSetT(this._hass).failed}: ${e?.message || e}` }, bubbles: true, composed: true })
      );
    }
  }

  _state() {
    const c = this._cfg;
    const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
    const st = {};
    for (const b of this._blocks) {
      if (b.kind === "settings") continue;
      if (b.kind === "see") {
        st[b.prefix] = { users: list(c[`${b.prefix}visible_users`]), mode: c[`${b.prefix}visible_mode`] === "except" ? "except" : "only" };
      } else {
        let range = parseFloat(c.restricted_range);
        if (isNaN(range) || range < 0) range = 2;
        const ms = b.modes || ["range", "profile", "view"];
        st.ctl = { users: list(c.restricted_users), mode: ms.includes(c.restricted_mode) ? c.restricted_mode : ms[0], range: Math.min(range, 5) };
      }
    }
    return st;
  }

  _emit(st) {
    const patch = {};
    for (const b of this._blocks) {
      if (b.kind === "settings") continue;
      if (b.kind === "see") {
        const s = st[b.prefix];
        patch[`${b.prefix}visible_users`] = s.users.length ? [...s.users] : undefined;
        patch[`${b.prefix}visible_mode`] = s.users.length && s.mode === "except" ? "except" : undefined;
      } else {
        const s = st.ctl;
        patch.restricted_users = s.users.length ? [...s.users] : undefined;
        patch.restricted_mode = s.users.length ? s.mode : undefined;
        patch.restricted_range = s.users.length && s.mode === "range" ? s.range : undefined;
      }
    }
    this._onChange(patch);
  }

  _draw() {
    if (!this._hass || !this._blocks) return;
    const t = ezPermT(this._hass);
    const st = this._state();
    const sig = JSON.stringify([detectLang(this._hass), this._blocks, st, this._users && this._users.length, this._access]);
    if (sig === this._sig) return;
    this._sig = sig;
    if (this._users === null) {
      this._body.innerHTML = `<div class="ezp"><div class="hint">${escapeHtml(t.loading)}</div></div>`;
      return;
    }
    const known = new Set(this._users.map((u) => u.id));
    const extraIds = new Set();
    Object.values(st).forEach((s) => s.users.forEach((id) => { if (!known.has(id)) extraIds.add(id); }));
    const all = [...this._users, ...[...extraIds].map((id) => ({ id, name: id, pic: null }))];
    if (!all.length) {
      this._body.innerHTML = `<div class="ezp"><div class="hint">${escapeHtml(t.no_users)}</div></div>`;
      return;
    }
    const esc = escapeHtml;
    const avatar = (u) => u.pic
      ? `<img class="av" src="${esc(u.pic)}" alt="">`
      : `<span class="av">${esc(u.name.split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase())}</span>`;
    const row = (u, checked, key) =>
      `<label class="u"><input type="checkbox" data-b="${esc(key)}" data-id="${esc(u.id)}" ${checked ? "checked" : ""}>${avatar(u)}<span>${esc(u.name)}</span></label>`;
    const ed = t;
    const opts = I18N[detectLang(this._hass)].editor;
    const parts = this._blocks.map((b) => {
      if (b.kind === "settings") {
        // Nur Administratoren sehen und ändern die Liste
        if (!this._access || !this._access.admin) return "";
        const ss = ezSetT(this._hass);
        const chosen = this._access.settings_users || [];
        const people = all.filter((u) => !u.admin);
        return `<div class="ph">${esc(ss.who)}</div>
          <div class="sum ${chosen.length ? "lim" : "ok"}"><ha-icon icon="${chosen.length ? "mdi:account-cog" : "mdi:shield-account"}"></ha-icon>
            <span>${esc(chosen.length ? ss.admins_plus(chosen.length) : ss.admins)}</span></div>
          ${people.length ? people.map((u) => row(u, chosen.includes(u.id), "settings")).join("") : `<div class="hint">${esc(ss.who_none)}</div>`}
          <div class="hint">${esc(ss.who_hint)}</div>`;
      }
      if (b.kind === "see") {
        const s = st[b.prefix];
        const n = !s.users.length ? all.length : s.mode === "except" ? all.length - s.users.length : s.users.length;
        return `<div class="ph">${esc(b.title || ed.see)}</div>
          <div class="sum ${s.users.length ? "lim" : "ok"}"><ha-icon icon="${s.users.length ? "mdi:eye-check" : "mdi:eye"}"></ha-icon>
            <span>${esc(s.users.length ? ed.sum(n, all.length) : `${ed.all} – ${ed.sum(all.length, all.length)}`)}</span></div>
          ${s.users.length ? `<div class="modes">
            <label><input type="radio" name="ezm_${esc(b.prefix)}" data-b="${esc(b.prefix)}" value="only" ${s.mode !== "except" ? "checked" : ""}>${esc(ed.only)}</label>
            <label><input type="radio" name="ezm_${esc(b.prefix)}" data-b="${esc(b.prefix)}" value="except" ${s.mode === "except" ? "checked" : ""}>${esc(ed.except)}</label></div>` : ""}
          ${all.map((u) => row(u, s.users.includes(u.id), b.prefix)).join("")}
          <div class="hint">${esc(b.hint || ed.hint)}</div>`;
      }
      const s = st.ctl;
      const modes = [["range", opts.restrict_opt_range], ["profile", opts.restrict_opt_profile], ["view", opts.restrict_opt_view]]
        .filter(([v]) => (b.modes || ["range", "profile", "view"]).includes(v));
      return `<div class="ph">${esc(ed.control)}</div>
        <div class="sum ${s.users.length ? "lim" : "ok"}"><ha-icon icon="${s.users.length ? "mdi:hand-back-left-off" : "mdi:gesture-tap"}"></ha-icon>
          <span>${esc(s.users.length ? ed.ro(s.users.length) : ed.everyone_ctl)}</span></div>
        ${s.users.length ? `<div class="rolab">${esc(ed.may)}</div><div class="modes">
          ${modes.map(([v, label]) => `<label><input type="radio" name="ezr" data-b="ctl" value="${v}" ${s.mode === v ? "checked" : ""}>${esc(label)}</label>`).join("")}</div>
          ${s.mode === "range" ? `<div class="rng"><span class="lab">${esc(ed.range)}</span>
            <button type="button" data-step="-0.5" title="${esc(ed.dec)}" ${s.range <= 0 ? "disabled" : ""}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="val">± ${esc(fmtNum(s.range, this._hass))} °C</span>
            <button type="button" data-step="0.5" title="${esc(ed.inc)}" ${s.range >= 5 ? "disabled" : ""}><ha-icon icon="mdi:plus"></ha-icon></button></div>
            <div class="hint">${esc(ed.range_hint)}</div>` : ""}
          <div class="hint">${esc(b.mayHint || ed.may_hint)}</div>` : ""}
        <div class="rolab">${esc(ed.ro_label)}</div>
        ${all.map((u) => row(u, s.users.includes(u.id), "ctl")).join("")}
        <div class="hint">${esc(ed.hint_ctl)}</div>`;
    });
    this._body.innerHTML = `<div class="ezp">${parts.join("")}</div>`;
    const change = (fn) => {
      const next = this._state();
      fn(next);
      this._emit(next);
    };
    this._body.querySelectorAll("input[type=checkbox]").forEach((cb) =>
      cb.addEventListener("change", () => {
        if (cb.dataset.b === "settings") {
          const list = [...(this._access?.settings_users || [])].filter((id) => id !== cb.dataset.id);
          if (cb.checked) list.push(cb.dataset.id);
          this._saveSettingsUsers(list);
          return;
        }
        change((next) => {
          const list = next[cb.dataset.b].users;
          const i = list.indexOf(cb.dataset.id);
          if (cb.checked && i < 0) list.push(cb.dataset.id);
          if (!cb.checked && i >= 0) list.splice(i, 1);
        });
      })
    );
    this._body.querySelectorAll("input[type=radio]").forEach((rb) =>
      rb.addEventListener("change", () => change((next) => { next[rb.dataset.b].mode = rb.value; }))
    );
    this._body.querySelectorAll("button[data-step]").forEach((btn) =>
      btn.addEventListener("click", () =>
        change((next) => {
          const v = Math.round((next.ctl.range + Number(btn.dataset.step)) * 2) / 2;
          next.ctl.range = Math.max(0, Math.min(5, v));
        })
      )
    );
  }
}

// ── Einstellungen in der Karte ─────────────────────────────────────────────
// HA zeigt „Konfigurieren“ nur Administratoren. Über das Zahnrad öffnen Administratoren und die
// Benutzer aus „Wer darf Einstellungen ändern“ denselben Optionen-Dialog (WebSocket der Integration,
// die Rechte prüft das Backend). Felder, Prüfungen und Rückfragen kommen aus der Integration.
const EZ_SET = {
  de: {
    open: "Einstellungen",
    save: "Speichern",
    cancel: "Abbrechen",
    close: "Schließen",
    saved: "Einstellungen gespeichert.",
    failed: "Fehler beim Speichern",
    loading: "Einstellungen werden geladen …",
    who: "Wer darf Einstellungen ändern",
    admins: "Nur Administratoren",
    admins_plus: (n) => `Administratoren und ${n} ${n === 1 ? "Benutzer" : "Benutzer"}`,
    who_hint: "Diese Benutzer dürfen über das Zahnrad alle Einstellungen der Heizung ändern, ohne Administrator zu sein. Gilt für alle EZAIoT-Karten und wird in der Integration gespeichert, nicht in dieser Karte. Keine Auswahl = nur Administratoren.",
    who_none: "Es gibt keine Benutzer ohne Administratorrechte.",
  },
  en: {
    open: "Settings",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    saved: "Settings saved.",
    failed: "Saving failed",
    loading: "Loading settings …",
    who: "Who can change settings",
    admins: "Administrators only",
    admins_plus: (n) => `Administrators and ${n} ${n === 1 ? "user" : "users"}`,
    who_hint: "These users may change all heating settings via the gear without being administrators. Applies to all EZAIoT cards and is stored in the integration, not in this card. No selection = administrators only.",
    who_none: "There are no users without administrator rights.",
  },
};
const ezSetT = (hass) => EZ_SET[detectLang(hass)];

// Darf der angemeldete Benutzer Einstellungen ändern? (einmal je Benutzer und Seitenaufruf)
const ezAccessCache = new Map();
const ezSettingsAccess = (hass, fresh = false) => {
  const uid = hass?.user?.id || "";
  if (!hass?.callWS) return Promise.resolve({ allowed: false, admin: false });
  if (fresh || !ezAccessCache.has(uid)) {
    ezAccessCache.set(
      uid,
      Promise.resolve(hass.callWS({ type: "ezaiot_bridge/settings/access" })).catch(() => ({ allowed: false, admin: false }))
    );
  }
  return ezAccessCache.get(uid);
};

// Startwerte eines Formulars wie im HA-Dialog: default bzw. suggested_value, Abschnitte verschachtelt
const ezInitialData = (schema) => {
  const data = {};
  (schema || []).forEach((f) => {
    if (f.type === "expandable") {
      data[f.name] = ezInitialData(f.schema);
    } else if (f.description && f.description.suggested_value !== undefined) {
      data[f.name] = f.description.suggested_value;
    } else if (f.default !== undefined) {
      data[f.name] = f.default;
    }
  });
  return data;
};

/** Optionen-Dialog eines Eintrags als Popup öffnen.
 *  target: { climate_entity } für ein Thermostat oder { general: true } für die Zentrale */
const ezOpenSettings = async (hass, target, host) => {
  // Innerhalb von <home-assistant> einhängen: nur dort bekommen die HA-Felder ihre Daten
  // (z. B. die Liste der Kalender-Regeln braucht Geräte- und Entitätsregister). Sonst am <body>.
  const mount = document.querySelector("home-assistant")?.shadowRoot || document.body;
  if (mount.querySelector(".ezaiot-settings-popup")) return;
  const s = ezSetT(hass);
  const overlay = document.createElement("div");
  overlay.className = "ezaiot-settings-popup";
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:1001;display:flex;align-items:flex-start;justify-content:center;" +
    "padding:max(16px, env(safe-area-inset-top)) 12px 16px;box-sizing:border-box;overflow-y:auto;" +
    "background:rgba(0,0,0,0.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)";
  const card = document.createElement("ha-card");
  card.style.cssText = "width:min(600px,100%);margin:auto 0;padding:16px;box-sizing:border-box;position:relative";
  card.innerHTML = `<style>
      .ezs-head { display:flex; align-items:center; gap:12px; margin-bottom:8px; }
      .ezs-head ha-icon { color: var(--secondary-text-color); }
      .ezs-title { flex:1 1 auto; min-width:0; }
      .ezs-t { font-size:18px; font-weight:500; line-height:1.3; }
      .ezs-sub { font-size:13px; color: var(--secondary-text-color); }
      .ezs-sub:empty { display:none; }
      .ezs-x { width:36px; height:36px; border-radius:50%; border:none; background:transparent; color:var(--secondary-text-color);
        cursor:pointer; display:flex; align-items:center; justify-content:center; padding:0; }
      .ezs-x:hover { color: var(--primary-text-color); }
      .ezs-desc { color: var(--secondary-text-color); font-size:14px; margin:0 0 12px; white-space:pre-line; }
      .ezs-err { color: var(--error-color, #db4437); font-size:14px; margin:8px 0; }
      .ezs-err:empty { display:none; }
      .ezs-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:16px; flex-wrap:wrap; }
      .ezs-actions button, .ezs-menu button { min-height:36px; padding:0 16px; border-radius:18px; font:inherit; font-weight:500; cursor:pointer;
        border:1px solid var(--divider-color); background:transparent; color:var(--primary-text-color); }
      .ezs-actions button.primary { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
      .ezs-actions button:disabled { opacity:.5; cursor:default; }
      .ezs-menu { display:flex; flex-direction:column; gap:8px; margin-top:8px; }
      .ezs-menu button { text-align:left; padding:8px 16px; border-radius:12px; }
      .ezs-load { color: var(--secondary-text-color); padding: 12px 0; }
    </style>
    <div class="ezs-head"><ha-icon icon="mdi:cog-outline"></ha-icon><div class="ezs-title"><div class="ezs-t"></div><div class="ezs-sub"></div></div>
      <button type="button" class="ezs-x" title="${escapeHtml(s.close)}"><ha-icon icon="mdi:close"></ha-icon></button></div>
    <div class="ezs-body"><div class="ezs-load">${escapeHtml(s.loading)}</div></div>`;
  overlay.appendChild(card);
  const titleEl = card.querySelector(".ezs-t");
  const subEl = card.querySelector(".ezs-sub");
  let entryTitle = "";
  const body = card.querySelector(".ezs-body");
  titleEl.textContent = s.open;
  let flowId = null;
  let done = false;
  const close = () => {
    overlay.remove();
    window.removeEventListener("keydown", onKey);
    if (flowId && !done) hass.callWS({ type: "ezaiot_bridge/settings/abort", flow_id: flowId }).catch(() => {});
  };
  const onKey = (ev) => { if (ev.key === "Escape") close(); };
  window.addEventListener("keydown", onKey);
  overlay.addEventListener("click", (ev) => { if (ev.target === overlay) close(); });
  card.querySelector(".ezs-x").addEventListener("click", close);
  mount.appendChild(overlay);

  const toast = (message) =>
    (host || document.querySelector("home-assistant"))?.dispatchEvent(
      new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true })
    );
  let tr = {};
  const base = "component.ezaiot_bridge.options";
  const fill = (text, ph) => String(text || "").replace(/\{(\w+)\}/g, (m, k) => (ph && ph[k] !== undefined ? ph[k] : m));
  const label = (step, field, path) => {
    const sec = path && path.length ? `sections.${path[0]}.` : "";
    if (field.type === "expandable") return tr[`${base}.step.${step}.sections.${field.name}.name`] || field.name;
    return tr[`${base}.step.${step}.${sec}data.${field.name}`] || field.name;
  };
  const helper = (step, field, path) => {
    const sec = path && path.length ? `sections.${path[0]}.` : "";
    if (field.type === "expandable") return tr[`${base}.step.${step}.sections.${field.name}.description`] || "";
    return tr[`${base}.step.${step}.${sec}data_description.${field.name}`] || "";
  };

  const show = (res) => {
    if (res.type === "create_entry") {
      done = true;
      close();
      toast(s.saved);
      return;
    }
    if (res.type === "abort") {
      done = true;
      body.innerHTML = `<div class="ezs-desc"></div><div class="ezs-actions"><button type="button" class="primary">${escapeHtml(s.close)}</button></div>`;
      body.querySelector(".ezs-desc").textContent = tr[`${base}.abort.${res.reason}`] || res.reason || "";
      body.querySelector("button").addEventListener("click", close);
      return;
    }
    const step = res.step_id;
    const ph = res.description_placeholders || {};
    const stepTitle = tr[`${base}.step.${step}.title`];
    titleEl.textContent = stepTitle ? fill(stepTitle, ph) : entryTitle || s.open;
    subEl.textContent = stepTitle && entryTitle && !target.general ? entryTitle : "";
    const desc = fill(tr[`${base}.step.${step}.description`], ph);
    body.innerHTML = "";
    if (desc) {
      let d;
      if (customElements.get("ha-markdown")) {
        d = document.createElement("ha-markdown");
        d.breaks = true;
        d.content = desc;
      } else {
        d = document.createElement("div");
        d.textContent = desc;
      }
      d.classList.add("ezs-desc");
      body.appendChild(d);
    }
    if (res.type === "menu") {
      const menu = document.createElement("div");
      menu.className = "ezs-menu";
      const opts = Array.isArray(res.menu_options) ? res.menu_options : Object.keys(res.menu_options || {});
      opts.forEach((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = fill(tr[`${base}.step.${step}.menu_options.${opt}`] || opt, ph);
        b.addEventListener("click", () => send({ next_step_id: opt }));
        menu.appendChild(b);
      });
      body.appendChild(menu);
      return;
    }
    const err = document.createElement("div");
    err.className = "ezs-err";
    const errors = res.errors || {};
    if (errors.base) err.textContent = tr[`${base}.error.${errors.base}`] || errors.base;
    let data = ezInitialData(res.data_schema);
    const form = document.createElement("ha-form");
    form.hass = hass;
    form.schema = res.data_schema || [];
    form.data = data;
    form.error = Object.fromEntries(Object.entries(errors).filter(([k]) => k !== "base"));
    form.computeLabel = (f, _d, o) => label(step, f, o?.path);
    form.computeHelper = (f, o) => helper(step, f, o?.path);
    form.computeError = (code) => tr[`${base}.error.${code}`] || code;
    // Auswahl-Texte (z. B. Wochentage) wie im HA-Dialog: component.<domain>.selector.<key>
    form.localizeValue = (key) => tr[`component.ezaiot_bridge.selector.${key}`] || "";
    form.addEventListener("value-changed", (ev) => {
      data = ev.detail.value;
      form.data = data;
    });
    const actions = document.createElement("div");
    actions.className = "ezs-actions";
    actions.innerHTML = `<button type="button" data-x="cancel">${escapeHtml(s.cancel)}</button>
      <button type="button" class="primary" data-x="save">${escapeHtml(s.save)}</button>`;
    actions.querySelector("[data-x=cancel]").addEventListener("click", close);
    actions.querySelector("[data-x=save]").addEventListener("click", () => send({ user_input: data }));
    body.append(err, form, actions);
  };

  const send = async (payload) => {
    body.querySelectorAll("button").forEach((b) => { b.disabled = true; });
    try {
      show(await hass.callWS({ type: "ezaiot_bridge/settings/set", flow_id: flowId, ...payload }));
    } catch (e) {
      body.querySelectorAll("button").forEach((b) => { b.disabled = false; });
      const err = body.querySelector(".ezs-err");
      if (err) err.textContent = `${s.failed}: ${e?.message || e}`;
      else toast(`${s.failed}: ${e?.message || e}`);
    }
  };

  try {
    const res = await hass.callWS({ type: "ezaiot_bridge/settings/get", language: hass.language, ...target });
    flowId = res.step.flow_id;
    tr = res.translations || {};
    entryTitle = res.title || "";
    if (!overlay.isConnected) {
      close();
      return;
    }
    show(res.step);
  } catch (e) {
    body.innerHTML = `<div class="ezs-err"></div>`;
    body.firstChild.textContent = `${s.failed}: ${e?.message || e}`;
  }
};

const weekGraphMode = (value) =>
  value === true || value === "always" ? "always" : value === "schedule" ? "schedule" : "off";
const wgRgb = (tp) => {
  if (!(tp > WG_STOPS[0][0])) return WG_STOPS[0][1];
  for (let i = 1; i < WG_STOPS.length; i++) {
    const [t1, c1, hard] = WG_STOPS[i];
    const [t0, c0] = WG_STOPS[i - 1];
    if (tp <= t1) {
      if (hard) return tp < t1 ? c0 : c1;
      const f = (tp - t0) / (t1 - t0);
      return c0.map((v, k) => Math.round(v + (c1[k] - v) * f));
    }
  }
  return WG_STOPS[WG_STOPS.length - 1][1];
};
// Schrift schwarz oder weiß, je nachdem was auf der Farbe besser lesbar ist
const wgInk = (rgb) => {
  const lin = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lum = 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  return lum > 0.179 ? "#111" : "#fff";
};

// Fallback-Bezeichnungen für die Rohwerte des Zeitplan-Modus (tuya_local DP 31),
// falls die HA-Übersetzung (translation_key "schedule") nicht verfügbar ist.
const scheduleModeLabel = (hass, stateObj, opt) => {
  if (hass && stateObj && typeof hass.formatEntityState === "function") {
    try {
      const translated = hass.formatEntityState(stateObj, opt);
      if (translated && translated !== opt) return translated;
    } catch (e) {
      // ignorieren, Fallback unten
    }
  }
  return t(hass).modes[String(opt)] || opt;
};

// Kontaktlisten dürfen Strings oder Objekte { entity, name } enthalten.
const normalizeContacts = (list) => {
  const arr = Array.isArray(list) ? list : list ? [list] : [];
  const ids = [];
  const names = {};
  for (const item of arr) {
    if (typeof item === "string" && item) {
      ids.push(item);
    } else if (item && typeof item === "object" && item.entity) {
      ids.push(item.entity);
      if (item.name) names[item.entity] = String(item.name);
    }
  }
  return { ids, names };
};

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Wochenübersicht als SVG (Mo–So, farbige Zeitabschnitte, Jetzt-Markierung).
 *  plan: 7 Tage mit [[Minute, Temperatur], ...], sortiert. */
const wgSvg = (hass, plan, { today, nowMin, sel = null, tap = false }) => {
  const tr = t(hass);
  const selDays = Array.isArray(sel) ? sel : sel === null || sel === undefined ? [] : [sel];
  const L = 24, W = 336, H = 16, G = 4, TOP = 14;
  const x = (min) => L + (min / 1440) * W;
  const temps = plan.flat().map((s) => s[1]);
  const color = (tp) => `rgb(${wgRgb(tp).join(",")})`;
  const fmtT = (tp) => tp.toLocaleString(fmtLocale(hass), { maximumFractionDigits: 1 });
  const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
  let svg = "";
  // Jetzt-Schildchen mit Uhrzeit oben auf der Zeitachse (Stundenzahlen darunter weglassen)
  const pillX = Math.max(L + 13, Math.min(L + W - 13, x(nowMin)));
  [0, 6, 12, 18, 24].forEach((h) => {
    const xx = x(h * 60);
    const anchor = h === 0 ? "start" : h === 24 ? "end" : "middle";
    if (Math.abs(xx - pillX) > 18) svg += `<text x="${xx}" y="9" font-size="8" fill="currentColor" opacity="0.6" text-anchor="${anchor}">${h}</text>`;
    svg += `<line x1="${xx}" x2="${xx}" y1="${TOP - 1}" y2="${TOP + 7 * (H + G) - G}" stroke="currentColor" stroke-opacity="0.12" stroke-width="0.5"/>`;
  });
  plan.forEach((day, d) => {
    const y = TOP + d * (H + G);
    // Vor dem ersten Zeitfenster gilt das letzte des Vortags
    const prev = plan[(d + 6) % 7];
    const carry = prev.length ? prev[prev.length - 1][1] : day.length ? day[day.length - 1][1] : null;
    const segs = [];
    if (day.length && day[0][0] > 0 && carry !== null) segs.push([0, day[0][0], carry]);
    day.forEach((s, i) => segs.push([s[0], i + 1 < day.length ? day[i + 1][0] : 1440, s[1]]));
    // Nebeneinanderliegende Abschnitte mit gleicher Temperatur zusammenfassen
    for (let i = segs.length - 1; i > 0; i--) {
      if (segs[i][2] === segs[i - 1][2]) {
        segs[i - 1][1] = segs[i][1];
        segs.splice(i, 1);
      }
    }
    const tapCls = tap ? " tap" : "";
    svg += `<g class="wg-row${tapCls}" data-day="${d}">`;
    svg += `<text class="wg-day" x="0" y="${y + H - 3.5}" font-size="9" fill="currentColor" font-weight="${d === today ? 700 : 400}" opacity="${d === today ? 1 : 0.75}">${escapeHtml(tr.cm.days[d])}</text>`;
    segs.forEach(([a, b, tp]) => {
      if (b <= a) return;
      const x1 = x(a), w = x(b) - x1;
      svg += `<rect x="${x1}" y="${y}" width="${w}" height="${H}" fill="${color(tp)}"><title>${escapeHtml(`${tr.cm.days_long[d]} ${hhmm(a)}–${hhmm(b)} · ${fmtT(tp)} °C`)}</title></rect>`;
      if (w > 20) svg += `<text x="${x1 + w / 2}" y="${y + H - 4.6}" font-size="9" font-weight="600" fill="${wgInk(wgRgb(tp))}" text-anchor="middle" pointer-events="none">${fmtT(tp)}°</text>`;
    });
    if (selDays.includes(d)) svg += `<rect x="${L - 1}" y="${y - 1}" width="${W + 2}" height="${H + 2}" fill="none" stroke="var(--primary-color, #03a9f4)" stroke-width="1.5" rx="2"/>`;
    // unsichtbare Fläche, damit der ganze Tag antippbar ist
    svg += `<rect x="0" y="${y - G / 2}" width="${L + W}" height="${H + G}" fill="transparent"/>`;
    svg += `</g>`;
  });
  const ny = TOP + today * (H + G);
  const nx = x(nowMin);
  // Vergangene Zeit von heute leicht schraffiert (einzelne Striche, ohne SVG-Muster)
  for (let a = L - H; a < nx; a += 4) {
    const s0 = Math.max(0, L - a);
    const s1 = Math.min(H, nx - a);
    if (s1 <= s0) continue;
    svg += `<line x1="${a + s0}" y1="${ny + H - s0}" x2="${a + s1}" y2="${ny + H - s1}" stroke="var(--card-background-color, #1c1c1c)" stroke-opacity="0.55" stroke-width="1.1" pointer-events="none"/>`;
  }
  // gestrichelte Hilfslinie von der Uhrzeit bis zum heutigen Tag, dann Linie mit dunklem Rand
  svg += `<line x1="${nx}" x2="${nx}" y1="${TOP - 2}" y2="${ny}" stroke="currentColor" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="2 2" pointer-events="none"/>`;
  svg += `<line x1="${nx}" x2="${nx}" y1="${ny - 2}" y2="${ny + H + 2}" stroke="rgba(0,0,0,0.75)" stroke-width="3.6" pointer-events="none"/>`;
  svg += `<line x1="${nx}" x2="${nx}" y1="${ny - 2}" y2="${ny + H + 2}" stroke="#fff" stroke-width="1.8" pointer-events="none"><title>${escapeHtml(tr.wg.now)}</title></line>`;
  svg += `<rect x="${pillX - 13}" y="0.5" width="26" height="10" rx="5" fill="var(--primary-color, #03a9f4)" pointer-events="none"/>`;
  svg += `<text x="${pillX}" y="8.2" font-size="7.5" font-weight="700" fill="#fff" text-anchor="middle" pointer-events="none">${hhmm(nowMin)}</text>`;
  const height = TOP + 7 * (H + G);
  return { svg, height, width: L + W + 2, temps, fmtT };
};

class EzaiotThermostatCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
    this._thermostatCard = null;
    // Eingeschränkte Benutzer: Detail-Dialoge (darin wäre alles bedienbar) nur für Sensoren
    this.addEventListener("hass-more-info", (ev) => {
      if (!this._restrict) return;
      const id = String(ev.detail?.entityId || "");
      if (/^(sensor|binary_sensor)\./.test(id)) return;
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      this._restrictToast(this._restrictMessage());
    });
  }

  setConfig(config) {
    config = normalizeUserKeys(config);
    if (config && config.demo && !config.entity) {
      // Vorschau in der Kartenauswahl, wenn noch kein Thermostat mit Bridge existiert
      this.config = { demo: true };
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      return;
    }
    if (!config || !config.entity) {
      throw new Error(t(null).err_entity);
    }
    // Erst die Rohwerte übernehmen, dann normalisieren: der grafische Editor
    // kann geleerte Felder als undefined/null liefern.
    const windows = normalizeContacts(config.window_sensors);
    const doors = normalizeContacts(config.door_sensors);
    const contactNames = {
      ...(config.contact_names && typeof config.contact_names === "object" ? config.contact_names : {}),
      ...windows.names,
      ...doors.names,
    };
    this.config = {
      ...config,
      name: config.name || "",
      entity: config.entity,
      floor_sensor: config.floor_sensor || "",
      floor_position: config.floor_position === "chip" ? "chip" : "dial",
      window_sensors: windows.ids,
      door_sensors: doors.ids,
      contact_names: contactNames,
      schedule_select: config.schedule_select || "",
      frost_switch: config.frost_switch || "",
      lock_switch: config.lock_switch || "",
      lock_entity: config.lock_entity || "",
      card_style: cardStyle(config.card_style),
    };
    delete this.config.demo;
    this._built = false;
    this._demoBuilt = false;
  }

  static getStubConfig(hass) {
    // Erstes Thermostat, das über die EZAIoT Bridge eingerichtet ist (Profil-Auswahl kennt es)
    const states = hass?.states || {};
    const entities = hass?.entities || {};
    const bridged = Object.keys(states)
      .filter((id) => id.startsWith("select.") && entities[id]?.platform === "ezaiot_bridge")
      .map((id) => states[id]?.attributes?.climate_entity)
      .filter((id) => id && states[id])
      .sort();
    // ohne Thermostat mit Bridge: animierte Demo statt einer leeren Karte
    return bridged.length ? { entity: bridged[0] } : { demo: true };
  }

  _renderDemo(hass) {
    if (this._demoBuilt) return;
    this._demoBuilt = true;
    const tr = t(hass);
    const de = detectLang(hass) === "de";
    const slots = [[5.5, 20.5], [7.25, 18], [10.5, 20.5], [14.5, 20.5], [17, 21.5], [19, 18]];
    const bars = slots
      .map(([h, temp], i) => {
        const next = i + 1 < slots.length ? slots[i + 1][0] : 24;
        return `<div class="bar" style="left:${(h / 24) * 100}%;width:${((next - h) / 24) * 100}%;height:${(temp - 15) * 6}px"></div>`;
      })
      .join("");
    this.shadowRoot.innerHTML = `<style>
      ha-card { padding: 16px; overflow: hidden; }
      .title { font-size: 18px; font-weight: 500; display: flex; justify-content: space-between; align-items: center; }
      .tag { font-size: 11px; color: #fff; background: #3b7ddd; border-radius: 10px; padding: 2px 8px; }
      .dial { position: relative; width: 210px; height: 210px; margin: 8px auto 4px; }
      svg { width: 100%; height: 100%; transform: rotate(135deg); }
      .track { fill: none; stroke: rgba(127,127,127,.25); stroke-width: 14; stroke-linecap: round; }
      .arc { fill: none; stroke: url(#g); stroke-width: 14; stroke-linecap: round; stroke-dasharray: 471; animation: arc 6s ease-in-out infinite; }
      @keyframes arc { 0%, 100% { stroke-dashoffset: 250; } 50% { stroke-dashoffset: 190; } }
      .center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .target { font-size: 48px; font-weight: 400; line-height: 1; }
      .target small { font-size: 20px; vertical-align: top; }
      .cur, .floor { font-size: 13px; color: var(--secondary-text-color); margin-top: 4px; }
      .heat { color: #ff7043; display: inline-block; animation: flick 1.6s ease-in-out infinite; }
      @keyframes flick { 0%,100% { opacity: 1; transform: scale(1);} 50% { opacity: .5; transform: scale(.85);} }
      .modes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; }
      .modes div { height: 36px; border-radius: 8px; background: rgba(127,127,127,.12); display: flex; align-items: center; justify-content: center; }
      .modes div.on { background: #43a047; color: #fff; }
      .sched { position: relative; height: 70px; margin-top: 14px; border-bottom: 1px solid rgba(127,127,127,.3); }
      .bar { position: absolute; bottom: 0; background: linear-gradient(#ff8a65, #ef6c00); border-radius: 4px 4px 0 0; opacity: .85; }
      .now { position: absolute; top: 0; bottom: 0; width: 2px; background: #3b7ddd; animation: now 12s linear infinite; }
      @keyframes now { from { left: 0; } to { left: 100%; } }
      .hours { display: flex; justify-content: space-between; font-size: 10px; color: var(--secondary-text-color); margin-top: 2px; }
    </style>
    <ha-card>
      <div class="title"><span>${de ? "Wohnzimmer" : "Living room"}</span><span class="tag">Demo</span></div>
      <div class="dial">
        <svg viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#ffb74d"/><stop offset="1" stop-color="#ef6c00"/></linearGradient></defs>
          <circle class="track" cx="100" cy="100" r="75" stroke-dasharray="353 471"/>
          <circle class="arc" cx="100" cy="100" r="75"/></svg>
        <div class="center">
          <div class="cur"><span class="heat"><ha-icon icon="mdi:fire" style="--mdc-icon-size:16px"></ha-icon></span> ${de ? "Heizen" : "Heating"}</div>
          <div class="target">${de ? "21,5" : "21.5"}<small> °C</small></div>
          <div class="cur"><ha-icon icon="mdi:thermometer" style="--mdc-icon-size:14px"></ha-icon> ${de ? "20,8" : "20.8"} °C</div>
          <div class="floor"><ha-icon icon="mdi:heating-coil" style="--mdc-icon-size:14px"></ha-icon> ${de ? "24,1" : "24.1"} °C</div>
        </div>
      </div>
      <div class="modes"><div class="on"><ha-icon icon="mdi:calendar-sync"></ha-icon></div><div><ha-icon icon="mdi:hand-back-right"></ha-icon></div><div><ha-icon icon="mdi:fire"></ha-icon></div><div><ha-icon icon="mdi:power"></ha-icon></div></div>
      <div class="sched">${bars}<div class="now"></div></div>
      <div class="hours"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
    </ha-card>`;
    void tr;
  }

  // Eigener Editor, damit pro Kontakt ein Namensfeld erscheinen kann.
  static getConfigElement() {
    return document.createElement("ezaiot-thermostat-card-editor");
  }

  // Basis-Schema des grafischen Editors (wird vom Editor-Element verwendet).
  static getConfigForm() {
    const tr = () => t(null).editor;
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { domain: "climate" } } },
        { name: "name", selector: { text: {} } },
        {
          name: "card_style",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "classic", label: t(null).editor.style_classic },
                { value: "prism", label: t(null).editor.style_prism },
                { value: "prism_auto", label: t(null).editor.style_prism_auto },
                { value: "prism_light", label: t(null).editor.style_prism_light },
              ],
            },
          },
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "icon_color", selector: { ui_color: { include_none: true } } },
            { name: "text_color", selector: { ui_color: { include_none: true } } },
          ],
        },
        {
          name: "door_sensors",
          selector: { entity: { domain: "binary_sensor", multiple: true } },
        },
        {
          name: "window_sensors",
          selector: { entity: { domain: "binary_sensor", multiple: true } },
        },
        { name: "show_countdown", selector: { boolean: {} } },
        {
          name: "floor_position",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "dial", label: t(null).editor.floor_dial },
                { value: "chip", label: t(null).editor.floor_chip },
              ],
            },
          },
        },
        { name: "button_labels", selector: { boolean: {} } },
        {
          name: "show_week_graph",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "off", label: t(null).editor.wg_off },
                { value: "always", label: t(null).editor.wg_always },
                { value: "schedule", label: t(null).editor.wg_schedule },
              ],
            },
          },
        },
        { name: "schedule_collapsed", selector: { boolean: {} } },
        { name: "show_profiles", selector: { boolean: {} } },
        { name: "show_hub_button", selector: { boolean: {} } },
        {
          type: "expandable",
          name: "",
          flatten: true,
          title: t(null).editor.more_entities,
          icon: "mdi:tune-variant",
          schema: [
            {
              name: "floor_sensor",
              selector: { entity: { domain: "sensor", device_class: "temperature" } },
            },
            { name: "schedule_select", selector: { entity: { domain: "select" } } },
            { name: "frost_switch", selector: { entity: { domain: "switch" } } },
            { name: "lock_entity", selector: { entity: { domain: ["lock", "switch"] } } },
          ],
        },
      ],
      computeLabel: (schema) => tr().labels[schema.name],
      computeHelper: (schema) => tr().helpers[schema.name],
    };
  }

  // ------------------------------------------------ Einschränkung pro Benutzer
  // Nur in dieser Karte: Dienstaufrufe laufen über eine Kopie von hass, deren
  // callService prüft, was der Benutzer darf. Ohne restricted_users ändert sich nichts.
  _restriction(hass) {
    const cfg = this.config;
    if (!cfg || cfg.demo) return null;
    const users = Array.isArray(cfg.restricted_users) ? cfg.restricted_users : [];
    if (!users.length || !users.includes(hass?.user?.id)) return null;
    const mode = ["range", "profile", "view"].includes(cfg.restricted_mode) ? cfg.restricted_mode : "range";
    let range = parseFloat(cfg.restricted_range);
    if (isNaN(range) || range < 0) range = 2;
    return { mode, range: Math.min(range, 10) };
  }

  _guardHass(hass) {
    const rule = this._restriction(hass);
    this._restrict = rule;
    if (!rule) return hass;
    const key = JSON.stringify(rule);
    if (this._guardRaw === hass && this._guardKey === key && this._guarded) return this._guarded;
    const callService = (domain, service, data, ...rest) => {
      const verdict = this._checkCall(rule, domain, service, data || {});
      if (verdict.message) this._restrictToast(verdict.message);
      if (verdict.block) {
        this._resyncDial();
        return Promise.resolve();
      }
      const call = hass.callService(domain, service, verdict.data || data, ...rest);
      if (verdict.data) Promise.resolve(call).finally(() => this._resyncDial());
      return call;
    };
    this._guardRaw = hass;
    this._guardKey = key;
    this._guarded = { ...hass, callService, [GUARD_RAW]: hass };
    return this._guarded;
  }

  _restrictMessage() {
    const rule = this._restrict;
    const tr = t(this._rawHass || this._hass).rs;
    if (!rule) return "";
    return fmt(tr[rule.mode], { r: fmtNum(rule.range, this._rawHass) });
  }

  _restrictToast(message) {
    if (!message) return;
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  // Zieltemperatur des Thermostats neu aus dem Zustand lesen (nach gesperrter/begrenzter Eingabe)
  // ------------------------------------------------ Prism-Drehregler
  // Im Prism-Design ersetzt ein eigener Kreis die HA-Thermostat-Karte: Ziehen am Ring,
  // −/+ Tasten, Status (oder Countdown), Ziel-, Raum- und Bodentemperatur in der Mitte.
  _isPrism() {
    return cardStyle(this.config?.card_style) !== "classic";
  }

  _buildPrismDial(hass) {
    const slot = this.shadowRoot.querySelector("#thermostat-slot");
    if (!slot) return;
    const tr = t(hass);
    const R = PZ_R;
    const C = 2 * Math.PI * R;
    slot.innerHTML = `
      <div class="pz-dial">
        <div class="pz-head">
          <span class="pz-title"></span>
          <button type="button" class="pz-icon" title="${escapeHtml(tr.dial.more)}"><ha-icon icon="mdi:thermostat"></ha-icon></button>
          <button type="button" class="pz-more${this._isScheduleCollapsed() ? "" : " rot"}" title="${escapeHtml(tr.dial.sched)}"><ha-icon icon="mdi:chevron-down"></ha-icon></button>
        </div>
        <div class="pz-ring">
          <svg viewBox="0 0 300 300" aria-hidden="true">
            <defs>
              <!-- Rille: Schatten an der Innen- und Außenkante der Bahn (wie die Clage-Karte) -->
              <radialGradient id="pz-groove" gradientUnits="userSpaceOnUse" cx="150" cy="150" r="${R + 14.5}">
                <stop offset="${((R - 14.5) / (R + 14.5)).toFixed(3)}" style="stop-color:var(--pz-groove-sh)"></stop>
                <stop offset="0.85" style="stop-color:var(--pz-groove-sh);stop-opacity:0"></stop>
                <stop offset="0.93" style="stop-color:var(--pz-groove-sh);stop-opacity:0"></stop>
                <stop offset="1" style="stop-color:var(--pz-groove-sh)"></stop>
              </radialGradient>
            </defs>
            <circle class="pz-rim-hi" cx="150" cy="151.3" r="${R}" stroke-dasharray="${0.75 * C} ${C}" transform="rotate(135 150 151.3)"></circle>
            <circle class="pz-rim" cx="150" cy="150" r="${R}" stroke-dasharray="${0.75 * C} ${C}" transform="rotate(135 150 150)"></circle>
            <circle class="pz-track" cx="150" cy="150" r="${R}" stroke-dasharray="${0.75 * C} ${C}" transform="rotate(135 150 150)"></circle>
            <circle class="pz-track-groove" cx="150" cy="150" r="${R}" stroke-dasharray="${0.75 * C} ${C}" transform="rotate(135 150 150)"></circle>
            <circle class="pz-arc-edge" cx="150" cy="150" r="${R}" stroke-dasharray="0 ${C}" transform="rotate(135 150 150)"></circle>
            <circle class="pz-arc" cx="150" cy="150" r="${R}" stroke-dasharray="0 ${C}" transform="rotate(135 150 150)"></circle>
            <g class="pz-ticks"></g>
            <circle class="pz-cur" r="4"></circle>
            <g class="pz-handle"><circle class="pz-handle-outer" r="14.4"></circle><circle class="pz-handle-inner" r="6.7"></circle></g>
          </svg>
          <div class="pz-knob">
            <div class="pz-status" data-more="climate"><ha-icon></ha-icon><span></span></div>
            <div class="pz-target" data-more="history"><span class="pz-num"></span><span class="pz-unit"></span></div>
            <div class="pz-line pz-current" data-more="climate"><ha-icon icon="mdi:thermometer"></ha-icon><span></span></div>
            <div class="pz-line pz-floor" data-more="floor" hidden><ha-icon icon="mdi:heating-coil"></ha-icon><span></span></div>
          </div>
          <button type="button" class="pz-step pz-minus" title="${escapeHtml(tr.dial.minus)}"><ha-icon icon="mdi:minus"></ha-icon></button>
          <button type="button" class="pz-step pz-plus" title="${escapeHtml(tr.dial.plus)}"><ha-icon icon="mdi:plus"></ha-icon></button>
        </div>
      </div>`;
    const ticks = slot.querySelector(".pz-ticks");
    // Skala zwischen Ring und Scheibe über den Bogen, jeder zehnte Strich länger (wie die Clage-Karte)
    let tk = "";
    for (let i = 0; i <= 100; i++) {
      const a = ((135 + i * 2.7) * Math.PI) / 180;
      const r1 = i % 10 ? 94.4 : 90;
      const r2 = 100;
      tk += `<line x1="${150 + r1 * Math.cos(a)}" y1="${150 + r1 * Math.sin(a)}" x2="${150 + r2 * Math.cos(a)}" y2="${150 + r2 * Math.sin(a)}"></line>`;
    }
    ticks.innerHTML = tk;
    this._pzDial = slot.querySelector(".pz-dial");
    this._bindPrismDial();
  }

  _pzLimits(st) {
    const a = st?.attributes || {};
    const min = Number.isFinite(+a.min_temp) ? +a.min_temp : 5;
    const max = Number.isFinite(+a.max_temp) && +a.max_temp > min ? +a.max_temp : 35;
    const step = +a.target_temp_step > 0 ? +a.target_temp_step : 0.5;
    return { min, max, step };
  }

  _pzFormat(v, step, hass) {
    const digits = step < 1 ? 1 : 0;
    return Number(v).toLocaleString(fmtLocale(hass), { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  _pzPoint(frac) {
    const a = ((135 + frac * 270) * Math.PI) / 180;
    return [150 + PZ_R * Math.cos(a), 150 + PZ_R * Math.sin(a)];
  }

  // Zielwert, der gerade angezeigt wird: eigene Eingabe (bis das Thermostat sie meldet) oder Zustand
  _pzShownTarget(st) {
    const real = parseFloat(st?.attributes?.temperature);
    if (this._pzPending != null) {
      if ((Number.isFinite(real) && Math.abs(real - this._pzPending) < 0.01 && !this._pzDragging && !this._pzSendTimer) ||
          (Date.now() > (this._pzPendingUntil || 0) && !this._pzDragging && !this._pzSendTimer)) {
        this._pzPending = null;
      }
    }
    return this._pzPending != null ? this._pzPending : real;
  }

  _updatePrismDial(hass) {
    const dial = this._pzDial;
    if (!dial || !hass) return;
    const tr = t(hass);
    const st = hass.states[this.config.entity];
    const a = st?.attributes || {};
    const { min, max, step } = this._pzLimits(st);
    const unit = hass.config?.unit_system?.temperature || "°C";
    const off = !st || st.state === "off" || st.state === "unavailable" || st.state === "unknown";
    const action = a.hvac_action;
    const heating = !off && action === "heating";
    dial.classList.toggle("off", off);
    dial.classList.toggle("heating", heating);
    dial.querySelector(".pz-title").textContent =
      this.config.name || a.friendly_name || this.config.entity;

    const target = this._pzShownTarget(st);
    const hasTarget = Number.isFinite(target);
    const frac = hasTarget ? Math.min(1, Math.max(0, (target - min) / (max - min))) : 0;
    const C = 2 * Math.PI * PZ_R;
    for (const arc of dial.querySelectorAll(".pz-arc, .pz-arc-edge")) {
      arc.setAttribute("stroke-dasharray", `${off ? 0 : frac * 0.75 * C} ${C}`);
      // Länge 0 mit runden Enden wäre ein Punkt: ausgeschaltet den Bogen ganz ausblenden
      arc.style.display = off || !hasTarget ? "none" : "";
    }
    const [hx, hy] = this._pzPoint(frac);
    const handle = dial.querySelector(".pz-handle");
    handle.setAttribute("transform", `translate(${hx} ${hy})`);
    handle.style.display = off || !hasTarget ? "none" : "";

    const cur = parseFloat(a.current_temperature);
    const curDot = dial.querySelector(".pz-cur");
    if (Number.isFinite(cur)) {
      const [cx, cy] = this._pzPoint(Math.min(1, Math.max(0, (cur - min) / (max - min))));
      curDot.setAttribute("cx", cx);
      curDot.setAttribute("cy", cy);
      curDot.style.display = "";
    } else {
      curDot.style.display = "none";
    }

    // Status oder Countdown der Fensterabschaltung
    const status = dial.querySelector(".pz-status");
    const cd = this._dialCd;
    let label;
    let icon;
    if (cd) {
      label = cd.until ? fmtCountdown(cd.label, cd.until) : cd.label;
      icon = cd.icon;
      status.dataset.tone = cd.open ? "warn" : "ok";
    } else {
      status.dataset.tone = heating ? "heat" : "";
      if (off) {
        // „Aus“ steht groß in der Mitte; nur „nicht verfügbar“ als Status zeigen
        label = st && st.state !== "off" ? (hass.localize?.("state.default.unavailable") || st.state) : "";
        icon = label ? "mdi:lan-disconnect" : "";
      } else {
        try {
          label = action && typeof hass.formatEntityAttributeValue === "function" ? hass.formatEntityAttributeValue(st, "hvac_action") : "";
        } catch (e) {
          label = "";
        }
        if (!label) label = heating ? tr.dial.heating : tr.dial.idle;
        icon = heating ? "mdi:fire" : "mdi:sleep";
      }
    }
    status.hidden = !label;
    status.querySelector("span").textContent = label;
    status.querySelector("ha-icon").setAttribute("icon", icon || "mdi:information-outline");

    const unavailable = !st || st.state === "unavailable" || st.state === "unknown";
    dial.querySelector(".pz-num").textContent = unavailable ? "–" : off ? tr.dial.off : hasTarget ? this._pzFormat(target, step, hass) : "–";
    dial.querySelector(".pz-unit").textContent = off || !hasTarget ? "" : unit;
    const curRow = dial.querySelector(".pz-current");
    curRow.hidden = !Number.isFinite(cur);
    curRow.querySelector("span").textContent = Number.isFinite(cur) ? `${this._pzFormat(cur, 0.1, hass)} ${unit}` : "";

    const floorRow = dial.querySelector(".pz-floor");
    const fid = this._pzFloor;
    const fs = fid ? hass.states[fid] : null;
    floorRow.hidden = !fs;
    if (fs) {
      const num = parseFloat(fs.state);
      const fu = fs.attributes.unit_of_measurement || unit;
      floorRow.querySelector("span").textContent = isNaN(num) ? fs.state : `${this._pzFormat(num, 0.1, hass)} ${fu}`;
      floorRow.title = fs.attributes.friendly_name || fid;
    }
    const canStep = !off && hasTarget;
    dial.querySelector(".pz-minus").disabled = !canStep || target <= min;
    dial.querySelector(".pz-plus").disabled = !canStep || target >= max;
  }

  _pzSetTarget(value, sendNow) {
    const hass = this._hass;
    const st = hass?.states?.[this.config.entity];
    if (!st || st.state === "off") return;
    const { min, max, step } = this._pzLimits(st);
    const v = Math.min(max, Math.max(min, Math.round(value / step) * step));
    this._pzPending = Math.round(v * 100) / 100;
    this._pzPendingUntil = Date.now() + 8000;
    this._updatePrismDial(hass);
    clearTimeout(this._pzSendTimer);
    this._pzSendTimer = null;
    const send = () => {
      this._pzSendTimer = null;
      const real = parseFloat(this._hass?.states?.[this.config.entity]?.attributes?.temperature);
      if (Number.isFinite(real) && Math.abs(real - this._pzPending) < 0.01) return;
      this._pzPendingUntil = Date.now() + 8000;
      this._hass.callService("climate", "set_temperature", { entity_id: this.config.entity, temperature: this._pzPending });
    };
    if (sendNow) send();
    else this._pzSendTimer = setTimeout(send, 900);
  }

  _bindPrismDial() {
    const dial = this._pzDial;
    const svg = dial.querySelector("svg");
    const valueAt = (ev) => {
      const r = svg.getBoundingClientRect();
      const x = ((ev.clientX - r.left) / r.width) * 300 - 150;
      const y = ((ev.clientY - r.top) / r.height) * 300 - 150;
      const dist = Math.hypot(x, y);
      let rel = ((Math.atan2(y, x) * 180) / Math.PI - 135 + 720) % 360;
      if (rel > 270) rel = rel > 315 ? 0 : 270;
      const st = this._hass?.states?.[this.config.entity];
      const { min, max } = this._pzLimits(st);
      return { dist, value: min + (rel / 270) * (max - min) };
    };
    svg.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      const st = this._hass?.states?.[this.config.entity];
      if (!st || st.state === "off") return;
      const { dist, value } = valueAt(ev);
      if (dist < PZ_R - 38 || dist > PZ_R + 30) return;
      ev.preventDefault();
      svg.setPointerCapture?.(ev.pointerId);
      this._pzDragging = true;
      dial.classList.add("dragging");
      this._pzSetTarget(value, false);
      clearTimeout(this._pzSendTimer);
      this._pzSendTimer = null;
    });
    svg.addEventListener("pointermove", (ev) => {
      if (!this._pzDragging) return;
      this._pzSetTarget(valueAt(ev).value, false);
      clearTimeout(this._pzSendTimer);
      this._pzSendTimer = null;
    });
    const end = () => {
      if (!this._pzDragging) return;
      this._pzDragging = false;
      dial.classList.remove("dragging");
      if (this._pzPending != null) this._pzSetTarget(this._pzPending, true);
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => svg.addEventListener(n, end));

    const stepBy = (dir) => {
      const st = this._hass?.states?.[this.config.entity];
      const { step } = this._pzLimits(st);
      const base = this._pzShownTarget(st);
      if (!Number.isFinite(base)) return;
      this._pzSetTarget(base + dir * step, false);
    };
    dial.querySelector(".pz-minus").addEventListener("click", () => stepBy(-1));
    dial.querySelector(".pz-plus").addEventListener("click", () => stepBy(1));

    const more = (detail) => {
      const e = new Event("hass-more-info", { bubbles: true, composed: true });
      e.detail = detail;
      this.dispatchEvent(e);
    };
    // Chevron oben rechts klappt den Zeitplan auf/zu
    dial.querySelector(".pz-more").addEventListener("click", () => this._toggleScheduleCollapsed());
    dial.querySelector(".pz-icon").addEventListener("click", () => more({ entityId: this.config.entity }));
    // Langer Druck in der Mitte wie bisher: Ziel -> Verlauf, Boden -> Bodensensor, sonst Details
    const knob = dial.querySelector(".pz-knob");
    let timer = null;
    let sx = 0;
    let sy = 0;
    const cancel = () => {
      clearTimeout(timer);
      timer = null;
    };
    const targetOf = (ev) => {
      const el = ev.composedPath().find((n) => n instanceof Element && n.dataset?.more);
      const kind = el?.dataset.more || "climate";
      if (kind === "history") return { entityId: this.config.entity, view: "history" };
      if (kind === "floor" && this._pzFloor) return { entityId: this._pzFloor };
      return { entityId: this.config.entity };
    };
    knob.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      sx = ev.clientX;
      sy = ev.clientY;
      cancel();
      const detail = targetOf(ev);
      timer = setTimeout(() => {
        timer = null;
        more(detail);
      }, 500);
    });
    knob.addEventListener("pointermove", (ev) => {
      if (timer && (Math.abs(ev.clientX - sx) > 10 || Math.abs(ev.clientY - sy) > 10)) cancel();
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((n) => knob.addEventListener(n, cancel));
    knob.addEventListener("contextmenu", (ev) => ev.preventDefault());
  }

  _resyncDial() {
    if (this._pzDial) {
      // eigene Eingabe verwerfen und wieder den Zustand des Thermostats zeigen
      clearTimeout(this._pzSendTimer);
      this._pzSendTimer = null;
      this._pzPending = null;
      this._updatePrismDial(this._hass);
      return;
    }
    clearTimeout(this._resyncTimer);
    this._resyncTimer = setTimeout(() => {
      const card = this._thermostatCard;
      const hass = this._guarded;
      const st = hass?.states?.[this.config.entity];
      if (!card || !st) return;
      card.hass = { ...hass, states: { ...hass.states, [this.config.entity]: { ...st } } };
    }, 400);
  }

  // Temperatur des aktuellen Zeitfensters laut Zeitplan (Bezug für ±X), sonst null
  _planTempNow(hass) {
    const resolved = this._resolveEntities(hass);
    const bridge = this._profileState(hass, resolved);
    const sel = resolved.scheduleSelect ? hass.states[resolved.scheduleSelect] : null;
    const mode = bridge?.scheduleMode || sel?.state;
    const plan = mode ? this._weekPlan(hass, resolved, mode) : null;
    if (!plan || !plan.some((d) => d.length)) return null;
    const now = new Date();
    const custom = String(mode) === "custom" ? this._customState() : null;
    const today = custom?.today ?? (now.getDay() + 6) % 7;
    const nowMin = now.getHours() * 60 + now.getMinutes();
    for (let back = 0; back < 7; back++) {
      const day = plan[(today - back + 7) % 7] || [];
      const cands = back === 0 ? day.filter((s) => s[0] <= nowMin) : day;
      if (cands.length) return cands[cands.length - 1][1];
    }
    return null;
  }

  _checkCall(rule, domain, service, data) {
    const hass = this._rawHass;
    const tr = t(hass).rs;
    const ids = [].concat(data.entity_id || []);
    const blocked = { block: true, message: this._restrictMessage() };
    if (rule.mode === "profile") {
      const ps = this._ps || this._profileState(hass, this._resolveEntities(hass));
      if (domain === "ezaiot_bridge" && service === "select_profile") return {};
      if (domain === "select" && service === "select_option" && ps && ids.length === 1 && ids[0] === ps.id) return {};
      return blocked;
    }
    if (rule.mode === "range") {
      const temp = parseFloat(data.temperature);
      const isOwn = ids.length === 1 && ids[0] === this.config.entity;
      if (domain !== "climate" || service !== "set_temperature" || !isOwn || isNaN(temp)
        || data.target_temp_low !== undefined || data.target_temp_high !== undefined || data.hvac_mode !== undefined) {
        return blocked;
      }
      const base = this._planTempNow(hass);
      if (base === null || base === undefined || isNaN(base)) return { block: true, message: tr.no_base };
      const lo = base - rule.range;
      const hi = base + rule.range;
      if (temp >= lo - 1e-6 && temp <= hi + 1e-6) return {};
      const clamped = Math.round(Math.min(hi, Math.max(lo, temp)) * 10) / 10;
      return {
        data: { ...data, temperature: clamped },
        message: fmt(tr.clamped, { t: fmtNum(clamped, hass), lo: fmtNum(lo, hass), hi: fmtNum(hi, hass) }),
      };
    }
    return blocked;
  }

  _resolveEntities(hass) {
    const climateId = this.config.entity;
    const climateObj = hass.states ? hass.states[climateId] : null;
    const baseName = climateId.replace(/^climate\./, "");
    const cleanBase = baseName.replace(/_heizung(_\d+)?$/, "");

    const entityReg = hass.entities || {};
    const deviceReg = hass.devices || {};
    const climateDeviceId = entityReg[climateId]?.device_id || null;
    const climateDevice = climateDeviceId ? deviceReg[climateDeviceId] : null;
    const climateAreaId =
      climateDevice?.area_id || entityReg[climateId]?.area_id || null;

    const allIds = Object.keys(hass.states || {});

    const sameDeviceIds = climateDeviceId
      ? allIds.filter((id) => entityReg[id]?.device_id === climateDeviceId)
      : [];

    const sameAreaIds = climateAreaId
      ? allIds.filter((id) => {
          const reg = entityReg[id];
          const devArea = reg?.device_id ? deviceReg[reg.device_id]?.area_id : null;
          return (
            (reg?.area_id === climateAreaId || devArea === climateAreaId) &&
            (id.includes(cleanBase) || id.includes(baseName))
          );
        })
      : [];

    const nameMatchIds = allIds.filter(
      (id) => id.includes(baseName) || id.includes(cleanBase)
    );

    const candidateIds = Array.from(
      new Set([...sameDeviceIds, ...sameAreaIds, ...nameMatchIds, ...allIds])
    );

    const findEntity = (domain, prefixes, patterns, excludeFn = null) => {
      const domainCands = candidateIds.filter(
        (id) => id.startsWith(`${domain}.`) && (!excludeFn || !excludeFn(id))
      );

      for (const pfx of prefixes) {
        for (const pat of patterns) {
          const exact = domainCands.find((id) => id === `${domain}.${pfx}_${pat}`);
          if (exact) return exact;
        }
      }
      for (const pfx of prefixes) {
        for (const pat of patterns) {
          const hit = domainCands.find(
            (id) => id.includes(`${pfx}_${pat}`) || id.includes(pat)
          );
          if (hit) return hit;
        }
      }
      return null;
    };

    const prefixes = Array.from(new Set([baseName, cleanBase].filter(Boolean)));

    // Sprachunabhängige Erkennung über die Entitäts-Registry (platform + translation_key).
    // Die Bridge verknüpft ihr Gerät über das Attribut "climate_entity" am
    // Speichern-Button mit dem Thermostat; die Namen/IDs können je nach Sprache abweichen.
    const bridgeLinkId = allIds.find(
      (id) =>
        id.startsWith("button.") &&
        entityReg[id]?.platform === "ezaiot_bridge" &&
        hass.states[id]?.attributes?.climate_entity === climateId
    );
    const bridgeDeviceId = bridgeLinkId ? entityReg[bridgeLinkId]?.device_id : null;
    const bridgeIds = bridgeDeviceId
      ? allIds.filter((id) => entityReg[id]?.device_id === bridgeDeviceId)
      : [];
    const byBridgeKey = (key) =>
      bridgeIds.find((id) => entityReg[id]?.translation_key === key) || null;
    // tuya_local-Entitäten am selben Gerät wie das Thermostat
    const byDeviceKey = (domain, keys) =>
      sameDeviceIds.find(
        (id) => id.startsWith(`${domain}.`) && keys.includes(entityReg[id]?.translation_key)
      ) || null;

    const floorSensor =
      this.config.floor_sensor ||
      byDeviceKey("sensor", ["floor_temperature"]) ||
      findEntity("sensor", prefixes, [
        "bodentemperatur",
        "floor_temperature",
        "floor_temp",
      ]);

    // In _resolveEntities(hass) gezielt den Zeitplan-Modus-Select anhand der Optionen/ID finden:
    const selectCandidates = candidateIds.filter(
      (id) => id.startsWith("select.") && !/_(1|2|3|4|5|6|7|8)_(1|2)(_|$)/.test(id)
    );
    
    const scheduleSelect =
      this.config.schedule_select ||
      byDeviceKey("select", ["schedule"]) ||
      selectCandidates.find((id) => {
        const opts = hass.states[id]?.attributes?.options || [];
        return (
          opts.includes("Woche+Wochenende") ||
          opts.includes("Mo.-Sa.+So.") ||
          opts.includes("täglich") ||
          opts.includes("5_2") ||
          opts.includes("6_1")
        );
      }) ||
      findEntity(
        "select",
        prefixes,
        ["schedule", "zeitplan_modus", "program", "mode", "zeitplan"],
        (id) => /_(1|2|3|4|5|6|7|8)_(1|2)(_|$)/.test(id)
      );

    const frostSwitchId =
      this.config.frost_switch ||
      byDeviceKey("switch", ["anti_frost", "frost_protection"]) ||
      findEntity("switch", prefixes, [
        "frostschutz",
        "frost_protection",
        "frost",
      ]);

    // Kindersicherung: tuya_local legt sie beim R9Lite als lock-Entität an
    // (translation_key child_lock), ältere Definitionen ggf. als switch.
    const lockPatterns = ["kindersicherung", "tastensperre", "child_lock"];
    const lockSwitchId =
      (this.config.lock_entity || "").toLowerCase() ||
      (this.config.lock_switch || "").toLowerCase() ||
      byDeviceKey("lock", ["child_lock"]) ||
      sameDeviceIds.find((id) => id.startsWith("lock.")) ||
      findEntity("lock", prefixes, lockPatterns) ||
      findEntity("switch", prefixes, [...lockPatterns, "lock"]);

    const slots = SLOT_META.map((meta, idx) => {
      const n = idx + 1;
      const timeId = byBridgeKey(`${meta.key}_time`) || findEntity("time", prefixes, [
        `zeitplan_${meta.timePrefix}_${meta.key}_zeit`,
        `zeitplan_${meta.timePrefix}_${meta.key}_time`,
        `${meta.key}_zeit`,
        `${meta.key}_time`,
        `${meta.key}`,
        `slot_${n}_time`,
      ]);

      const tempId = byBridgeKey(`${meta.key}_temperature`) || findEntity("number", prefixes, [
        `zeitplan_${meta.tempPrefix}_${meta.key}_temperatur`,
        `zeitplan_${meta.tempPrefix}_${meta.key}_temp`,
        `zeitplan_${meta.tempPrefix}_${meta.key}_temperature`,
        `${meta.key}_temperatur`,
        `${meta.key}_temp`,
        `${meta.key}_temperature`,
        `slot_${n}_temperature`,
        `slot_${n}_temp`,
      ]);

      return {
        ...meta,
        label: t(hass).slots[meta.key] || meta.defaultLabel,
        timeId,
        tempId,
      };
    });

    const dimStartId = byBridgeKey("dim_start") || findEntity("time", prefixes, [
      "displaydimmung_start",
      "dimmung_start",
      "dim_start",
      "display_dimmung_start",
    ]);

    const dimEndId = byBridgeKey("dim_end") || findEntity("time", prefixes, [
      "displaydimmung_ende",
      "dimmung_ende",
      "dim_end",
      "display_dimmung_ende",
    ]);

    const autoDimId = byBridgeKey("auto_dim") || findEntity("switch", prefixes, [
      "auto_dimmung",
      "auto_dim",
      "automatische_dimmung",
    ]);

    const brightnessId = byBridgeKey("brightness") || findEntity("number", prefixes, [
      "display_helligkeit",
      "helligkeit",
      "brightness",
    ]);

    const sendScheduleBtn = byBridgeKey("save_schedule") || findEntity("button", prefixes, [
      "zeitplan_speichern",
      "zeitplan_senden",
      "send_schedule",
    ]);

    const sendDisplayBtn = byBridgeKey("save_display") || findEntity("button", prefixes, [
      "display_speichern",
      "dimmung_speichern",
      "9_speichern",
      "speichern",
      "display_senden",
      "send_display",
    ]);

    const profileSelect =
      byBridgeKey("profile") ||
      allIds.find(
        (id) =>
          id.startsWith("select.") &&
          hass.states[id]?.attributes?.climate_entity === climateId &&
          Array.isArray(hass.states[id]?.attributes?.profiles)
      ) ||
      null;

    return {
      climateId,
      climateObj,
      baseName,
      profileSelect,
      floorSensor,
      scheduleSelect,
      frostSwitchId,
      lockSwitchId,
      slots,
      dimStartId,
      dimEndId,
      autoDimId,
      brightnessId,
      sendScheduleBtn,
      sendDisplayBtn,
      displayOffId: byBridgeKey("display_always_off"),
      boostDurId: byBridgeKey("boost_duration"),
      boostTempId: byBridgeKey("boost_temperature"),
      guardSwitch: byBridgeKey("contact_guard"),
    };
  }

  _buildDOM(hass, resolved) {
    const titleBase = (
      this.config.name ||
      resolved.climateObj?.attributes?.friendly_name ||
      resolved.baseName
    ).replace(/\s*(Heizung|Heating|Thermostat)$/i, "");
    const tr = t(hass);

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        ha-card {
          background: var(--ha-card-background, var(--card-background-color, #1c1c1c));
          border-radius: var(--ha-card-border-radius, 12px);
          padding: 12px;
          color: var(--primary-text-color);
          font-family: var(--ha-font-family-body, var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, "Noto Sans", sans-serif)));
          -webkit-font-smoothing: antialiased;
        }
        .thermostat-wrap {
          margin-bottom: 8px;
        }
        .thermostat-wrap ha-card {
          box-shadow: none;
          border: none;
          padding: 0;
          background: transparent;
        }
        .chip-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
          gap: 6px;
          margin-bottom: 8px;
        }
        .info-chip {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 6px 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: var(--secondary-text-color);
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.06);
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
          touch-action: manipulation;
        }
        .info-chip ha-icon {
          --mdc-icon-size: 16px;
          margin-bottom: 2px;
          color: var(--primary-text-color);
        }
        .info-chip.open ha-icon {
          color: #ff9800;
        }
        .info-chip span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
          font-weight: 500;
          color: var(--primary-text-color);
        }

        .mode-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 6px;
          margin-bottom: 12px;
        }
        .profile-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin: -6px 0 12px;
        }
        .profile-row:empty {
          display: none;
        }
        .hub-row {
          display: flex;
          margin: 2px 0 12px;
        }
        .hub-row[hidden],
        ha-card.restricted .hub-row {
          display: none;
        }
        .hub-btn .hub-open {
          --mdc-icon-size: 14px;
          opacity: 0.6;
        }
        ha-card.prism .hub-btn > ha-icon:first-child {
          color: var(--pz-blue-ink);
        }
        .pf-btn {
          flex: 1 1 0;
          min-width: 64px;
          height: 36px;
          border: none;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          color: var(--primary-text-color);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 0 8px;
          font-size: 12px;
          font-family: inherit;
          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
          touch-action: manipulation;
          overflow: hidden;
        }
        .pf-btn span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pf-btn ha-icon {
          --mdc-icon-size: 16px;
          flex: none;
        }
        .pf-btn.add {
          flex: 0 0 36px;
          min-width: 36px;
          padding: 0;
        }
        .pf-btn.active {
          background: #43a047;
          color: #fff;
        }
        .pf-btn.vac-active {
          background: #3b7ddd;
          color: #fff;
        }
        .pf-btn.boost-active {
          background: #ef6c00;
          color: #fff;
        }
        .profile-panel {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 10px 12px;
          margin: -4px 0 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 13px;
        }
        .profile-panel[hidden] {
          display: none;
        }
        .profile-panel .pp-title {
          font-weight: 600;
        }
        .profile-panel .pp-hint {
          color: var(--secondary-text-color);
          font-size: 12px;
        }
        .profile-panel .pp-row {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }
        .profile-panel .pp-row label {
          min-width: 52px;
          color: var(--secondary-text-color);
        }
        .profile-panel input,
        .profile-panel select {
          flex: 1 1 120px;
          min-width: 0;
          height: 34px;
          padding: 0 8px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.06);
          color: var(--primary-text-color);
          font: inherit;
          color-scheme: dark light;
        }
        .profile-panel .pp-actions {
          display: flex;
          gap: 8px;
          justify-content: flex-end;
          flex-wrap: wrap;
        }
        .profile-panel button {
          height: 34px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.08);
          color: var(--primary-text-color);
          font: inherit;
          cursor: pointer;
        }
        .profile-panel button.primary {
          background: #43a047;
          border-color: #43a047;
          color: #fff;
        }
        .profile-panel button.danger {
          background: #c62828;
          border-color: #c62828;
          color: #fff;
        }
        .profile-panel .pp-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .profile-panel .pp-item {
          display: flex;
          gap: 6px;
          align-items: center;
        }
        .profile-panel .pp-item .pp-apply {
          flex: 1 1 auto;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: flex-start;
          text-align: left;
        }
        .profile-panel .pp-item .pp-apply span {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .profile-panel .pp-item.active .pp-apply {
          background: #43a047;
          border-color: #43a047;
          color: #fff;
        }
        .profile-panel .pp-item .pp-icon {
          flex: 0 0 34px;
          width: 34px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .profile-panel ha-icon {
          --mdc-icon-size: 18px;
        }
        .profile-panel .pp-ok {
          color: #66bb6a;
          font-size: 12px;
        }
        .profile-panel .pp-ok:empty,
        .profile-panel .pp-error:empty {
          display: none;
        }
        .profile-panel .pp-error {
          color: #ef5350;
          font-size: 12px;
        }
        /* Profil-Button + Liste */
        .pf-btn.wide {
          flex: 2 1 0;
          justify-content: flex-start;
        }
        .pf-btn.wide span {
          flex: 1 1 auto;
          text-align: left;
        }
        .pf-btn .chev {
          transition: transform 0.2s;
        }
        .pf-btn.open .chev {
          transform: rotate(180deg);
        }
        .profile-panel .pp-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .profile-panel button.pp-item {
          width: 100%;
          height: 44px;
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: flex-start;
          text-align: left;
          padding: 0 12px;
          font-size: 14px;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
          touch-action: manipulation;
        }
        .profile-panel button.pp-item ha-icon {
          --mdc-icon-size: 20px;
          flex: none;
        }
        .profile-panel .pp-name {
          flex: 1 1 auto;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .profile-panel .pp-period {
          color: var(--secondary-text-color);
        }
        .profile-panel button.pp-item.active {
          background: #43a047;
          border-color: #43a047;
          color: #fff;
        }
        .profile-panel button.pp-item.active .pp-period {
          color: rgba(255, 255, 255, 0.85);
        }
        .profile-panel .pp-tag {
          flex: none;
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 10px;
          background: #3b7ddd;
          color: #fff;
        }
        .profile-panel button.pp-item.add {
          border-style: dashed;
          color: var(--secondary-text-color);
        }
        .profile-panel .pp-edit {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 10px;
          margin: -2px 0 4px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
        }
        .profile-panel .pp-edit .pp-row label {
          min-width: 86px;
        }
        .profile-panel .pp-icon {
          flex: 0 0 34px;
          width: 34px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .profile-panel .pp-actions button ha-icon,
        .profile-panel .pp-icon ha-icon {
          --mdc-icon-size: 18px;
        }
        .profile-panel .pp-error:empty {
          display: none;
        }
        .mode-btn {
          background: rgba(255, 255, 255, 0.06);
          border: none;
          border-radius: 8px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-text-color);
          cursor: pointer;
          transition: background 0.2s;
        }
        .mode-btn[data-mode="auto"] {
          -webkit-touch-callout: none;
          -webkit-user-select: none;
          user-select: none;
          touch-action: manipulation;
        }
        .schedule-panel {
          display: grid;
          grid-template-rows: 1fr;
          transition: grid-template-rows 0.25s ease, opacity 0.25s ease;
        }
        .schedule-panel > .schedule-panel-inner {
          overflow: hidden;
          min-height: 0;
        }
        .schedule-panel.collapsed {
          grid-template-rows: 0fr;
          opacity: 0;
        }
        .mode-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }
        .mode-btn.active-blue {
          background: #3b7ddd;
          color: #fff;
        }
        .mode-btn.active-green {
          background: #43a047;
          color: #fff;
        }
        .mode-btn.active-orange {
          background: #ef6c00;
          color: #fff;
        }
        .mode-btn.active-red {
          background: #c62828;
          color: #fff;
        }

        .blue-divider {
          height: 1px;
          background: #2b6cb0;
          margin: 12px 0;
          opacity: 0.85;
        }

        /* Größere Abschnittsüberschrift */
        .section-header {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 4px 10px;
          color: var(--ez-text, #4da3ff);
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 14px;
        }
        .profile-badge {
          margin-left: auto;
          font-size: 13px;
          font-weight: 500;
          color: var(--secondary-text-color);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
        .section-header ha-icon {
          --mdc-icon-size: 24px;
          color: var(--ez-icon, #4da3ff);
        }
        /* eigene Symbolfarbe: alle Symbole ohne Statusfarbe */
        ha-card.ez-ic .mode-btn:not([class*="active"]) ha-icon,
        ha-card.ez-ic .pf-btn:not(.active):not(.open):not(.boost-active):not(.vac-active):not([data-kind="boost"]) ha-icon,
        ha-card.ez-ic .slot-label ha-icon,
        ha-card.ez-ic .dim-left ha-icon,
        ha-card.ez-ic .hub-btn ha-icon {
          color: var(--ez-icon);
        }
        
        .select-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
          font-size: 16px;
          font-weight: 500;
        }
        .week-graph {
          margin: -6px 0 14px;
        }
        .week-graph[hidden] {
          display: none;
        }
        .week-graph.in-schedule {
          margin: 0 0 16px;
        }
        .week-graph .wg-head {
          display: flex;
          flex-wrap: wrap;
          gap: 0 12px;
          justify-content: space-between;
          font-size: 12px;
          opacity: 0.7;
          margin-bottom: 4px;
        }
        .week-graph svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .week-graph .wg-row.tap {
          cursor: pointer;
        }
        .week-graph .wg-row.tap:hover .wg-day {
          fill: var(--primary-color, #03a9f4);
        }
        .custom-box {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin: -6px 0 16px;
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.05);
          font-size: 13px;
        }
        .custom-box[hidden] {
          display: none;
        }
        .custom-box .cm-days {
          display: flex;
          gap: 4px;
        }
        .custom-box .cm-day {
          flex: 1 1 0;
          height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.06);
          color: var(--primary-text-color);
          font: inherit;
          cursor: pointer;
          padding: 0;
        }
        .custom-box .cm-day.today {
          box-shadow: inset 0 -3px 0 #43a047;
        }
        .custom-box .cm-btn {
          height: 32px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.08);
          color: var(--primary-text-color);
          font: inherit;
          cursor: pointer;
        }
        .custom-box .cm-btn.primary {
          background: #43a047;
          border-color: #43a047;
          color: #fff;
        }
        .custom-box .cm-editing {
          font-weight: 600;
          color: #ef6c00;
        }
        .custom-box .cm-day.on {
          background: #ef6c00;
          border-color: #ef6c00;
          color: #fff;
        }
        .custom-box .cm-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .custom-box .cm-label {
          color: var(--secondary-text-color);
        }
        .custom-box input[type="time"] {
          height: 32px;
          padding: 0 8px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.06);
          color: var(--primary-text-color);
          font: inherit;
          color-scheme: dark light;
        }
        .custom-box .cm-status {
          font-weight: 500;
        }
        .custom-box .cm-statusrow {
          align-items: center;
          gap: 8px;
        }
        .custom-box .cm-statusrow .cm-status {
          flex: 1 1 auto;
          min-width: 0;
        }
        .custom-box .cm-send {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
        }
        .custom-box .cm-send ha-icon {
          --mdc-icon-size: 16px;
          color: var(--ez-icon, var(--primary-color));
        }
        .custom-box .cm-send:disabled {
          opacity: 0.5;
          cursor: default;
        }
        .custom-box .cm-hint {
          color: var(--secondary-text-color);
          font-size: 12px;
        }
        .select-row select {
          flex: 1;
          max-width: 210px;
          background: rgba(255, 255, 255, 0.07);
          color: var(--primary-text-color);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 15px;
          outline: none;
        }

        .boost-row .stepper .val {
          white-space: nowrap;
        }
        .slot-row {
          display: grid;
          grid-template-columns: 92px 1fr 122px;
          align-items: center;
          gap: 8px;
          padding: 9px 0;
        }

        /* Größere Slot-Icons und Beschriftungen */
        .slot-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          font-size: 13px;
          font-weight: 500;
          color: var(--primary-text-color);
          gap: 4px;
        }
        .slot-label ha-icon {
          --mdc-icon-size: 25px;
          color: var(--secondary-text-color);
        }

        .time-box {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }
        .time-box input[type="time"] {
          box-sizing: border-box;
          width: 100%;
          max-width: 132px;
          min-width: 0;
          height: 34px;
          padding: 0 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: var(--primary-text-color);
          font: inherit;
          font-size: 14px;
          color-scheme: dark light;
          outline: none;
        }
        .time-box input[type="time"]:focus {
          border-color: #4da3ff;
        }
        .time-box input[type="time"]:disabled {
          opacity: 0.45;
        }
        .dim-times .time-box {
          flex: 1 1 0;
          min-width: 0;
        }
        .dim-off {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          transition: background 0.25s, border-color 0.25s;
        }
        .dim-off:hover {
          background: rgba(255, 255, 255, 0.07);
        }
        .dim-off input {
          position: absolute;
          opacity: 0;
          width: 1px;
          height: 1px;
          pointer-events: none;
        }
        .dim-off .toggle-btn {
          flex: none;
        }
        .dim-off input:checked + .toggle-btn {
          background: #4da3ff;
        }
        .dim-off input:checked + .toggle-btn .toggle-knob {
          transform: translateX(22px);
        }
        .dim-off-icon {
          flex: none;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.08);
          color: var(--secondary-text-color);
          transition: background 0.25s, color 0.25s;
          --mdc-icon-size: 18px;
        }
        .dim-off-text {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .dim-off-title {
          font-size: 14px;
          font-weight: 500;
        }
        .dim-off-sub {
          font-size: 11px;
          line-height: 1.3;
          color: var(--secondary-text-color);
        }
        .dim-off-sub.on,
        .dim-grid.always-off .dim-off-sub.off {
          display: none;
        }
        .dim-grid.always-off .dim-off-sub.on {
          display: block;
        }
        .dim-grid.always-off .dim-off {
          border-color: rgba(77, 163, 255, 0.6);
          background: rgba(77, 163, 255, 0.12);
        }
        .dim-grid.always-off .dim-off-icon {
          background: #4da3ff;
          color: #fff;
        }
        /* Zeiten und Regler klappen weg, solange das Display immer aus ist */
        .dim-edit {
          display: grid;
          grid-template-rows: 1fr;
          transition: grid-template-rows 0.3s ease, opacity 0.3s ease;
        }
        .dim-edit-inner {
          min-height: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .dim-grid.always-off .dim-edit {
          grid-template-rows: 0fr;
          opacity: 0;
          pointer-events: none;
          margin-top: -10px;
        }
        .dim-grid.always-off .dim-left ha-icon {
          color: var(--secondary-text-color);
        }

        .stepper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 8px;
          height: 34px;
          padding: 0 4px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .stepper button {
          background: transparent;
          border: none;
          color: var(--secondary-text-color);
          font-size: 18px;
          width: 28px;
          height: 28px;
          cursor: pointer;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stepper button:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--primary-text-color);
        }
        .stepper span {
          font-size: 12px;
          font-weight: 500;
          color: var(--primary-text-color);
        }

        .dim-grid {
          display: grid;
          grid-template-columns: 92px 1fr;
          gap: 10px;
          align-items: center;
          padding: 4px 0;
        }
        .dim-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          font-size: 13px;
          font-weight: 500;
          gap: 4px;
        }
        .dim-left ha-icon {
          --mdc-icon-size: 25px;
          color: var(--ez-icon, #4da3ff);
        }
        .dim-right {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .dim-times {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .dim-controls {
          display: grid;
          grid-template-columns: 1fr 122px;
          gap: 10px;
          align-items: center;
          text-align: center;
        }
        .dim-sub-label {
          font-size: 11px;
          color: var(--secondary-text-color);
          margin-bottom: 4px;
        }

        .switch-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .toggle-btn {
          width: 48px;
          height: 26px;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.15);
          position: relative;
          cursor: pointer;
          transition: background 0.2s;
        }
        .toggle-btn.on {
          background: #4da3ff;
        }
        .toggle-knob {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #fff;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.2s;
        }
        .toggle-btn.on .toggle-knob {
          transform: translateX(22px);
        }

        .footer-row {
          display: flex;
          justify-content: flex-end;
          margin-top: 8px;
        }
        .save-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--primary-text-color);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          padding: 8px 14px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .save-btn:hover {
          background: rgba(77, 163, 255, 0.22);
          border-color: #4da3ff;
        }
        .save-btn:active {
          transform: scale(0.97);
        }
        .save-btn ha-icon {
          --mdc-icon-size: 17px;
        }
        /* Einschränkung pro Benutzer: Zeitplan weg, Modus-Buttons nur als Anzeige */
        ha-card.restricted .schedule-panel {
          display: none;
        }
        ha-card.restricted .mode-btn {
          opacity: 0.55;
          cursor: not-allowed;
        }
        /* ---------- Beschriftung unter den Modus-Buttons ---------- */
        .mode-label {
          display: none;
        }
        ha-card.labels .mode-btn {
          flex-direction: column;
          gap: 2px;
          height: 52px;
        }
        ha-card.labels .mode-label {
          display: block;
          font-size: 10.5px;
          line-height: 1.1;
          letter-spacing: 0.2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }

        /* ---------- Design „Prism“: Glas-Look mit Neumorphismus ---------- */
        ${PZ_CARD_CSS}
        ha-card.prism {
          padding: 18px;
        }
        /* Thermostat-Kreis: leichter Schein dahinter */
        ha-card.prism .thermostat-wrap {
          border-radius: 24px;
          background: radial-gradient(closest-side, rgba(251, 146, 60, 0.1), transparent 75%);
        }
        ha-card.prism.light .thermostat-wrap {
          background: radial-gradient(closest-side, rgba(255, 255, 255, 0.9), transparent 80%);
        }
        /* eingebettete HA-Thermostat-Karte ohne eigenen Hintergrund */
        ha-card.prism .thermostat-wrap {
          --ha-card-background: transparent;
          --card-background-color: transparent;
          --ha-card-box-shadow: none;
          --ha-card-border-width: 0;
          --ha-card-border-color: transparent;
        }
        ha-card.prism.light .custom-box .cm-day.on,
        ha-card.prism.light .custom-box .cm-btn.primary {
          background: linear-gradient(135deg, #38bdf8, #0ea5e9);
        }
        ha-card.prism .custom-box .cm-editing {
          color: var(--pz-blue-ink);
        }
        /* Schildchen (Boden, Fenster, Türen) */
        /* Rahmen (eingelassen, so breit wie die Button-Reihe) mit runden Symbolen */
        ha-card.prism .chip-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-evenly;
          gap: 10px 4px;
          padding: 12px 8px 10px;
          margin-bottom: 14px;
          border-radius: 18px;
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
        }
        ha-card.prism .chip-row:empty {
          display: none;
        }
        ha-card.prism .info-chip {
          border: none;
          background: none;
          padding: 0;
          min-width: 64px;
          max-width: 104px;
          flex: 0 1 auto;
          gap: 5px;
          color: var(--pz-muted);
        }
        ha-card.prism .info-chip ha-icon,
        ha-card.prism .info-chip .pz-ci {
          --mdc-icon-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          width: 42px;
          height: 42px;
          margin: 0;
          border-radius: 50%;
          border: 1.5px solid transparent;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-text);
          transition: box-shadow 0.2s, color 0.2s, border-color 0.2s;
        }
        ha-card.prism .info-chip .pz-ci svg {
          width: 22px;
          height: 22px;
        }
        ha-card.prism .info-chip.open ha-icon,
        ha-card.prism .info-chip.open .pz-ci {
          border-color: var(--pz-accent-2);
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
          color: var(--pz-accent);
        }
        ha-card.prism .info-chip > span:not(.pz-ci) {
          font-size: 11px;
          max-width: 100%;
          line-height: 1.2;
        }
        ha-card.prism .info-chip.open > span:not(.pz-ci) {
          color: var(--pz-accent);
        }
        /* Modus-Buttons: erhaben, aktiv eingedrückt mit leuchtendem Symbol */
        ha-card.prism .mode-row {
          gap: 9px;
        }
        ha-card.prism .mode-btn {
          height: 46px;
          border-radius: 16px;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-muted);
          transition: box-shadow 0.2s, color 0.2s, background 0.2s;
        }
        ha-card.prism.labels .mode-btn {
          height: 56px;
        }
        ha-card.prism .mode-btn:hover {
          color: var(--pz-text);
        }
        ha-card.prism .mode-btn[class*="active-"] {
          --pz-c: var(--pz-accent);
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset), 0 0 0 1.5px color-mix(in srgb, var(--pz-c) 60%, transparent);
          color: var(--pz-c);
        }
        ha-card.prism .mode-btn[class*="active-"] ha-icon {
          filter: drop-shadow(0 0 6px color-mix(in srgb, var(--pz-c) 80%, transparent));
        }
        ha-card.prism .mode-btn.active-blue {
          --pz-c: var(--pz-blue);
        }
        ha-card.prism .mode-btn.active-green {
          --pz-c: var(--pz-green);
        }
        ha-card.prism .mode-btn.active-red {
          --pz-c: var(--pz-red);
        }
        /* Profil- und Boost-Buttons */
        /* Profil- und Boost-Buttons: erhaben wie die Modus-Buttons */
        ha-card.prism .pf-btn {
          height: 42px;
          border-radius: 14px;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-text);
          transition: box-shadow 0.2s, background 0.2s, color 0.2s;
        }
        ha-card.prism .pf-btn:active {
          box-shadow: var(--pz-inset);
        }
        ha-card.prism .pf-btn[data-kind="boost"] ha-icon {
          color: var(--pz-red);
        }
        ha-card.prism .pf-btn.boost-active ha-icon {
          color: #fff;
          filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.7));
        }
        ha-card.prism .pf-btn.active,
        ha-card.prism .pf-btn.open {
          color: #fff;
          background: linear-gradient(135deg, rgba(251, 146, 60, 0.42), rgba(249, 115, 22, 0.22));
          box-shadow: 0 0 14px rgba(251, 146, 60, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.18);
          outline: 1.5px solid rgba(251, 146, 60, 0.65);
        }
        ha-card.prism.light .pf-btn.active,
        ha-card.prism.light .pf-btn.open {
          color: #7c2d12;
        }
        ha-card.prism .pf-btn.boost-active {
          color: #fff;
          background: linear-gradient(135deg, rgba(248, 113, 113, 0.5), rgba(239, 68, 68, 0.25));
          box-shadow: 0 0 14px rgba(248, 113, 113, 0.4);
        }
        ha-card.prism .pf-btn.vac-active {
          color: #fff;
          background: linear-gradient(135deg, rgba(56, 189, 248, 0.45), rgba(14, 165, 233, 0.22));
          box-shadow: 0 0 14px rgba(56, 189, 248, 0.35);
        }
        ha-card.prism .profile-panel {
          border-radius: 18px;
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
          border: none;
        }
        ha-card.prism .profile-panel button.pp-item {
          border-radius: 12px;
        }
        /* Zeitplan-Bereich */
        ha-card.prism .blue-divider {
          height: 1px;
          opacity: 1;
          background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.55), transparent);
        }
        .ez-gear {
          flex: none;
          width: 34px;
          height: 34px;
          padding: 0;
          border: none;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(127, 127, 127, 0.14);
          color: var(--secondary-text-color);
          cursor: pointer;
        }
        .ez-gear[hidden] {
          display: none;
        }
        .ez-gear:hover {
          color: var(--primary-text-color);
        }
        .ez-gear ha-icon {
          --mdc-icon-size: 20px;
          color: inherit !important;
        }
        ha-card.prism .section-header {
          color: var(--pz-text);
          font-size: 18px;
        }
        ha-card.prism .section-header ha-icon {
          color: var(--pz-blue-ink);
          filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.6));
        }
        ha-card.prism .profile-badge {
          color: var(--pz-muted);
          background: none;
          border: none;
          padding: 0;
        }
        ha-card.prism .select-row select,
        ha-card.prism .custom-box input[type="time"] {
          border: none;
          border-radius: 12px;
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
          color: var(--pz-text);
        }
        ha-card.prism .week-graph,
        ha-card.prism .custom-box {
          border-radius: 18px;
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
          padding: 10px 12px;
        }
        ha-card.prism .week-graph[hidden] {
          display: none;
        }
        ha-card.prism .custom-box .cm-day,
        ha-card.prism .custom-box .cm-btn {
          border: none;
          border-radius: 10px;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-text);
        }
        ha-card.prism .custom-box .cm-day.on,
        ha-card.prism .custom-box .cm-btn.primary {
          color: #fff;
          background: linear-gradient(135deg, rgba(56, 189, 248, 0.55), rgba(14, 165, 233, 0.3));
          box-shadow: 0 0 12px rgba(56, 189, 248, 0.35);
        }
        ha-card.prism .slot-row {
          margin: 8px 0;
          padding: 8px 10px;
          border-radius: 16px;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
        }
        ha-card.prism .slot-label ha-icon {
          color: var(--pz-blue-ink);
        }
        ha-card.prism .time-box input[type="time"] {
          border: none;
          border-radius: 10px;
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
          color: var(--pz-text);
        }
        ha-card.prism .stepper button {
          border-radius: 50%;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-text);
        }
        ha-card.prism .stepper span {
          color: var(--pz-blue-ink);
          font-weight: 500;
        }
        ha-card.prism .toggle-btn,
        ha-card.prism .dim-off .toggle-btn {
          border: none;
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset);
        }
        ha-card.prism .toggle-btn.on,
        ha-card.prism .dim-off input:checked + .toggle-btn {
          background: rgba(56, 189, 248, 0.4);
          box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.35), 0 0 10px rgba(56, 189, 248, 0.35);
        }
        ha-card.prism .save-btn {
          border: none;
          border-radius: 14px;
          color: #fff;
          background: linear-gradient(135deg, #38bdf8, #0ea5e9);
          box-shadow: 0 6px 16px -4px rgba(14, 165, 233, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.25);
        }
        ha-card.prism .save-btn:hover {
          filter: brightness(1.06);
        }
        /* ---------- Prism-Drehregler ---------- */
        .pz-dial {
          position: relative;
          padding: 2px 0 6px;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
        }
        .pz-head {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          min-height: 36px;
        }
        .pz-title {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 0.2px;
          color: var(--pz-text);
          max-width: calc(100% - 104px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        /* Chevron oben rechts: erhabene runde Taste, klappt den Zeitplan auf/zu */
        .pz-more {
          position: absolute;
          right: 0;
          top: 0;
          width: 36px;
          height: 36px;
          padding: 0;
          box-sizing: border-box;
          border: 1.5px solid transparent;
          border-radius: 50%;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-muted);
          cursor: pointer;
          display: grid;
          place-items: center;
          -webkit-tap-highlight-color: transparent;
          transition: box-shadow 0.2s, color 0.2s;
        }
        .pz-more:hover {
          color: var(--pz-text);
        }
        .pz-more:active {
          box-shadow: var(--pz-inset);
        }
        .pz-more ha-icon {
          --mdc-icon-size: 20px;
          transition: transform 0.25s;
        }
        .pz-more.rot ha-icon {
          transform: rotate(180deg);
        }
        ha-card.restricted .pz-more {
          display: none;
        }
        /* rundes Thermostat-Symbol oben links (wie die Clage-Karte): erhaben, beim Heizen
           eingedrückt mit farbigem Rand */
        .pz-icon {
          position: absolute;
          left: 0;
          top: -2px;
          width: 40px;
          height: 40px;
          padding: 0;
          box-sizing: border-box;
          border: 1.5px solid transparent;
          border-radius: 50%;
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          color: var(--pz-muted);
          cursor: pointer;
          display: grid;
          place-items: center;
          -webkit-tap-highlight-color: transparent;
          transition: color 0.3s, box-shadow 0.3s, border-color 0.3s, background 0.3s;
        }
        .pz-icon ha-icon {
          --mdc-icon-size: 22px;
          display: flex;
        }
        .pz-dial.heating .pz-icon {
          color: var(--pz-tone);
          border-color: var(--pz-tone);
          background: var(--pz-inset-bg);
          box-shadow: var(--pz-inset), 0 0 8px color-mix(in srgb, var(--pz-tone) 60%, transparent);
        }
        .pz-dial.heating .pz-icon ha-icon {
          filter: drop-shadow(0 0 5px var(--pz-tone));
        }
        .pz-ring {
          position: relative;
          width: min(100%, 300px);
          aspect-ratio: 1;
          margin: 0 auto;
        }
        .pz-ring svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          touch-action: none;
          cursor: pointer;
        }
        .pz-dial.off .pz-ring svg {
          cursor: default;
        }
        /* Ring wie die Clage-Karte: heller/dunkler Rand, dunkle Bahn mit Rille, Bogen mit dunkler Kante */
        .pz-dial {
          --pz-rim-hi: rgba(0, 0, 0, 0.5);
          --pz-rim: rgba(255, 255, 255, 0.09);
          --pz-track-c: #0f1012;
          --pz-groove-sh: rgba(0, 0, 0, 0.6);
          --pz-arc-mix: #000;
          --pz-tick: rgba(255, 255, 255, 0.16);
          --pz-disc: #36373c;
          --pz-disc2: #1e1f22;
          --pz-disc-sh: rgba(0, 0, 0, 0.6);
        }
        ha-card.prism.light .pz-dial {
          --pz-rim-hi: rgba(255, 255, 255, 0.95);
          --pz-rim: rgba(0, 0, 0, 0.1);
          --pz-track-c: #e2e4e8;
          --pz-groove-sh: rgba(0, 0, 0, 0.1);
          --pz-arc-mix: #fff;
          --pz-tick: rgba(30, 40, 60, 0.18);
          --pz-disc: #ffffff;
          --pz-disc2: #e9ebee;
          --pz-disc-sh: rgba(0, 0, 0, 0.16);
        }
        .pz-rim-hi,
        .pz-rim,
        .pz-track,
        .pz-track-groove,
        .pz-arc-edge,
        .pz-arc {
          fill: none;
          stroke-linecap: round;
        }
        .pz-rim-hi {
          stroke: var(--pz-rim-hi);
          stroke-width: 33;
        }
        .pz-rim {
          stroke: var(--pz-rim);
          stroke-width: 33;
        }
        .pz-track {
          stroke: var(--pz-track-c);
          stroke-width: 29;
        }
        .pz-track-groove {
          stroke: url(#pz-groove);
          stroke-width: 29;
        }
        .pz-arc-edge {
          stroke: rgba(0, 0, 0, 0.3);
          stroke-width: 21;
        }
        .pz-ticks line {
          stroke: var(--pz-tick);
          stroke-width: 1;
        }
        /* Farbe des Bogens, flach und ohne Schein: Leerlauf Grün, Heizen Orange */
        .pz-dial {
          --pz-tone: #22c55e;
        }
        .pz-dial.heating {
          --pz-tone: #f97316;
        }
        .pz-arc {
          stroke: var(--pz-tone);
          stroke: color-mix(in srgb, var(--pz-tone) 78%, var(--pz-arc-mix));
          stroke-width: 18;
          transition: stroke-dasharray 0.25s ease, stroke 0.4s;
        }
        .pz-dial.dragging .pz-arc,
        .pz-dial.dragging .pz-arc-edge {
          transition: none;
        }
        .pz-cur {
          fill: var(--pz-text);
          opacity: 0.85;
        }
        .pz-handle {
          transition: transform 0.25s ease;
        }
        .pz-dial.dragging .pz-handle {
          transition: none;
        }
        .pz-handle-outer {
          fill: #fff;
        }
        .pz-handle-inner {
          fill: var(--pz-tone);
          transition: fill 0.4s;
        }
        .pz-knob {
          position: absolute;
          inset: 21.9%;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          /* Scheibe wie die Clage-Karte: Verlauf von oben (heller) nach unten (dunkler) */
          background: radial-gradient(78% 78% at 50% 28%, var(--pz-disc), var(--pz-disc2));
          box-shadow: 0 8px 14px var(--pz-disc-sh);
          cursor: default;
          -webkit-tap-highlight-color: transparent;
        }
        .pz-status {
          display: flex;
          align-items: center;
          gap: 3px;
          font-size: 13px;
          letter-spacing: 0.1px;
          color: var(--pz-text);
          opacity: 0.88;
          white-space: nowrap;
        }
        .pz-status ha-icon {
          --mdc-icon-size: 14px;
        }
        .pz-status[hidden] {
          display: none;
        }
        .pz-status[data-tone="heat"] {
          color: var(--pz-tone);
        }
        .pz-status[data-tone="warn"] {
          color: var(--warning-color, #ff9800);
          font-weight: 500;
        }
        .pz-status[data-tone="ok"] {
          color: var(--pz-green);
          font-weight: 500;
        }
        .pz-target {
          display: flex;
          align-items: flex-start;
          line-height: 1;
          color: var(--pz-text);
          margin: 2px 0 4px;
        }
        .pz-num {
          font-size: clamp(40px, 14vw, 58px);
          font-weight: 400;
          letter-spacing: -0.5px;
          font-variant-numeric: tabular-nums;
        }
        .pz-unit {
          font-size: 15px;
          margin: 6px 0 0 3px;
          color: var(--pz-text);
          opacity: 0.85;
        }
        .pz-dial.off .pz-num {
          font-size: 34px;
          color: var(--pz-muted);
        }
        .pz-line {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: var(--pz-muted);
          line-height: 1.35;
        }
        .pz-line[hidden] {
          display: none;
        }
        .pz-line ha-icon {
          --mdc-icon-size: 15px;
        }
        .pz-line span {
          color: var(--pz-text);
        }
        .pz-step {
          position: absolute;
          bottom: 1%;
          width: 44px;
          height: 44px;
          border: none;
          border-radius: 50%;
          display: grid;
          place-items: center;
          cursor: pointer;
          color: var(--pz-text);
          background: var(--pz-surface);
          box-shadow: var(--pz-raised);
          transition: box-shadow 0.15s, transform 0.1s;
        }
        .pz-step:active {
          box-shadow: var(--pz-inset);
          transform: scale(0.96);
        }
        .pz-step:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .pz-minus {
          left: 9%;
        }
        .pz-plus {
          right: 9%;
        }
        /* hell */
        ha-card.prism.light .pz-cur {
          fill: #475569;
          filter: none;
        }
        ha-card.restricted .pz-ring svg {
          cursor: not-allowed;
        }
      </style>

      <ha-card class="${cardStyle(this.config.card_style) === "classic" ? "" : "prism" + (prismLight(cardStyle(this.config.card_style), hass) ? " light" : "")} ${showButtonLabels(this.config) ? "labels" : ""}${ezColorClass(this.config)}" style="${ezColorStyle(this.config)}">
        <div class="thermostat-wrap" id="thermostat-slot"></div>

        <div class="chip-row" id="chip-row"></div>

        <div class="mode-row">
          <button class="mode-btn" data-mode="frost" title="${tr.btn_frost}">
            <ha-icon icon="mdi:snowflake"></ha-icon><span class="mode-label">${tr.lbl_frost}</span>
          </button>
          <button class="mode-btn" data-mode="lock" title="${tr.btn_lock}">
            <ha-icon icon="mdi:hand-back-right"></ha-icon><span class="mode-label">${tr.lbl_lock}</span>
          </button>
          <button class="mode-btn" data-mode="auto" title="${tr.btn_auto}">
            <ha-icon icon="mdi:thermostat-auto"></ha-icon><span class="mode-label">${tr.lbl_auto}</span>
          </button>
          <button class="mode-btn" data-mode="heat" title="${tr.btn_heat}">
            <ha-icon icon="mdi:fire"></ha-icon><span class="mode-label">${tr.lbl_heat}</span>
          </button>
          <button class="mode-btn" data-mode="off" title="${tr.btn_off}">
            <ha-icon icon="mdi:power"></ha-icon><span class="mode-label">${tr.lbl_off}</span>
          </button>
        </div>

        <div class="profile-row" id="profile-row"></div>

        <div class="profile-panel" id="profile-panel" hidden></div>
        ${weekGraphMode(this.config.show_week_graph) === "always" ? '<div class="week-graph" id="week-graph" hidden></div>' : ""}

        <div class="schedule-panel" id="schedule-panel">
        <div class="schedule-panel-inner">
        <div class="hub-row" ${this.config.show_hub_button === true ? "" : "hidden"}>
          <button type="button" class="pf-btn hub-btn" title="${escapeHtml(tr.hub_btn)}">
            <ha-icon icon="mdi:home-thermometer-outline"></ha-icon><span>${escapeHtml(tr.hub_btn)}</span><ha-icon class="hub-open" icon="mdi:open-in-new"></ha-icon>
          </button>
        </div>
        <div class="blue-divider"></div>

        <div class="section-header">
          <ha-icon icon="mdi:calendar-month-outline"></ha-icon>
          <span>${titleBase} ${tr.title_suffix}</span>
          <span class="profile-badge" id="schedule-profile"></span>
          <button type="button" class="ez-gear" hidden title="${escapeHtml(ezSetT(hass).open)}"><ha-icon icon="mdi:cog-outline"></ha-icon></button>
        </div>

        <div class="select-row" id="schedule-select-row">
          <span>${tr.schedule_used}</span>
          <select id="schedule-select"></select>
        </div>
        ${weekGraphMode(this.config.show_week_graph) === "schedule" ? '<div class="week-graph in-schedule" id="week-graph" hidden></div>' : ""}
        <div class="custom-box" id="custom-box" hidden></div>

        <div id="slots-container">
          ${resolved.slots
            .map(
              (s, i) => `
            <div class="slot-row" data-slot="${i}">
              <div class="slot-label">
                <ha-icon icon="${s.icon}"></ha-icon>
                <span>${s.label}</span>
              </div>
              <div class="time-box">
                <input type="time" class="tm" data-entity="${s.timeId || ""}" />
              </div>
              <div class="stepper" data-temp-entity="${s.tempId || ""}">
                <button type="button" class="dec">−</button>
                <span class="val">-- °C</span>
                <button type="button" class="inc">+</button>
              </div>
            </div>
          `
            )
            .join("")}
        </div>

        ${resolved.boostDurId && resolved.boostTempId ? `
        <div class="slot-row boost-row" title="${escapeHtml(tr.boost_settings_title)}">
          <div class="slot-label">
            <ha-icon icon="mdi:rocket-launch-outline"></ha-icon>
            <span>${tr.boost_settings}</span>
          </div>
          <div class="stepper boost-dur" data-temp-entity="${resolved.boostDurId}">
            <button type="button" class="dec">−</button>
            <span class="val">-- min</span>
            <button type="button" class="inc">+</button>
          </div>
          <div class="stepper boost-temp" data-temp-entity="${resolved.boostTempId}">
            <button type="button" class="dec">−</button>
            <span class="val">-- °C</span>
            <button type="button" class="inc">+</button>
          </div>
        </div>` : ""}

        <div class="blue-divider"></div>

        <div class="dim-grid">
          <div class="dim-left">
            <ha-icon id="dim-icon" icon="mdi:brightness-6"></ha-icon>
            <span>${tr.display_dimming}</span>
          </div>
          <div class="dim-right">
            ${resolved.displayOffId ? `
            <label class="dim-off" id="dim-off">
              <span class="dim-off-icon"><ha-icon icon="mdi:monitor-off"></ha-icon></span>
              <span class="dim-off-text"><span class="dim-off-title">${tr.display_off}</span><span class="dim-off-sub on">${tr.display_off_on}</span><span class="dim-off-sub off">${tr.display_off_hint}</span></span>
              <input type="checkbox" data-entity="${resolved.displayOffId}" />
              <span class="toggle-btn"><span class="toggle-knob"></span></span>
            </label>` : ""}
            <div class="dim-edit"><div class="dim-edit-inner">
            <div class="dim-times">
              <div class="time-box" id="dim-start-box">
                <input type="time" class="tm" data-entity="${resolved.dimStartId || ""}" />
              </div>
              <span>–</span>
              <div class="time-box" id="dim-end-box">
                <input type="time" class="tm" data-entity="${resolved.dimEndId || ""}" />
              </div>
            </div>
            <div class="dim-controls">
              <div class="switch-wrap">
                <div class="dim-sub-label">${tr.auto_dim}</div>
                <div class="toggle-btn" id="auto-dim-toggle" data-entity="${resolved.autoDimId || ""}">
                  <div class="toggle-knob"></div>
                </div>
              </div>
              <div>
                <div class="dim-sub-label">${tr.brightness}</div>
                <div class="stepper" id="brightness-stepper" data-temp-entity="${resolved.brightnessId || ""}">
                  <button type="button" class="dec">−</button>
                  <span class="val">-- %</span>
                  <button type="button" class="inc">+</button>
                </div>
              </div>
            </div>
            </div></div>
          </div>
        </div>

        <div class="blue-divider"></div>

        <div class="footer-row">
          <button type="button" class="save-btn" id="save-all-btn">
            <ha-icon icon="mdi:content-save-outline"></ha-icon>
            <span>${tr.save}</span>
          </button>
        </div>
        </div>
        </div>
      </ha-card>
    `;

    this._thermostatCard = null;
    this._pzDial = null;
    try {
      const CardClass = this._isPrism() ? null : customElements.get("hui-thermostat-card");
      if (this._isPrism()) this._buildPrismDial(hass);
      if (CardClass) {
        const thermoEl = new CardClass();
        thermoEl.setConfig({
          type: "thermostat",
          entity: this.config.entity,
          name: this.config.name || undefined,
        });
        thermoEl.hass = hass;
        this._thermostatCard = thermoEl;
        this.shadowRoot.querySelector("#thermostat-slot").appendChild(thermoEl);
        this._bindDialLongPress();
      }
    } catch (err) {
      console.warn("EZAIoT Card: hui-thermostat-card konnte nicht initialisiert werden:", err);
    }

    this._bindEvents(resolved);
    this._built = true;
    this._builtAt = Date.now();
  }

  _collapseStorageKey() {
    return `ezaiot-card-collapsed:${this.config.entity}`;
  }

  // schedule_collapsed: true  -> beim Betreten des Dashboards immer eingeklappt,
  //                             Zustand wird nicht dauerhaft gespeichert.
  // sonst                      -> letzter Zustand wird pro Gerät gespeichert.
  _scheduleAllowed() {
    // in der Editor-Vorschau sieht man immer alles
    return this._preview || ezVisibleFor(this.config?.schedule_visible_users, this.config?.schedule_visible_mode, this._hass);
  }

  _isScheduleCollapsed() {
    if (!this._scheduleAllowed()) return true;
    if (typeof this._scheduleCollapsed === "boolean") return this._scheduleCollapsed;
    if (this.config?.schedule_collapsed === true) return true;
    try {
      const stored = window.localStorage.getItem(this._collapseStorageKey());
      if (stored !== null) return stored === "1";
    } catch (e) {
      // localStorage nicht verfügbar
    }
    return this.config.schedule_collapsed === true;
  }

  // Editor-Vorschau: HA setzt `preview` oder hängt die Karte erst nach dem ersten hass ein.
  // Dann sofort neu zeichnen, sonst bliebe eine ausgeblendete Karte bis zum nächsten
  // Zustandswechsel leer.
  set preview(value) {
    this._previewFlag = value;
    this._recheckPreview();
  }

  get preview() {
    return this._previewFlag;
  }

  _recheckPreview() {
    if (!this._rawHass || !this.config || this.config.demo) return;
    if (ezIsPreview(this) !== !!this._preview) this.hass = this._rawHass;
  }

  // Wird aufgerufen, wenn die Karte (wieder) im Dashboard angezeigt wird,
  // z. B. nach dem Zurückwechseln in die Ansicht.
  connectedCallback() {
    this._recheckPreview();
    this._tickCountdown();
    if (this.config?.schedule_collapsed === true) {
      this._scheduleCollapsed = true;
      this._applyScheduleCollapsed(true);
    }
  }

  _applyScheduleCollapsed(collapsed) {
    const panel = this.shadowRoot.querySelector("#schedule-panel");
    if (panel) panel.classList.toggle("collapsed", collapsed);
    const more = this.shadowRoot.querySelector(".pz-more");
    if (more) {
      more.classList.toggle("rot", !collapsed);
      // wer den Zeitplan nicht sehen darf, bekommt keinen Pfeil zum Ausklappen
      more.style.display = this._scheduleAllowed() ? "" : "none";
    }
  }

  _toggleScheduleCollapsed() {
    if (!this._scheduleAllowed()) return;
    const collapsed = !this._isScheduleCollapsed();
    this._scheduleCollapsed = collapsed;
    if (this.config?.schedule_collapsed !== true) {
      try {
        window.localStorage.setItem(this._collapseStorageKey(), collapsed ? "1" : "0");
      } catch (e) {
        // localStorage nicht verfügbar
      }
    }
    this._applyScheduleCollapsed(collapsed);
    // Haptisches Feedback in der HA Companion App bzw. im Browser
    this.dispatchEvent(
      new CustomEvent("haptic", { detail: "medium", bubbles: true, composed: true })
    );
    if (navigator.vibrate) {
      try {
        navigator.vibrate(30);
      } catch (e) {
        // ignorieren
      }
    }
  }

  _bindLongPress(btn, onLongPress, delay = 500) {
    let timer = null;
    let startX = 0;
    let startY = 0;
    btn._longPressFired = false;

    const cancel = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    btn.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      btn._longPressFired = false;
      startX = ev.clientX;
      startY = ev.clientY;
      cancel();
      timer = setTimeout(() => {
        timer = null;
        btn._longPressFired = true;
        onLongPress();
      }, delay);
    });
    btn.addEventListener("pointermove", (ev) => {
      if (timer && (Math.abs(ev.clientX - startX) > 10 || Math.abs(ev.clientY - startY) > 10)) {
        cancel();
      }
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((t) =>
      btn.addEventListener(t, cancel)
    );
    btn.addEventListener("contextmenu", (ev) => ev.preventDefault());
  }

  // Beim R9Lite ist hvac_mode "heat" der manuelle Modus (DP 2 = "manual").
  // Geräte mit eigenem Preset "manual" werden ebenfalls unterstützt.
  _isManualActive(climateObj) {
    if (!climateObj) return false;
    const presetModes = climateObj.attributes?.preset_modes || [];
    if (presetModes.includes("manual")) {
      return climateObj.attributes?.preset_mode === "manual";
    }
    return climateObj.state === "heat";
  }

  // Bei "täglich" (Rohwert "7") gibt es keine eigenen Wochenend-Zeiten:
  // die beiden WE-Zeilen werden dann ausgeblendet.
  _updateWeekendVisibility(scheduleMode) {
    const isDaily = ["7", "custom"].includes(String(scheduleMode ?? ""));
    SLOT_META.forEach((meta, idx) => {
      if (meta.key !== "we_tag" && meta.key !== "we_nacht") return;
      const row = this.shadowRoot.querySelector(`.slot-row[data-slot="${idx}"]`);
      if (row) row.style.display = isDaily ? "none" : "";
    });
  }

  // Langer Druck auf die Mitte des Kreises öffnet die Details des Thermostats
  // (auf die Bodentemperatur-Zeile: die des Bodensensors). Ziehen am Ring und die
  // +/–-Knöpfe sind davon nicht betroffen, weil sie außerhalb der Mitte liegen bzw.
  // eine Bewegung den langen Druck abbricht.
  _bindDialLongPress() {
    const slot = this.shadowRoot.querySelector("#thermostat-slot");
    if (!slot || slot._ezLongPress) return;
    slot._ezLongPress = true;
    let timer = null;
    let startX = 0;
    let startY = 0;
    let target = null;
    const cancel = () => {
      clearTimeout(timer);
      timer = null;
    };
    const centerTarget = (ev) => {
      const path = ev.composedPath();
      let inInfo = false;
      let floor = null;
      let target = false;
      for (const el of path) {
        if (!(el instanceof Element)) continue;
        const tag = el.tagName;
        if (tag === "BUTTON" || tag.includes("BUTTON") || tag === "HA-CONTROL-CIRCULAR-SLIDER") return null;
        if (el.classList.contains("ezaiot-floor")) floor = el.dataset.entity;
        if (tag === "HA-BIG-NUMBER") target = true;
        if (el.classList.contains("info")) {
          inInfo = true;
          break;
        }
        if (el === slot) break;
      }
      if (!inInfo) return null;
      if (floor) return { entityId: floor };
      // Zieltemperatur: direkt Verlauf & Aktivität des Thermostats
      return target ? { entityId: this.config.entity, view: "history" } : { entityId: this.config.entity };
    };
    slot.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      target = centerTarget(ev);
      if (!target) return;
      startX = ev.clientX;
      startY = ev.clientY;
      cancel();
      timer = setTimeout(() => {
        timer = null;
        const e = new Event("hass-more-info", { bubbles: true, composed: true });
        e.detail = target;
        this.dispatchEvent(e);
      }, 500);
    });
    slot.addEventListener("pointermove", (ev) => {
      if (timer && (Math.abs(ev.clientX - startX) > 10 || Math.abs(ev.clientY - startY) > 10)) cancel();
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((t) => slot.addEventListener(t, cancel));
    slot.addEventListener("contextmenu", (ev) => {
      if (centerTarget(ev)) ev.preventDefault();
    });
  }

  // Bodentemperatur als zweite Zeile unter der Raumtemperatur im Thermostat-Kreis.
  // Der Kreis ist die eingebettete Standard-Thermostatkarte von HA; wir hängen eine
  // eigene Zeile in deren Info-Bereich (gleicher Stil wie die Raumtemperatur).
  // Gibt false zurück, wenn der Info-Bereich (noch) nicht gefunden wurde.
  _renderFloorInDial(hass, floorId) {
    if (this._pzDial) {
      this._pzFloor = floorId && hass.states[floorId] ? floorId : null;
      this._updatePrismDial(hass);
      return true;
    }
    const ctrl = this._thermostatCard?.shadowRoot?.querySelector(
      "ha-state-control-climate-temperature"
    );
    const info = ctrl?.shadowRoot?.querySelector(".info");
    if (!info) return false;

    let row = info.querySelector(".ezaiot-floor");
    if (!floorId || !hass.states[floorId]) {
      if (row) row.remove();
      return true;
    }
    if (!row) {
      row = document.createElement("p");
      row.className = "label secondary ezaiot-floor";
      row.style.cursor = "default";
      const icon = document.createElement("ha-icon");
      icon.setAttribute("icon", "mdi:heating-coil");
      icon.style.cssText = "position: relative; bottom: 2px;";
      const text = document.createElement("span");
      row.append(icon, text);
      info.appendChild(row);
    }
    const fs = hass.states[floorId];
    row.dataset.entity = floorId;
    let label;
    try {
      label = typeof hass.formatEntityState === "function" ? hass.formatEntityState(fs) : null;
    } catch (e) {
      label = null;
    }
    if (!label) {
      const num = parseFloat(fs.state);
      const unit = fs.attributes.unit_of_measurement || "°C";
      label = isNaN(num)
        ? fs.state
        : `${num.toLocaleString(detectLang(hass), { maximumFractionDigits: 1 })} ${unit}`;
    }
    row.querySelector("span").textContent = ` ${label}`;
    row.title = fs.attributes.friendly_name || floorId;
    return true;
  }

  // ---------------------------------------------------------------- Profile, Urlaub, Boost
  _sendTimes(c) {
    const t = (c && c.send_times) || ["09:00", "18:00"];
    const short = (v) => String(v).replace(/^0(\d):/, "$1:");
    return { t1: short(t[0]), t2: short(t[1]) };
  }

  _customState() {
    const c = this._bridgeState?.custom;
    return c && c.active && c.week ? c : null;
  }

  _renderCustomBox(hass, bridge) {
    const box = this.shadowRoot.querySelector("#custom-box");
    if (!box) return;
    const c = bridge?.custom;
    if (!c || !c.active) {
      box.hidden = true;
      this._customSig = null;
      return;
    }
    const tr = t(hass).cm;
    if (this._customDay === undefined || this._customDay === null) this._customDay = c.today ?? 0;
    const day = this._customDay;
    const sig = JSON.stringify([day, c.today, c.plan_today, c.send_times, detectLang(hass), !!this._copyOpen]);
    box.hidden = false;
    if (sig === this._customSig) return;
    this._customSig = sig;
    const copyPanel = this._copyOpen
      ? `<div class="cm-label">${escapeHtml(fmt(tr.copy_to, { day: tr.days_long[day] }))}</div>
         <div class="cm-days cm-targets">${tr.days
           .map((d, i) => (i === day ? `<button type="button" class="cm-day" disabled style="opacity:.35">${escapeHtml(d)}</button>` : `<button type="button" class="cm-day" data-target="${i}">${escapeHtml(d)}</button>`))
           .join("")}</div>
         <div class="cm-row" style="justify-content:flex-end;gap:8px"><button type="button" class="cm-btn" data-a="copy-cancel">${escapeHtml(tr.cancel)}</button><button type="button" class="cm-btn primary" data-a="copy-do">${escapeHtml(tr.copy_do)}</button></div>`
      : `<div class="cm-row" style="justify-content:flex-end"><button type="button" class="cm-btn" data-a="copy-open">${escapeHtml(tr.copy)}</button></div>`;
    const sendBtn = ezSaveScheduleButton(hass, bridge.id);
    box.innerHTML = `
      <div class="cm-row cm-statusrow"><div class="cm-status">${escapeHtml(fmt(tr.status, { today: tr.days_long[c.today ?? 0], ...this._sendTimes(c) }))}${
        c.plan_today !== undefined && c.plan_today !== null && c.plan_today !== c.today
          ? ` · ${escapeHtml(fmt(tr.holiday, { day: tr.days_long[c.plan_today] }))}`
          : ""
      }</div>${sendBtn
        ? `<button type="button" class="cm-btn cm-send" data-a="send-now" title="${escapeHtml(fmt(tr.send_now_title, this._sendTimes(c)))}"><ha-icon icon="mdi:send"></ha-icon>${escapeHtml(tr.send_now)}</button>`
        : ""}</div>
      <div class="cm-label">${escapeHtml(tr.edit_day)}</div>
      <div class="cm-days">${tr.days
        .map((d, i) => `<button type="button" class="cm-day ${i === day ? "on" : ""} ${i === c.today ? "today" : ""}" data-day="${i}">${escapeHtml(d)}</button>`)
        .join("")}</div>
      ${copyPanel}
      <div class="cm-editing">${escapeHtml(fmt(tr.editing, { day: tr.days_long[day] }))}</div>
      <div class="cm-hint">${escapeHtml(fmt(tr.hint, this._sendTimes(c)))}</div>`;
    box.querySelectorAll(".cm-day[data-day]").forEach((b) =>
      b.addEventListener("click", () => {
        this._customDay = Number(b.dataset.day);
        this._copyOpen = false;
        if (this._hass) this.hass = this._hass;
      })
    );
    box.querySelectorAll(".cm-day[data-target]").forEach((b) => b.addEventListener("click", () => b.classList.toggle("on")));
    box.querySelectorAll(".cm-btn").forEach((b) =>
      b.addEventListener("click", async () => {
        const a = b.dataset.a;
        if (a === "send-now") {
          // wie die geplante Übertragung, nur sofort (Taste „Zeitplan speichern“ der Bridge)
          b.disabled = true;
          try {
            await this._hass.callService("button", "press", { entity_id: sendBtn });
            this._restrictToast(tr.sent);
          } catch (err) {
            this._restrictToast(fmt(tr.send_failed, { err: err?.message || err }));
          }
          b.disabled = false;
          return;
        }
        if (a === "copy-open" || a === "copy-cancel") {
          this._copyOpen = a === "copy-open";
          this._customSig = null;
          return this._renderCustomBox(this._hass, this._bridgeState);
        }
        if (a === "copy-do") {
          const targets = [...box.querySelectorAll(".cm-day[data-target].on")].map((x) => Number(x.dataset.target));
          if (targets.length) {
            await this._hass.callService("ezaiot_bridge", "copy_custom_day", { entity_id: bridge.id, source: day, targets });
          }
          this._copyOpen = false;
          this._customSig = null;
          this._renderCustomBox(this._hass, this._bridgeState);
        }
      })
    );
  }

  // ---------------------------------------------------------------- Wochenübersicht
  // Liefert pro Wochentag (0 = Mo) die Zeitfenster [Minute, Temperatur], sortiert.
  _weekPlan(hass, resolved, mode) {
    const custom = this._customState();
    if (String(mode) === "custom") {
      if (!custom) return null;
      const pt = custom.plan_today;
      const todayIdx = custom.today;
      return [0, 1, 2, 3, 4, 5, 6].map((d) =>
        (custom.week[String(d === todayIdx && pt !== undefined && pt !== null ? pt : d)] || [])
          .map((s) => [Number(s[0]) * 60 + Number(s[1]), Number(s[2])])
          .filter((s) => !isNaN(s[0]) && !isNaN(s[1]))
          .sort((a, b) => a[0] - b[0])
      );
    }
    const read = (idx) => {
      const s = resolved.slots[idx];
      if (!s) return null;
      const tm = s.timeId ? hass.states[s.timeId]?.state : null;
      const tp = s.tempId ? parseFloat(hass.states[s.tempId]?.state) : NaN;
      if (!tm || !tm.includes(":") || isNaN(tp)) return null;
      const [h, m] = tm.split(":").map(Number);
      return [h * 60 + m, tp];
    };
    const group = (idxs) => idxs.map(read).filter(Boolean).sort((a, b) => a[0] - b[0]);
    const work = group([0, 1, 2, 3, 4, 5]);
    const we = group([6, 7]);
    const m = String(mode);
    if (m === "7") return Array(7).fill(work);
    if (m === "6_1") return [work, work, work, work, work, work, we];
    if (m === "5_2") return [work, work, work, work, work, we, we];
    return null;
  }

  _renderWeekGraph(hass, resolved, mode) {
    const box = this.shadowRoot.querySelector("#week-graph");
    if (!box) return;
    const plan = weekGraphMode(this.config.show_week_graph) !== "off" ? this._weekPlan(hass, resolved, mode) : null;
    if (!plan || !plan.some((d) => d.length)) {
      box.hidden = true;
      this._wgSig = null;
      return;
    }
    const tr = t(hass);
    const custom = String(mode) === "custom" ? this._customState() : null;
    const now = new Date();
    const today = custom ? custom.today ?? (now.getDay() + 6) % 7 : (now.getDay() + 6) % 7;
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const sel = custom ? this._customDay ?? today : null;
    const ph = custom ? this._profileState(hass, resolved)?.preheat : null;
    const preheat = ph?.active && ph.rate ? fmt(tr.wg.preheat, { rate: fmtNum(ph.rate, hass) }) : "";
    const sig = JSON.stringify([plan, today, nowMin, sel, detectLang(hass), preheat]);
    box.hidden = false;
    if (sig === this._wgSig) return;
    this._wgSig = sig;

    const { svg, height, width, temps, fmtT } = wgSvg(hass, plan, { today, nowMin, sel, tap: !!custom });
    box.innerHTML = `
      <div class="wg-head"><span>${escapeHtml(tr.wg.title)}${preheat ? ` · ${escapeHtml(preheat)}` : ""}</span><span>${custom ? escapeHtml(tr.wg.tap) : `${fmtT(Math.min(...temps))}–${fmtT(Math.max(...temps))} °C`}</span></div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(tr.wg.title)}">${svg}</svg>`;
    if (custom) {
      box.querySelectorAll(".wg-row.tap").forEach((g) =>
        g.addEventListener("click", () => {
          this._customDay = Number(g.dataset.day);
          this._copyOpen = false;
          if (this._isScheduleCollapsed()) this._toggleScheduleCollapsed();
          if (this._hass) this.hass = this._hass;
        })
      );
    }
  }

  _profileState(hass, resolved) {
    const id = resolved.profileSelect;
    const st = id ? hass.states[id] : null;
    if (!st) return null;
    const a = st.attributes || {};
    return {
      id,
      profiles: Array.isArray(a.profiles) ? a.profiles : [],
      selected: a.selected_profile || null,
      running: a.running_period || null,
      scheduleMode: a.schedule_mode || null,
      custom: a.custom || null,
      automatic: a.automatic || null,
      preheat: a.preheat || null,
      boost: a.boost || null,
      boostDuration: a.boost_duration,
      boostTemp: a.boost_temperature,
    };
  }

  _formatDate(iso, withTime) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    const lang = fmtLocale(this._hass);
    const opts = withTime
      ? { weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }
      : { day: "numeric", month: "numeric" };
    const tz = this._hass?.config?.time_zone;
    try {
      return d.toLocaleString(lang, tz ? { ...opts, timeZone: tz } : opts);
    } catch (e) {
      return d.toLocaleString(lang, opts);
    }
  }

  // Zeitraum als "12.12. – 19.12." (Datumsangaben ohne Uhrzeit, daher als UTC formatieren)
  _formatPeriod(per) {
    if (!per?.start || !per?.end) return "";
    const lang = fmtLocale(this._hass);
    const f = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString(lang, { day: "numeric", month: "numeric", timeZone: "UTC" });
    return `${f(per.start)} – ${f(per.end)}`;
  }

  _renderProfiles(hass, resolved) {
    const row = this.shadowRoot.querySelector("#profile-row");
    if (!row) return;
    const allowed = (this._preview || ezVisibleFor(this.config.profile_visible_users, this.config.profile_visible_mode, hass))
      && (!this._restrict || this._restrict.mode === "profile");
    const ps = this.config.show_profiles === false || !allowed ? null : this._profileState(hass, resolved);
    this._ps = ps;
    const badge = this.shadowRoot.querySelector("#schedule-profile");
    if (!ps) {
      row.innerHTML = "";
      if (badge) badge.textContent = "";
      this._closePanel();
      return;
    }
    const tr = t(hass).pf;
    if (badge) badge.textContent = ps.selected ? fmt(tr.schedule_of, { name: ps.selected }) : "";
    const noBoost = !!this._restrict;
    const sig = JSON.stringify([ps.profiles, ps.selected, ps.running, !!ps.boost, ps.automatic, detectLang(hass), noBoost]);
    if (sig !== this._profileSig) {
      this._profileSig = sig;
      const label = ps.selected || tr.profile;
      // Automatisch gewähltes Profil (Abwesenheit/Kalender): eigenes Symbol und Hinweis
      const auto = ps.automatic && ps.automatic.profile === ps.selected ? ps.automatic.reason : null;
      const pfIcon = auto === "away" ? "mdi:home-export-outline" : auto === "calendar" ? "mdi:calendar-clock" : "mdi:calendar-star";
      const pfTitle = auto === "away" ? tr.auto_away : auto === "calendar" ? tr.auto_calendar : tr.list_title;
      row.innerHTML =
        `<button type="button" class="pf-btn wide ${this._panel ? "open" : ""}" data-kind="profiles" title="${escapeHtml(pfTitle)}">
          <ha-icon icon="${pfIcon}"></ha-icon><span>${escapeHtml(label)}</span><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button>` +
        (noBoost ? "" : `<button type="button" class="pf-btn ${ps.boost ? "boost-active" : ""}" data-kind="boost" title="${escapeHtml(fmt(tr.boost_hint, { min: ps.boostDuration ?? 30, temp: ps.boostTemp ?? 24 }))}">
          <ha-icon icon="mdi:rocket-launch-outline"></ha-icon><span class="boost-label">${escapeHtml(tr.boost)}</span></button>`);
      row.querySelectorAll(".pf-btn").forEach((btn) => this._bindProfileButton(btn));
      if (this._panel) this._renderPanel();
    }
    this._updateBoostCountdown();
  }

  _updateBoostCountdown() {
    const label = this.shadowRoot.querySelector('.pf-btn[data-kind="boost"] .boost-label');
    const ps = this._ps;
    clearTimeout(this._boostTimer);
    if (!label || !ps) return;
    const tr = t(this._hass).pf;
    if (!ps.boost?.until) {
      label.textContent = tr.boost;
      return;
    }
    const left = Math.max(0, Math.round((new Date(ps.boost.until) - Date.now()) / 1000));
    label.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    if (left > 0 && this.isConnected) {
      this._boostTimer = setTimeout(() => this._updateBoostCountdown(), 1000);
    }
  }

  disconnectedCallback() {
    this._closeHub();
    clearTimeout(this._boostTimer);
    clearInterval(this._cdTimer);
    this._cdTimer = null;
  }

  // Heizzeitplan Zentrale als Popup über dem Dashboard (am <body>, damit kein Kartenrahmen
  // mit backdrop-filter das Overlay einschränkt). Es zeigt die ganze Zentrale, alle Räume ausgewählt.
  _openHub() {
    if (this._hub || this._restrict || !this._rawHass) return;
    const overlay = document.createElement("div");
    overlay.className = "ezaiot-hub-popup";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:1000;display:flex;align-items:flex-start;justify-content:center;" +
      "padding:max(16px, env(safe-area-inset-top)) 12px 16px;box-sizing:border-box;overflow-y:auto;" +
      "background:rgba(0,0,0,0.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);" +
      "opacity:0;transition:opacity .18s ease";
    const box = document.createElement("div");
    box.style.cssText = "width:min(560px,100%);margin:auto 0;transform:translateY(12px);transition:transform .18s ease";
    const card = document.createElement("ezaiot-rooms-card");
    card.setConfig({
      card_style: this.config.card_style || "classic",
      ...(this.config.icon_color ? { icon_color: this.config.icon_color } : {}),
      ...(this.config.text_color ? { text_color: this.config.text_color } : {}),
      popup: true,
    });
    card.hass = this._rawHass;
    box.appendChild(card);
    overlay.appendChild(box);
    const close = () => this._closeHub();
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) close();
    });
    card.addEventListener("ezaiot-popup-close", close);
    this._hubKey = (ev) => {
      if (ev.key === "Escape") close();
    };
    window.addEventListener("keydown", this._hubKey);
    document.body.appendChild(overlay);
    this._hub = { overlay, card };
    requestAnimationFrame(() => {
      overlay.style.opacity = "1";
      box.style.transform = "none";
    });
  }

  _closeHub() {
    if (!this._hub) return;
    this._hub.overlay.remove();
    window.removeEventListener("keydown", this._hubKey);
    this._hub = null;
  }

  // Countdown der Fensterabschaltung im Thermostat-Kreis: ersetzt dort die Zeile
  // „Leerlauf“/„Heizen“ (Status der eingebetteten HA-Thermostatkarte). cd = null stellt sie wieder her.
  _renderCountdownInDial(cd) {
    this._dialCd = cd;
    if (this._pzDial) {
      this._updatePrismDial(this._hass);
      return true;
    }
    const ctrl = this._thermostatCard?.shadowRoot?.querySelector("ha-state-control-climate-temperature");
    const info = ctrl?.shadowRoot?.querySelector(".info");
    if (!info) return false;
    const action = [...info.querySelectorAll("p.label")].find(
      (p) => !p.classList.contains("secondary") && !p.classList.contains("ezaiot-cd")
    );
    let row = info.querySelector(".ezaiot-cd");
    if (!cd) {
      if (row) row.remove();
      if (action) action.style.display = "";
      return true;
    }
    if (!row) {
      row = document.createElement("p");
      row.className = "label ezaiot-cd";
      row.style.cssText = "cursor: default; font-weight: 500; white-space: nowrap;";
      const icon = document.createElement("ha-icon");
      icon.style.cssText = "--mdc-icon-size: 16px; position: relative; bottom: 2px; margin-right: 2px;";
      row.append(icon, document.createElement("span"));
    }
    if (action) {
      action.style.display = "none";
      if (row.nextSibling !== action) info.insertBefore(row, action);
    } else if (!row.isConnected) {
      info.prepend(row);
    }
    row.style.color = cd.open ? "var(--warning-color, #ff9800)" : "var(--success-color, #43a047)";
    row.firstChild.setAttribute("icon", cd.icon);
    row.lastChild.textContent = cd.until ? fmtCountdown(cd.label, cd.until) : cd.label;
    return true;
  }

  // Aktualisiert die Countdown-Schildchen jede Sekunde, ohne die Reihe neu zu zeichnen
  _tickCountdown() {
    if (this._dialCd) this._renderCountdownInDial(this._dialCd);
    const row = this.shadowRoot?.querySelector("#chip-row");
    const spans = row ? [...row.querySelectorAll("span[data-until]")] : [];
    if (this._dialCd?.until) spans.push(null);
    if (!spans.length) {
      clearInterval(this._cdTimer);
      this._cdTimer = null;
      return;
    }
    spans.forEach((sp) => sp && (sp.textContent = fmtCountdown(sp.dataset.tpl, sp.dataset.until)));
    if (!this._cdTimer) this._cdTimer = setInterval(() => this._tickCountdown(), 1000);
  }

  _bindProfileButton(btn) {
    const kind = btn.dataset.kind;
    btn.addEventListener("click", () => {
      const ps = this._ps;
      if (!ps) return;
      if (kind === "profiles") {
        if (this._panel) this._closePanel();
        else {
          this._panel = { editing: null, adding: false, msg: "" };
          this._renderPanel();
        }
        btn.classList.toggle("open", !!this._panel);
      } else if (kind === "boost") {
        this._profileCall(ps.boost ? "stop_boost" : "start_boost", {});
      }
    });
  }

  async _profileCall(service, data, errorEl) {
    const ps = this._ps;
    if (!ps) return false;
    try {
      await this._hass.callService("ezaiot_bridge", service, { entity_id: ps.id, ...data });
      return true;
    } catch (err) {
      const msg = fmt(t(this._hass).pf.error, { msg: err?.message || err });
      if (errorEl) errorEl.textContent = msg;
      else console.warn("EZAIoT Card:", msg);
      return false;
    }
  }

  _closePanel() {
    this._panel = null;
    const el = this.shadowRoot.querySelector("#profile-panel");
    if (el) {
      el.hidden = true;
      el.innerHTML = "";
    }
    this.shadowRoot.querySelector('.pf-btn[data-kind="profiles"]')?.classList.remove("open");
  }

  _isoDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  _renderPanel() {
    const el = this.shadowRoot.querySelector("#profile-panel");
    const ps = this._ps;
    const panel = this._panel;
    if (!el || !ps || !panel) return;
    const tr = t(this._hass).pf;
    const items = ps.profiles
      .map((p) => {
        const name = escapeHtml(p.name);
        const per = p.period ? this._formatPeriod(p.period) : "";
        const running = ps.running === p.name;
        const cls = [p.name === ps.selected ? "active" : "", running ? "running" : ""].join(" ");
        let html = `<button type="button" class="pp-item ${cls}" data-a="select" data-name="${name}">
          <ha-icon icon="${escapeHtml(p.icon || "mdi:calendar-clock")}"></ha-icon>
          <span class="pp-name">${name}${per ? `<span class="pp-period">: ${escapeHtml(per)}</span>` : ""}</span>
          ${running ? `<span class="pp-tag">${escapeHtml(tr.period_running)}</span>` : ""}</button>`;
        if (panel.editing === p.name) {
          const today = new Date();
          const start = p.period?.start || this._isoDate(today);
          const end = p.period?.end || this._isoDate(new Date(today.getTime() + 7 * 864e5));
          html += `<div class="pp-edit" data-for="${name}">
            ${
              p.default
                ? `<div class="pp-hint">${escapeHtml(tr.base_hint)}</div>`
                : `<div class="pp-row"><label>${escapeHtml(tr.period_from)}</label><input type="date" data-f="start" value="${start}"></div>
                   <div class="pp-row"><label>${escapeHtml(tr.period_to)}</label><input type="date" data-f="end" value="${end}"></div>
                   <div class="pp-actions">${p.period ? `<button type="button" data-a="period-clear" data-name="${name}">${escapeHtml(tr.period_clear)}</button>` : ""}<button type="button" class="primary" data-a="period-save" data-name="${name}">${escapeHtml(tr.period_save)}</button></div>`
            }
            <div class="pp-row"><label>${escapeHtml(tr.rename)}</label><input type="text" maxlength="24" data-f="rename" value="${name}"><button type="button" class="pp-icon primary" data-a="rename" data-name="${name}" title="${escapeHtml(tr.rename)}"><ha-icon icon="mdi:check"></ha-icon></button></div>
            <div class="pp-actions"><button type="button" data-a="edit-close">${escapeHtml(tr.cancel)}</button>${ps.profiles.length > 1 ? `<button type="button" data-a="delete" data-name="${name}"><ha-icon icon="mdi:trash-can-outline"></ha-icon> ${escapeHtml(tr.delete)}</button>` : ""}</div>
          </div>`;
        }
        return html;
      })
      .join("");
    const adding = panel.adding
      ? `<div class="pp-edit"><div class="pp-row"><input type="text" maxlength="24" data-f="new" placeholder="${escapeHtml(tr.name_placeholder)}">
          <button type="button" class="pp-icon" data-a="add-cancel" title="${escapeHtml(tr.cancel)}"><ha-icon icon="mdi:close"></ha-icon></button>
          <button type="button" class="pp-icon primary" data-a="add-save" title="${escapeHtml(tr.save)}"><ha-icon icon="mdi:check"></ha-icon></button></div>
          <div class="pp-hint">${escapeHtml(tr.new_hint)}</div></div>`
      : `<button type="button" class="pp-item add" data-a="add"><ha-icon icon="mdi:plus"></ha-icon><span class="pp-name">${escapeHtml(tr.new_profile)}</span></button>`;
    el.innerHTML = `<div class="pp-list">${items}${adding}</div>
      <div class="pp-hint">${escapeHtml(tr.hint)}</div>
      <div class="pp-error">${escapeHtml(panel.msg || "")}</div>`;
    el.hidden = false;
    const errorEl = el.querySelector(".pp-error");

    // langes Drücken auf ein Profil: Bearbeiten öffnen
    el.querySelectorAll('.pp-item[data-a="select"]').forEach((item) => {
      this._bindLongPress(item, () => {
        this._panel = { ...panel, editing: panel.editing === item.dataset.name ? null : item.dataset.name, adding: false, msg: "" };
        this._renderPanel();
      });
    });
    const focusInput = el.querySelector('input[data-f="new"]') || (panel.focusRename ? el.querySelector('input[data-f="rename"]') : null);
    if (focusInput) focusInput.focus();
    el.querySelectorAll("input[type=text]").forEach((inp) =>
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") inp.parentElement.querySelector("button.primary")?.click();
        if (e.key === "Escape") el.querySelector('[data-a="add-cancel"], [data-a="edit-close"]')?.click();
      })
    );

    el.querySelectorAll("[data-a]").forEach((b) =>
      b.addEventListener("click", async (ev) => {
        const a = b.dataset.a;
        const name = b.dataset.name;
        if (a === "select") {
          if (b._longPressFired) {
            b._longPressFired = false;
            return;
          }
          if (name !== ps.selected) await this._profileCall("select_profile", { name }, errorEl);
          return;
        }
        if (a === "add") {
          this._panel = { ...panel, adding: true, editing: null, msg: "" };
          return this._renderPanel();
        }
        if (a === "add-cancel" || a === "edit-close") {
          this._panel = { ...panel, adding: false, editing: null, msg: "" };
          return this._renderPanel();
        }
        if (a === "add-save") {
          const field = el.querySelector('input[data-f="new"]');
          const value = (field?.value || "").trim();
          if (!value) return field?.focus();
          if (await this._profileCall("create_profile", { name: value }, errorEl)) {
            this._panel = { ...this._panel, adding: false, msg: "" };
            this._renderPanel();
          }
          return;
        }
        const box = b.closest(".pp-edit");
        if (a === "period-save") {
          const start = box?.querySelector('input[data-f="start"]')?.value;
          const end = box?.querySelector('input[data-f="end"]')?.value;
          if (!start || !end) return;
          if (await this._profileCall("set_profile_period", { name, start, end }, errorEl)) {
            this._panel = { ...this._panel, editing: null, msg: "" };
            this._renderPanel();
          }
          return;
        }
        if (a === "period-clear") {
          if (await this._profileCall("clear_profile_period", { name }, errorEl)) {
            this._panel = { ...this._panel, editing: null, msg: "" };
            this._renderPanel();
          }
          return;
        }
        if (a === "rename") {
          const field = box?.querySelector('input[data-f="rename"]');
          const value = (field?.value || "").trim();
          if (!value) return field?.focus();
          if (value !== name && (await this._profileCall("rename_profile", { name, new_name: value }, errorEl))) {
            this._panel = { ...this._panel, editing: null, msg: "" };
            this._renderPanel();
          }
          return;
        }
        if (a === "delete") {
          if (!b.dataset.confirm) {
            b.dataset.confirm = "1";
            b.classList.add("danger");
            b.textContent = tr.delete_confirm;
            return;
          }
          if (await this._profileCall("delete_profile", { name }, errorEl)) {
            this._panel = { ...this._panel, editing: null, msg: "" };
            this._renderPanel();
          }
        }
      })
    );
  }

  _bindEvents(resolved) {
    this._applyScheduleCollapsed(this._isScheduleCollapsed());

    const autoBtn = this.shadowRoot.querySelector('.mode-btn[data-mode="auto"]');
    if (autoBtn) {
      this._bindLongPress(autoBtn, () => this._toggleScheduleCollapsed());
    }

    this.shadowRoot.querySelector(".hub-btn")?.addEventListener("click", () => this._openHub());

    // Zahnrad: Einstellungen des Thermostats (nur für Admins und „Wer darf Einstellungen ändern“)
    const gear = this.shadowRoot.querySelector(".ez-gear");
    if (gear && this._rawHass) {
      gear.addEventListener("click", (ev) => {
        ev.stopPropagation();
        ezOpenSettings(this._rawHass, { climate_entity: this.config.entity }, this);
      });
      ezSettingsAccess(this._rawHass).then((a) => { gear.hidden = !a.allowed; });
    }

    this.shadowRoot.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        if (btn._longPressFired) {
          // Klick nach langem Drücken nicht als Moduswechsel werten
          btn._longPressFired = false;
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        const mode = btn.dataset.mode;

        if (mode === "frost") {
          if (resolved.frostSwitchId) {
            this._hass.callService("switch", "toggle", {
              entity_id: resolved.frostSwitchId,
            });
          }
          return;
        }

        if (mode === "lock") {
          const lockId = resolved.lockSwitchId;
          if (!lockId) {
            console.warn(t(this._hass).warn_no_lock);
            return;
          }
          if (lockId.startsWith("lock.")) {
            const locked = this._hass.states[lockId]?.state === "locked";
            this._hass.callService("lock", locked ? "unlock" : "lock", { entity_id: lockId });
          } else {
            this._hass.callService("switch", "toggle", { entity_id: lockId });
          }
          return;
        }

        const climateObj = this._hass.states[resolved.climateId];
        const hvacModes = climateObj?.attributes?.hvac_modes || [];
        const presetModes = climateObj?.attributes?.preset_modes || [];

        if (mode === "manual") {
          // Ist Handbetrieb bereits aktiv, zurück in den Zeitplan-Automatikmodus
          if (this._isManualActive(climateObj) && hvacModes.includes("auto")) {
            this._hass.callService("climate", "set_hvac_mode", {
              entity_id: resolved.climateId,
              hvac_mode: "auto",
            });
            return;
          }
          if (presetModes.includes("manual")) {
            this._hass.callService("climate", "set_preset_mode", {
              entity_id: resolved.climateId,
              preset_mode: "manual",
            });
          } else if (hvacModes.includes("heat")) {
            this._hass.callService("climate", "set_hvac_mode", {
              entity_id: resolved.climateId,
              hvac_mode: "heat",
            });
          }
          return;
        }

        // Ein/Aus-Taste: ist die Heizung schon aus, wieder einschalten (Automatik)
        if (mode === "off" && climateObj?.state === "off" && hvacModes.includes("auto")) {
          this._hass.callService("climate", "set_hvac_mode", {
            entity_id: resolved.climateId,
            hvac_mode: "auto",
          });
          return;
        }

        if (hvacModes.includes(mode)) {
          this._hass.callService("climate", "set_hvac_mode", {
            entity_id: resolved.climateId,
            hvac_mode: mode,
          });
        } else if (presetModes.includes(mode)) {
          this._hass.callService("climate", "set_preset_mode", {
            entity_id: resolved.climateId,
            preset_mode: mode,
          });
        }
      });
    });

    const sel = this.shadowRoot.querySelector("#schedule-select");
    sel.addEventListener("change", () => {
      const bridge = this._bridgeState;
      if (bridge) {
        // über die Bridge: speichert den Modus im ausgewählten Profil (auch "Benutzerdefiniert")
        this._hass.callService("ezaiot_bridge", "set_schedule_mode", { entity_id: bridge.id, mode: sel.value });
      } else if (resolved.scheduleSelect) {
        this._hass.callService("select", "select_option", {
          entity_id: resolved.scheduleSelect,
          option: sel.value,
        });
      }
      this._updateWeekendVisibility(sel.value);
    });

    this.shadowRoot.querySelectorAll(".time-box").forEach((box) => {
      const tm = box.querySelector(".tm");
      let timer = null;
      const commitTime = () => {
        if (timer) clearTimeout(timer);
        timer = null;
        tm._pending = false;
        if (!tm.value || !tm.value.includes(":") || tm.value === tm._sent) return;
        tm._sent = tm.value;
        const [hVal, mVal] = tm.value.split(":").map((v) => parseInt(v, 10) || 0);
        const slotIdx = Number(box.closest(".slot-row")?.dataset.slot);
        const cw = this._customState();
        if (cw && box.closest(".slot-row") && slotIdx < 6) {
          // Wochenplan: Zeitfenster des gewählten Tages
          this._hass.callService("ezaiot_bridge", "set_custom_slot", {
            entity_id: this._bridgeState.id,
            day: this._customDay ?? cw.today ?? 0,
            slot: slotIdx + 1,
            time: `${String(hVal).padStart(2, "0")}:${String(mVal).padStart(2, "0")}`,
          });
          return;
        }
        const entityId = tm.dataset.entity;
        if (!entityId) return;
        const formatted = `${String(hVal).padStart(2, "0")}:${String(mVal).padStart(2, "0")}:00`;
        this._hass.callService("time", "set_value", {
          entity_id: entityId,
          time: formatted,
        });
      };
      tm.addEventListener("change", () => {
        tm._pending = true;
        if (timer) clearTimeout(timer);
        timer = setTimeout(commitTime, 1200);
      });
      tm.addEventListener("blur", () => {
        if (tm._pending) commitTime();
      });
      tm.addEventListener("keydown", (e) => {
        if (e.key === "Enter") commitTime();
      });
    });

    // Display immer aus: sofort an die Bridge (die schickt es ans Thermostat)
    const dimOff = this.shadowRoot.querySelector("#dim-off input");
    if (dimOff) {
      dimOff.addEventListener("change", () => {
        this._hass.callService("switch", dimOff.checked ? "turn_on" : "turn_off", { entity_id: dimOff.dataset.entity });
      });
    }

    this.shadowRoot.querySelectorAll(".stepper").forEach((stepper) => {
      const entityId = stepper.dataset.tempEntity;
      const updateStep = (delta) => {
        const slotRow = stepper.closest(".slot-row");
        const cw = this._customState();
        if (cw && slotRow && Number(slotRow.dataset.slot) < 6) {
          const d = this._customDay ?? cw.today ?? 0;
          const idx = Number(slotRow.dataset.slot);
          const cur = Number(cw.week[String(d)][idx][2]);
          const next = Math.min(35, Math.max(5, +(cur + delta * 0.5).toFixed(1)));
          this._hass.callService("ezaiot_bridge", "set_custom_slot", {
            entity_id: this._bridgeState.id,
            day: d,
            slot: idx + 1,
            temperature: next,
          });
          return;
        }
        if (!entityId || !this._hass.states[entityId]) return;
        const st = this._hass.states[entityId];
        const cur = parseFloat(st.state);
        if (isNaN(cur)) return;
        // Helligkeit: 1–100 % in 1er-Schritten, Temperaturen: 5–30 °C in 0,5er-Schritten
        const isBrightness = stepper.id === "brightness-stepper";
        const step = st.attributes.step || (isBrightness ? 1 : 0.5);
        const min = st.attributes.min ?? (isBrightness ? 1 : 5);
        const max = st.attributes.max ?? (isBrightness ? 100 : 30);
        const next = Math.min(max, Math.max(min, +(cur + delta * step).toFixed(1)));
        this._hass.callService("number", "set_value", {
          entity_id: entityId,
          value: next,
        });
      };
      stepper.querySelector(".dec").addEventListener("click", () => updateStep(-1));
      stepper.querySelector(".inc").addEventListener("click", () => updateStep(1));
    });

    const toggle = this.shadowRoot.querySelector("#auto-dim-toggle");
    toggle.addEventListener("click", () => {
      const entityId = toggle.dataset.entity;
      if (!entityId) return;
      this._hass.callService("switch", "toggle", { entity_id: entityId });
    });

    const saveBtn = this.shadowRoot.querySelector("#save-all-btn");
    saveBtn.addEventListener("click", async () => {
      const buttons = Array.from(
        new Set([resolved.sendScheduleBtn, resolved.sendDisplayBtn].filter(Boolean))
      );
      for (const btnId of buttons) {
        await this._hass.callService("button", "press", { entity_id: btnId });
      }
      saveBtn.style.borderColor = "#43a047";
      setTimeout(() => {
        saveBtn.style.borderColor = "";
      }, 1200);
    });
  }

  set hass(hass) {
    if (!hass || !hass.states) return;
    if (hass[GUARD_RAW]) hass = hass[GUARD_RAW];
    this._rawHass = hass;
    if (this._hub) this._hub.card.hass = hass;
    hass = this._guardHass(hass);
    this._hass = hass;
    currentLang = hass.locale?.language || hass.language || currentLang;
    if (this.config?.demo) {
      this._renderDemo(hass);
      return;
    }
    // „Wer sieht es“: Karte ausblenden, außer in der Editor-Vorschau (dort mit Hinweis)
    this._preview = ezIsPreview(this);
    const cardVisible = ezVisibleFor(this.config?.visible_users, this.config?.visible_mode, hass);
    this.style.display = cardVisible || this._preview ? "" : "none";
    if (!cardVisible && !this._preview) return;

    try {
      const resolved = this._resolveEntities(hass);

      if (!this._built) {
        this._buildDOM(hass, resolved);
      }

      if (this._thermostatCard) {
        this._thermostatCard.hass = hass;
      }
      if (this._pzDial) {
        if (this.config.floor_position !== "dial") this._pzFloor = null;
        this._updatePrismDial(hass);
      }
      const haCard = this.shadowRoot.querySelector("ha-card");
      haCard?.classList.toggle("restricted", !!this._restrict);
      if (haCard) ezHiddenNote(haCard, !cardVisible, hass);
      // Prism automatisch: Theme-Wechsel in Home Assistant sofort übernehmen
      if (haCard && cardStyle(this.config.card_style) === "prism_auto") {
        haCard.classList.toggle("light", prismLight("prism_auto", hass));
      }

      const chipRow = this.shadowRoot.querySelector("#chip-row");
      const chips = [];
      let floorInDial = false;
      if (this.config.floor_position === "dial") {
        floorInDial = this._renderFloorInDial(hass, resolved.floorSensor);
        if (!floorInDial) {
          // Thermostat-Kreis rendert asynchron: kurz erneut versuchen. Klappt es
          // nach 5 s nicht (z. B. geänderter HA-Aufbau), Schildchen als Rückfall.
          if (Date.now() - (this._builtAt || 0) < 5000) {
            floorInDial = true;
            clearTimeout(this._floorRetry);
            this._floorRetry = setTimeout(() => {
              if (this._hass) this.hass = this._hass;
            }, 250);
          }
        }
      }
      if (!floorInDial && resolved.floorSensor && hass.states[resolved.floorSensor]) {
        const fs = hass.states[resolved.floorSensor];
        const unit = fs.attributes.unit_of_measurement || "°C";
        chips.push({
          entity: resolved.floorSensor,
          icon: "mdi:thermometer-lines",
          label: `${fs.state} ${unit}`,
          open: false,
        });
      }
      // Türen vor Fenstern
      const contacts = [
        ...this.config.door_sensors.map((id) => ({ id, kind: "door" })),
        ...this.config.window_sensors.map((id) => ({ id, kind: "window" })),
      ];
      for (const { id, kind } of contacts) {
        const cs = hass.states[id];
        if (!cs) continue;
        const isOpen = cs.state === "on" || cs.state === "open";
        const custom = (this.config.contact_names || {})[id];
        const label =
          custom && String(custom).trim()
            ? String(custom).trim()
            : (cs.attributes.friendly_name || id)
                .replace(kind === "door" ? /^(T(ü|ue)r|Door)\s*/i : /^(Fenster|Window)\s*/i, "")
                .trim();
        const icon =
          kind === "door"
            ? isOpen ? "mdi:door-open" : "mdi:door-closed"
            : isOpen ? "mdi:window-open-variant" : "mdi:window-closed-variant";
        chips.push({ entity: id, icon, label, open: isOpen, kind });
      }
      // Countdown der Fensterabschaltung (Bridge-Schalter liefert off_at/restore_at)
      // Er steht im Thermostat-Kreis statt „Leerlauf“/„Heizen“, als Schildchen nur als Rückfall.
      let cd = null;
      if (this.config.show_countdown === true && resolved.guardSwitch) {
        const gs = hass.states[resolved.guardSwitch];
        const ga = gs?.attributes || {};
        if (gs?.state === "on") {
          if (ga.restore_at) {
            cd = { entity: resolved.guardSwitch, icon: "mdi:timer-sand", label: t(hass).cd.on_in, until: ga.restore_at, open: false };
          } else if (ga.heizung_pausiert) {
            cd = { entity: resolved.guardSwitch, icon: "mdi:radiator-off", label: t(hass).cd.paused, open: true };
          } else if (ga.off_at) {
            cd = { entity: resolved.guardSwitch, icon: "mdi:timer-sand", label: t(hass).cd.off_in, until: ga.off_at, open: true };
          }
        }
      }
      let cdInDial = this._renderCountdownInDial(cd);
      if (cd && !cdInDial && Date.now() - (this._builtAt || 0) < 5000) {
        // Kreis rendert asynchron: kurz erneut versuchen
        cdInDial = true;
        clearTimeout(this._cdRetry);
        this._cdRetry = setTimeout(() => {
          if (this._hass) this.hass = this._hass;
        }, 250);
      }
      if (cd && !cdInDial) chips.push(cd);
      if (cd?.until && cdInDial && !this._cdTimer) this._tickCountdown();
      if (this._restrict) {
        const rs = t(hass).rs;
        const r = this._restrict;
        chips.push({
          entity: "",
          icon: r.mode === "view" ? "mdi:eye-lock-outline" : "mdi:account-lock-outline",
          label: r.mode === "range" ? fmt(rs.chip_range, { r: fmtNum(r.range, hass) }) : r.mode === "profile" ? rs.chip_profile : rs.chip_view,
          open: false,
        });
      }
      // Nur neu zeichnen, wenn sich etwas geändert hat (sonst bricht ein langer Druck ab)
      const chipSig = JSON.stringify(chips);
      if (chipSig !== this._chipSig) {
      this._chipSig = chipSig;
      const prismChips = cardStyle(this.config.card_style) !== "classic";
      chipRow.innerHTML = chips
        .map(
          (c) => `
        <div class="info-chip ${c.open ? "open" : ""}" data-more-info="${escapeHtml(c.entity)}" title="${escapeHtml(c.until ? c.label.replace("{t}", "") : c.label)}">
          ${c.kind && prismChips ? pzContactIcon(c.kind, c.open) : `<ha-icon icon="${c.icon}"></ha-icon>`}
          <span${c.until ? ` data-until="${escapeHtml(c.until)}" data-tpl="${escapeHtml(c.label)}"` : ""}>${escapeHtml(c.until ? fmtCountdown(c.label, c.until) : c.label)}</span>
        </div>
      `
        )
        .join("");
      this._tickCountdown();
      // Details erst bei langem Druck öffnen; kurzes Antippen tut nichts
      chipRow.querySelectorAll(".info-chip").forEach((el) => {
        this._bindLongPress(el, () => {
          if (!el.dataset.moreInfo) return;
          const ev = new Event("hass-more-info", { bubbles: true, composed: true });
          ev.detail = { entityId: el.dataset.moreInfo };
          this.dispatchEvent(ev);
        });
      });
      }

      const climateObj = resolved.climateObj;
      const hvacMode = climateObj?.state;
      const manualOn = this._isManualActive(climateObj);
      const lockState = resolved.lockSwitchId ? hass.states[resolved.lockSwitchId]?.state : null;
      const lockOn = lockState === "locked" || lockState === "on";
      const frostOn = resolved.frostSwitchId
        ? hass.states[resolved.frostSwitchId]?.state === "on"
        : false;

      this.shadowRoot.querySelectorAll(".mode-btn").forEach((btn) => {
        btn.classList.remove("active-blue", "active-green", "active-orange", "active-red");
        const m = btn.dataset.mode;
        if (m === "frost" && frostOn) btn.classList.add("active-blue");
        if (m === "lock") {
          if (lockOn) btn.classList.add("active-orange");
          const icon = btn.querySelector("ha-icon");
          const wanted = lockOn ? "mdi:hand-back-right-off" : "mdi:hand-back-right";
          if (icon && icon.getAttribute("icon") !== wanted) icon.setAttribute("icon", wanted);
        }
        if (m === "auto" && hvacMode === "auto") btn.classList.add("active-green");
        if (m === "heat" && manualOn) btn.classList.add("active-orange");
        if (m === "off" && hvacMode === "off") btn.classList.add("active-red");
        if (m === "off") btn.title = hvacMode === "off" ? t(hass).btn_on : t(hass).btn_off;
      });

      this._renderProfiles(hass, resolved);

      const selRow = this.shadowRoot.querySelector("#schedule-select-row");
      const sel = this.shadowRoot.querySelector("#schedule-select");
      if (resolved.scheduleSelect && hass.states[resolved.scheduleSelect]) {
        selRow.style.display = "flex";
        const st = hass.states[resolved.scheduleSelect];
        const bridge = this._profileState(hass, resolved);
        this._bridgeState = bridge;
        const opts = [...(st.attributes.options || [])];
        if (bridge && !opts.includes("custom")) opts.push("custom");
        if (sel.options.length !== opts.length) {
          sel.innerHTML = opts
            .map((o) => `<option value="${o}">${o === "custom" ? t(hass).modes.custom : scheduleModeLabel(hass, st, o)}</option>`)
            .join("");
        }
        const mode = bridge?.scheduleMode || st.state;
        if (this.shadowRoot.activeElement !== sel) sel.value = mode;
        this._updateWeekendVisibility(mode);
        this._renderCustomBox(hass, bridge);
        this._renderWeekGraph(hass, resolved, mode);
      } else {
        selRow.style.display = "none";
        this._updateWeekendVisibility(null);
        this._renderCustomBox(hass, null);
        this._renderWeekGraph(hass, resolved, null);
      }

      const customWeek = this._customState();
      const dayPlan = customWeek ? customWeek.week[String(this._customDay ?? customWeek.today ?? 0)] : null;
      resolved.slots.forEach((s, idx) => {
        const row = this.shadowRoot.querySelector(`.slot-row[data-slot="${idx}"]`);
        if (!row) return;
        const planEntry = dayPlan && idx < 6 ? dayPlan[idx] : null;
        const tState = planEntry
          ? `${String(planEntry[0]).padStart(2, "0")}:${String(planEntry[1]).padStart(2, "0")}:00`
          : s.timeId ? hass.states[s.timeId]?.state : null;
        const tm = row.querySelector(".tm");
        if (tState && tState.includes(":") && this.shadowRoot.activeElement !== tm && !tm._pending) {
          const [h, m] = tState.split(":");
          tm.value = `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
          tm._sent = tm.value;
        }

        const nState = planEntry ? String(planEntry[2]) : s.tempId ? hass.states[s.tempId]?.state : null;
        const valEl = row.querySelector(".val");
        if (nState && !isNaN(parseFloat(nState))) {
          valEl.textContent = `${parseFloat(nState).toLocaleString(detectLang(hass), {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })} °C`;
        }
      });

      const updateTimeBox = (boxId, entityId) => {
        const box = this.shadowRoot.querySelector(boxId);
        if (!box || !entityId) return;
        const st = hass.states[entityId]?.state;
        const tm = box.querySelector(".tm");
        tm.disabled = alwaysOff;
        if (st && st.includes(":") && this.shadowRoot.activeElement !== tm && !tm._pending) {
          const [h, m] = st.split(":");
          tm.value = `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
          tm._sent = tm.value;
        }
      };
      // Display immer aus: Haken setzen, Zeiten und Regler sperren
      const alwaysOff = !!resolved.displayOffId && hass.states[resolved.displayOffId]?.state === "on";
      const dimOffBox = this.shadowRoot.querySelector("#dim-off input");
      if (dimOffBox) dimOffBox.checked = alwaysOff;
      this.shadowRoot.querySelector(".dim-grid")?.classList.toggle("always-off", alwaysOff);
      this.shadowRoot.querySelector("#dim-icon")?.setAttribute("icon", alwaysOff ? "mdi:monitor-off" : "mdi:brightness-6");
      updateTimeBox("#dim-start-box", resolved.dimStartId);
      updateTimeBox("#dim-end-box", resolved.dimEndId);

      const toggle = this.shadowRoot.querySelector("#auto-dim-toggle");
      if (resolved.autoDimId && hass.states[resolved.autoDimId]) {
        toggle.classList.toggle("on", hass.states[resolved.autoDimId].state === "on");
      }

      for (const [sel, id, fmt] of [
        [".boost-dur .val", resolved.boostDurId, (v) => `${Math.round(v)} min`],
        [".boost-temp .val", resolved.boostTempId, (v) => `${v.toLocaleString(fmtLocale(hass), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} °C`],
      ]) {
        const el = this.shadowRoot.querySelector(sel);
        const v = id ? parseFloat(hass.states[id]?.state) : NaN;
        if (el && !isNaN(v)) el.textContent = fmt(v);
      }

      const bVal = this.shadowRoot.querySelector("#brightness-stepper .val");
      if (resolved.brightnessId && hass.states[resolved.brightnessId]) {
        const bState = parseFloat(hass.states[resolved.brightnessId].state);
        if (!isNaN(bState)) {
          bVal.textContent = `${Math.round(bState)} %`;
        }
      }
    } catch (err) {
      console.error("EZAIoT Card render error:", err);
    }
  }

  getCardSize() {
    return 10;
  }
}

if (!customElements.get("ezaiot-thermostat-card")) {
  customElements.define("ezaiot-thermostat-card", EzaiotThermostatCard);
}

// ---------------------------------------------------------------- Karten-Editor
// Basis-Formular wie bisher plus ein Namensfeld je eingetragenem Tür-/Fensterkontakt.
class EzaiotThermostatCardEditor extends HTMLElement {
  setConfig(config) {
    config = normalizeUserKeys(config);
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    currentLang = hass?.locale?.language || hass?.language || currentLang;
    this._render();
  }


  _contactIds(cfg) {
    const doors = normalizeContacts(cfg.door_sensors).ids;
    const windows = normalizeContacts(cfg.window_sensors).ids;
    return Array.from(new Set([...doors, ...windows]));
  }

  // Formulardaten: Kontaktlisten als reine IDs, Namen gesammelt in contact_names
  _formData() {
    const cfg = this._config || {};
    const doors = normalizeContacts(cfg.door_sensors);
    const windows = normalizeContacts(cfg.window_sensors);
    return {
      ...cfg,
      floor_position: cfg.floor_position === "chip" ? "chip" : "dial",
      show_profiles: cfg.show_profiles !== false,
      show_week_graph: weekGraphMode(cfg.show_week_graph),
      card_style: cardStyle(cfg.card_style),
      button_labels: showButtonLabels(cfg),
      door_sensors: doors.ids,
      window_sensors: windows.ids,
      contact_names: {
        ...(cfg.contact_names && typeof cfg.contact_names === "object" ? cfg.contact_names : {}),
        ...windows.names,
        ...doors.names,
      },
    };
  }

  _schema(data) {
    const base = EzaiotThermostatCard.getConfigForm();
    const schema = [...base.schema];
    const ids = this._contactIds(data);
    if (ids.length) {
      // direkt hinter den Kontaktlisten einfügen
      const idx = schema.findIndex((s) => s.name === "window_sensors");
      schema.splice(idx + 1, 0, {
        type: "expandable",
        name: "contact_names",
        title: t(this._hass).editor.contact_names,
        icon: "mdi:rename-outline",
        schema: ids.map((id) => ({ name: id, selector: { text: {} } })),
      });
    }
    return { schema, base };
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._valueChanged(ev));
      this.appendChild(this._form);
    }
    const data = this._formData();
    const key = `${detectLang(this._hass)}|${this._contactIds(data).join(",")}`;
    if (key !== this._schemaKey) {
      this._schemaKey = key;
      this._schemaCache = this._schema(data);
    }
    const { schema, base } = this._schemaCache;
    const isContact = (name) => this._contactIds(data).includes(name);
    this._form.hass = this._hass;
    this._form.data = data;
    if (this._form.schema !== schema) this._form.schema = schema;
    this._form.computeLabel = (s) => {
      if (isContact(s.name)) {
        return this._hass.states[s.name]?.attributes?.friendly_name || s.name;
      }
      return base.computeLabel(s);
    };
    this._form.computeHelper = (s) =>
      isContact(s.name) ? t(this._hass).editor.contact_names_helper : base.computeHelper(s);
    // Benutzerrechte: eigener Bereich unter dem Formular (wie in den anderen Karten)
    if (!this._perm) {
      this._perm = new EzPermPanel((patch) => {
        const value = this._formData();
        for (const [k, v] of Object.entries(patch)) {
          if (v === undefined) delete value[k];
          else value[k] = v;
        }
        this._applyValue(value);
      });
      this.appendChild(this._perm.el);
    }
    const pt = ezPermT(this._hass);
    this._perm.update(this._hass, this._config, [
      { kind: "see", prefix: "", title: pt.see, hint: pt.hint_card },
      ...(data.show_profiles ? [{ kind: "see", prefix: "profile_", title: pt.see_profile, hint: pt.hint_profile }] : []),
      { kind: "see", prefix: "schedule_", title: pt.see_schedule, hint: pt.hint_schedule },
      { kind: "control" },
      { kind: "settings" },
    ]);
  }

  _valueChanged(ev) {
    ev.stopPropagation();
    this._applyValue({ ...ev.detail.value });
  }

  _applyValue(value) {
    const ids = this._contactIds(value);
    // Nur Namen für noch eingetragene Kontakte behalten, leere entfernen
    const names = {};
    for (const [id, name] of Object.entries(value.contact_names || {})) {
      // Beim Tippen nicht kürzen (sonst verschwindet ein gerade getipptes Leerzeichen);
      // Leerzeichen am Rand entfernt die Karte erst bei der Anzeige.
      if (ids.includes(id) && name && String(name).trim()) names[id] = String(name);
    }
    if (Object.keys(names).length) value.contact_names = names;
    else delete value.contact_names;
    for (const key of ["door_sensors", "window_sensors", "visible_users", "profile_visible_users", "restricted_users", "schedule_visible_users"]) {
      if (Array.isArray(value[key]) && !value[key].length) delete value[key];
    }
    // Wochenübersicht: true = immer (wie bisher), "schedule" = mit dem Zeitplan, sonst weglassen
    const wg = weekGraphMode(value.show_week_graph);
    if (wg === "always") value.show_week_graph = true;
    else if (wg === "schedule") value.show_week_graph = "schedule";
    else delete value.show_week_graph;
    // Art der Auswahl nur mit ausgewählten Benutzern, Standard "only" nicht speichern
    for (const p of ["", "profile_", "schedule_"]) {
      if (!value[`${p}visible_users`] || value[`${p}visible_mode`] !== "except") delete value[`${p}visible_mode`];
    }
    // Ohne eingeschränkte Benutzer keine Reste der Einschränkung in der Konfiguration
    if (!value.restricted_users) {
      delete value.restricted_mode;
      delete value.restricted_range;
    } else if (ezRestrictMode(value.restricted_mode) !== "range") {
      delete value.restricted_range;
    }
    // Design: klassisch ist der Standard und wird nicht gespeichert
    if (cardStyle(value.card_style) === "classic") delete value.card_style;
    // Beschriftung nur speichern, wenn sie vom Standard des Designs abweicht
    if (typeof value.button_labels === "boolean") {
      const def = cardStyle(value.card_style) !== "classic";
      if (value.button_labels === def) delete value.button_labels;
    }
    if (value.entity) delete value.demo;
    this._config = value;
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config: value }, bubbles: true, composed: true })
    );
    this._render();
  }
}

if (!customElements.get("ezaiot-thermostat-card-editor")) {
  customElements.define("ezaiot-thermostat-card-editor", EzaiotThermostatCardEditor);
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "ezaiot-thermostat-card",
  name: "EZAIoT Thermostat Card",
  description: t(null).card_description,
  preview: true,
});

// =====================================================================
// Raum-Karte: Profile und Wochenpläne für mehrere Thermostate gleichzeitig
// =====================================================================
const RC_I18N = {
  de: {
    name: "EZAIoT Heizzeitplan Zentrale",
    description: "Profile und Wochenpläne für mehrere EZAIoT-Thermostate gleichzeitig einstellen.",
    title: "Heizzeitplan Zentrale",
    rooms: "Räume",
    all: "Alle",
    none: "Keine",
    selected: "{n} von {total} ausgewählt",
    no_rooms: "Keine Thermostate mit EZAIoT Bridge gefunden.",
    demo: "Vorschau mit Beispielräumen",
    profiles: "Profile",
    profiles_hint: "Antippen: in allen gewählten Räumen umstellen, die das Profil haben · Lang drücken: Zeitraum, Umbenennen, Löschen",
    count: "{n}/{total}",
    new_profile: "Neues Profil in gewählten Räumen",
    name_placeholder: "Name, z. B. Urlaub",
    period_from: "Von",
    period_to: "Bis",
    period_save: "Zeitraum setzen",
    period_clear: "Zeitraum entfernen",
    rename: "Umbenennen",
    delete: "Löschen",
    cancel: "Abbrechen",
    mode: "Zeitplan-Modus",
    apply: "Übernehmen",
    week: "Wochenplan",
    copy_from: "Plan von",
    active_mark: "aktiv",
    loading: "Plan wird geladen …",
    copy_do: "In gewählte Räume kopieren",
    copy_hint: "Kopiert den angezeigten Plan ins aktive Profil der gewählten Räume und stellt dort „{mode}“ ein.",
    copy_to: "Nach",
    dest_active: "Aktives Profil",
    dest_new: "Neues Profil …",
    dest_new_name: "Name",
    copy_hint_profile: "Kopiert den angezeigten Plan ins Profil „{name}“ der gewählten Räume (Modus „{mode}“). Fehlt es in einem Raum, wird es dort angelegt. Ans Thermostat geht er nur, wo „{name}“ aktiv ist.",
    copy_hint_new: "Legt in den gewählten Räumen ein neues Profil mit dem angezeigten Plan an (Modus „{mode}“). Es wird nicht aktiviert.",
    copy_need_name: "Bitte einen Namen für das neue Profil eingeben.",
    slot_title: "Zeitfenster für alle setzen",
    g_work5: "Mo–Fr",
    g_we5: "Sa–So",
    g_work6: "Mo–Sa",
    g_we6: "So",
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    workdays: "Mo–Fr",
    weekend: "Sa–So",
    every_day: "Alle Tage",
    slot: "Zeitfenster",
    time: "Uhrzeit",
    temperature: "Temperatur",
    slot_do: "Setzen",
    slot_hint_custom: "Vorausgefüllt mit dem Plan oben. Ändert den Wochenplan im aktiven Profil der gewählten Räume (wirkt im Modus Benutzerdefiniert).",
    send_title: "Wochenplan jetzt senden",
    send_now: "Jetzt an {n} Räume senden",
    send_what: "Wochenplan gesendet",
    send_hint: "Räume im Modus „Benutzerdefiniert“ bekommen ihren Plan zu den Übertragungszeiten (z. B. 9:00 und 18:00). Hiermit geht er sofort raus; nur Räume im Modus „Benutzerdefiniert“ sind dabei.",
    slot_hint_device: "Vorausgefüllt mit dem Plan oben. Ändert den Zeitplan im aktiven Profil der gewählten Räume.",
    toggle: "Ein- oder ausklappen",
    close: "Schließen",
    display: "Display",
    display_off: "Display immer aus (0:00–0:00)",
    display_off_hint: "Gilt für die gewählten Räume und geht sofort ans Thermostat. Solange der Haken gesetzt ist, lassen sich die Display-Zeiten nicht ändern. Ohne Haken: aus von 20:00 bis 8:00.",
    display_on_done: "Display immer aus",
    display_off_done: "Display aus 20:00–8:00",
    e_show_display: "Bereich „Display immer aus“ anzeigen",
    boost: "Boost",
    boost_start: "Boost starten",
    boost_stop: "Boost beenden",
    done: "{what}: {ok} {rooms}",
    room_one: "Raum",
    room_many: "Räume",
    skipped: "übersprungen: {list}",
    failed: "Fehler: {list}",
    no_selection: "Bitte zuerst Räume auswählen.",
    pick_rooms: "Tippe oben auf einen oder mehrere Räume. Dann kannst du für sie Profile, Zeitplan-Modus, Wochenplan, Display und Boost einstellen.",
    already: "{what}: schon in allen Räumen aktiv",
    base_skip: "Grundprofil in: {list} – dort wird kein Zeitraum gesetzt.",
    no_profile: "kein Profil",
    custom_badge: "Benutzerdefiniert",
    boost_badge: "Boost",
    pick_days: "Bitte mindestens einen Tag wählen.",
    pick_value: "Bitte Uhrzeit oder Temperatur angeben.",
    confirm_title: "Diese Tage werden überschrieben:",
    confirm_same: "bleibt gleich",
    confirm_profile: "Geändert wird das aktive Profil: {list}",
    confirm_other: "Achtung: Angezeigt wird „{shown}“, geändert wird aber das aktive Profil.",
    confirm_do: "Überschreiben",
    // Editor
    e_title: "Titel (optional)",
    e_entities: "Thermostate",
    e_preselect: "Beim Laden ausgewählte Räume",
    e_pre_all: "Alle Räume",
    e_pre_none: "Keine",
    e_start_collapsed: "Beim Öffnen des Dashboards eingeklappt",
    e_schedule_visible_users: "Wer sieht die Zentrale (Ausklappen)",
    h_schedule_visible_users: "Keine Auswahl = alle Benutzer. Wer sie nicht sehen darf, bekommt keinen Pfeil zum Ausklappen; die Zentrale bleibt für ihn eingeklappt.",
    h_restricted_mode: "Einstellungen, Zeitpläne, Display, Boost und Sicherung der Zentrale sind für diese Benutzer gesperrt. Bei „Nur das Profil wechseln“ dürfen sie Profile umstellen, aber nicht anlegen, umbenennen oder löschen.",
    e_card_style: "Design",
    e_show_mode: "Bereich „Zeitplan-Modus“ anzeigen",
    e_show_week: "Bereich „Wochenplan“ anzeigen",
    e_show_boost: "Bereich „Boost“ anzeigen",
    e_show_backup: "Bereich „Sicherung“ anzeigen (Export/Import)",
    h_title: "Leer lassen für „Heizzeitplan Zentrale“.",
    e_icon_color: "Farbe der Symbole",
    e_text_color: "Farbe der Texte",
    h_icon_color: "Leer = Standard (blau). Statusfarben (grün = gewählt, orange = heizt) bleiben.",
    h_text_color: "Leer = Standard (weiß, im hellen Design dunkel).",
    h_card_style: "Wie bei der Thermostat-Karte: „Klassisch“ oder Glas (hell, dunkel oder automatisch, folgt Home Assistant).",
    h_entities: "Leer lassen = alle Thermostate der EZAIoT Bridge. Sonst nur die gewählten, in dieser Reihenfolge.",
    h_preselect: "Welche Räume beim Laden schon angehakt sind. Änderungen gelten immer nur für die angehakten Räume.",
    h_start_collapsed: "An: Die Zentrale ist beim Öffnen des Dashboards nur ein Button. Aus: Der zuletzt gewählte Zustand bleibt erhalten.",
    h_show_mode: "Zeitplan-Modus der gewählten Räume umstellen (z. B. auf Benutzerdefiniert).",
    h_show_week: "Wochenplan-Grafik und Bearbeiten der Zeitfenster für die gewählten Räume.",
    h_show_display: "Haken „Display immer aus“ für die gewählten Räume. Erscheint nur, wenn ein Thermostat die Funktion hat.",
    h_show_boost: "Boost für die gewählten Räume starten und beenden.",
    h_show_backup: "Profile und Zeitpläne als Datei sichern und wieder einspielen. Standardmäßig aus.",
    backup: "Sicherung",
    export: "Exportieren",
    import: "Importieren",
    import_replace: "Vorhandene Profile ersetzen (sonst zusammenführen)",
    backup_hint: "Exportiert die Profile der gewählten Räume als Datei. Beim Importieren bekommt jeder Raum seine Profile aus der Datei. Enthält sie nur einen Raum, bekommen alle gewählten Räume diese Profile.",
    exported: "{n} {rooms} exportiert",
    import_bad: "Die Datei enthält keine EZAIoT-Profile.",
  },
  en: {
    name: "EZAIoT Heating plan hub",
    description: "Set profiles and week plans for several EZAIoT thermostats at once.",
    title: "Heating plan hub",
    rooms: "Rooms",
    all: "All",
    none: "None",
    selected: "{n} of {total} selected",
    no_rooms: "No thermostats with EZAIoT Bridge found.",
    demo: "Preview with example rooms",
    profiles: "Profiles",
    profiles_hint: "Tap: switch all selected rooms that have the profile · Long press: period, rename, delete",
    count: "{n}/{total}",
    new_profile: "New profile in selected rooms",
    name_placeholder: "Name, e.g. Vacation",
    period_from: "From",
    period_to: "To",
    period_save: "Set period",
    period_clear: "Remove period",
    rename: "Rename",
    delete: "Delete",
    cancel: "Cancel",
    mode: "Schedule mode",
    apply: "Apply",
    week: "Week plan",
    copy_from: "Plan of",
    active_mark: "active",
    loading: "Loading plan …",
    copy_do: "Copy to selected rooms",
    copy_hint: "Copies the plan shown into the active profile of the selected rooms and sets “{mode}” there.",
    copy_to: "To",
    dest_active: "Active profile",
    dest_new: "New profile …",
    dest_new_name: "Name",
    copy_hint_profile: "Copies the plan shown into the profile “{name}” of the selected rooms (mode “{mode}”). Rooms without it get it created. It is only sent to the thermostat where “{name}” is active.",
    copy_hint_new: "Creates a new profile with the plan shown in the selected rooms (mode “{mode}”). It is not activated.",
    copy_need_name: "Please enter a name for the new profile.",
    slot_title: "Set a slot for all",
    g_work5: "Mon–Fri",
    g_we5: "Sat–Sun",
    g_work6: "Mon–Sat",
    g_we6: "Sun",
    days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    workdays: "Mon–Fri",
    weekend: "Sat–Sun",
    every_day: "Every day",
    slot: "Slot",
    time: "Time",
    temperature: "Temperature",
    slot_do: "Set",
    slot_hint_custom: "Prefilled from the plan above. Changes the week plan in the active profile of the selected rooms (applies in Custom mode).",
    send_title: "Send the week plan now",
    send_now: "Send now to {n} rooms",
    send_what: "Week plan sent",
    send_hint: "Rooms in Custom mode get their plan at the transfer times (e.g. 9:00 and 18:00). This sends it right away; only rooms in Custom mode are included.",
    slot_hint_device: "Prefilled from the plan above. Changes the schedule in the active profile of the selected rooms.",
    toggle: "Collapse or expand",
    close: "Close",
    display: "Display",
    display_off: "Display always off (0:00–0:00)",
    display_off_hint: "Applies to the selected rooms and is sent to the thermostat right away. While ticked, the display times cannot be changed. Without the tick: off from 20:00 to 8:00.",
    display_on_done: "Display always off",
    display_off_done: "Display off 20:00–8:00",
    e_show_display: "Show \"Display always off\" section",
    boost: "Boost",
    boost_start: "Start boost",
    boost_stop: "Stop boost",
    done: "{what}: {ok} {rooms}",
    room_one: "room",
    room_many: "rooms",
    skipped: "skipped: {list}",
    failed: "errors: {list}",
    no_selection: "Please select rooms first.",
    pick_rooms: "Tap one or more rooms above. Then you can set profiles, schedule mode, week plan, display and boost for them.",
    already: "{what}: already active in all rooms",
    base_skip: "Base profile in: {list} – no period is set there.",
    no_profile: "no profile",
    custom_badge: "Custom",
    boost_badge: "Boost",
    pick_days: "Please select at least one day.",
    pick_value: "Please enter a time or a temperature.",
    confirm_title: "These days will be overwritten:",
    confirm_same: "unchanged",
    confirm_profile: "Changes the active profile: {list}",
    confirm_other: "Note: “{shown}” is shown, but the active profile is changed.",
    confirm_do: "Overwrite",
    e_title: "Title (optional)",
    e_entities: "Thermostats",
    e_preselect: "Rooms selected on load",
    e_pre_all: "All rooms",
    e_pre_none: "None",
    e_start_collapsed: "Collapsed when opening the dashboard",
    e_schedule_visible_users: "Who sees the hub (expand)",
    h_schedule_visible_users: "No selection = all users. Users who may not see it get no arrow to expand it; the hub stays collapsed for them.",
    h_restricted_mode: "Hub settings, schedules, display, boost and backup are locked for these users. With “Only switch the profile” they can still switch profiles, but not create, rename or delete them.",
    e_card_style: "Design",
    e_show_mode: "Show \"Schedule mode\" section",
    e_show_week: "Show \"Week plan\" section",
    e_show_boost: "Show \"Boost\" section",
    e_show_backup: "Show \"Backup\" section (export/import)",
    h_title: "Leave empty for \"Heating plan hub\".",
    e_icon_color: "Icon colour",
    e_text_color: "Text colour",
    h_icon_color: "Empty = default (blue). Status colours (green = selected, orange = heating) stay.",
    h_text_color: "Empty = default (white, dark in the light design).",
    h_card_style: "Same as the thermostat card: \"Classic\" or glass (light, dark or automatic, follows Home Assistant).",
    h_entities: "Leave empty = all EZAIoT Bridge thermostats. Otherwise only the selected ones, in this order.",
    h_preselect: "Which rooms are already ticked on load. Changes always apply to the ticked rooms only.",
    h_start_collapsed: "On: the hub is just a button when you open the dashboard. Off: the last state is kept.",
    h_show_mode: "Change the schedule mode of the selected rooms (e.g. to custom).",
    h_show_week: "Week plan graph and editing of the time slots for the selected rooms.",
    h_show_display: "\"Display always off\" checkbox for the selected rooms. Only shown if a thermostat supports it.",
    h_show_boost: "Start and stop boost for the selected rooms.",
    h_show_backup: "Save profiles and schedules to a file and restore them. Off by default.",
    backup: "Backup",
    export: "Export",
    import: "Import",
    import_replace: "Replace existing profiles (otherwise merge)",
    backup_hint: "Exports the profiles of the selected rooms to a file. On import, every room gets its own profiles from the file. If it contains only one room, all selected rooms get these profiles.",
    exported: "{n} {rooms} exported",
    import_bad: "The file contains no EZAIoT profiles.",
  },
};
// Einzahl, wenn nur ein Raum gewählt ist
const RC_I18N_ONE = {
  de: {
    profiles_hint: "Antippen: im gewählten Raum umstellen · Lang drücken: Zeitraum, Umbenennen, Löschen",
    new_profile: "Neues Profil im gewählten Raum",
    copy_do: "In den gewählten Raum kopieren",
    copy_hint: "Kopiert den angezeigten Plan ins aktive Profil des gewählten Raums und stellt dort „{mode}“ ein.",
    copy_hint_profile: "Kopiert den angezeigten Plan ins Profil „{name}“ des gewählten Raums (Modus „{mode}“). Fehlt es dort, wird es angelegt. Ans Thermostat geht er nur, wenn „{name}“ aktiv ist.",
    copy_hint_new: "Legt im gewählten Raum ein neues Profil mit dem angezeigten Plan an (Modus „{mode}“). Es wird nicht aktiviert.",
    slot_hint_custom: "Vorausgefüllt mit dem Plan oben. Ändert den Wochenplan im aktiven Profil des gewählten Raums (wirkt im Modus Benutzerdefiniert).",
    send_now: "Jetzt an den Raum senden",
    slot_hint_device: "Vorausgefüllt mit dem Plan oben. Ändert den Zeitplan im aktiven Profil des gewählten Raums.",
    display_off_hint: "Gilt für den gewählten Raum und geht sofort ans Thermostat. Solange der Haken gesetzt ist, lassen sich die Display-Zeiten nicht ändern. Ohne Haken: aus von 20:00 bis 8:00.",
    backup_hint: "Exportiert die Profile des gewählten Raums als Datei. Beim Importieren bekommt der Raum die Profile aus der Datei.",
  },
  en: {
    profiles_hint: "Tap: switch the selected room · Long press: period, rename, delete",
    new_profile: "New profile in selected room",
    copy_do: "Copy to the selected room",
    copy_hint: "Copies the plan shown into the active profile of the selected room and sets “{mode}” there.",
    copy_hint_profile: "Copies the plan shown into the profile “{name}” of the selected room (mode “{mode}”). If it doesn't exist there, it is created. It is only sent to the thermostat if “{name}” is active.",
    copy_hint_new: "Creates a new profile with the plan shown in the selected room (mode “{mode}”). It is not activated.",
    slot_hint_custom: "Prefilled from the plan above. Changes the week plan in the active profile of the selected room (applies in Custom mode).",
    send_now: "Send now to the room",
    slot_hint_device: "Prefilled from the plan above. Changes the schedule in the active profile of the selected room.",
    display_off_hint: "Applies to the selected room and is sent to the thermostat right away. While ticked, the display times cannot be changed. Without the tick: off from 20:00 to 8:00.",
    backup_hint: "Exports the profiles of the selected room to a file. On import, the room gets the profiles from the file.",
  },
};
const rcTempText = (value, hass) => {
  const n = parseFloat(value);
  if (!Number.isFinite(n)) return "-- °C";
  return `${n.toLocaleString(fmtLocale(hass), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} °C`;
};
const rcT = (hass, n) => {
  const lang = detectLang(hass);
  return n === 1 ? { ...RC_I18N[lang], ...RC_I18N_ONE[lang] } : RC_I18N[lang];
};

const RC_DEMO = [
  { displayOff: "demo.living_display", id: "demo.living", name: "Wohnzimmer", profiles: [{ name: "Normal", icon: "mdi:home-outline", default: true }, { name: "Urlaub", icon: "mdi:beach" }, { name: "Homeoffice", icon: "mdi:laptop" }], selected: "Normal", mode: "5_2", temp: 21.2, heating: true },
  { id: "demo.bath", name: "Bad", profiles: [{ name: "Normal", icon: "mdi:home-outline", default: true }, { name: "Urlaub", icon: "mdi:beach" }], selected: "Normal", mode: "custom", temp: 23.4, heating: false, displayOff: "demo.bath_display", displayOffOn: true },
  { displayOff: "demo.office_display", id: "demo.office", name: "Büro", profiles: [{ name: "Normal", icon: "mdi:home-outline", default: true }, { name: "Homeoffice", icon: "mdi:laptop" }], selected: "Homeoffice", mode: "7", temp: 20.1, heating: true, boost: true },
  { id: "demo.kids", name: "Kinderzimmer", profiles: [{ name: "Normal", icon: "mdi:home-outline", default: true }, { name: "Urlaub", icon: "mdi:beach" }], selected: "Urlaub", mode: "5_2", temp: 19.6, heating: false },
];

// Beispiel-Zeitpläne für die Vorschau (8 Zeitfenster: 6 Werktage, 2 Wochenende)
const RC_DEMO_SLOTS = {
  normal: [[6, 0, 21], [8, 30, 18], [12, 0, 20], [14, 0, 18], [17, 0, 21.5], [22, 0, 17.5], [8, 0, 21], [22, 30, 17.5]],
  away: [[6, 0, 17], [8, 30, 17], [12, 0, 17], [14, 0, 17], [17, 0, 17], [22, 0, 16], [8, 0, 17], [22, 30, 16]],
  office: [[6, 30, 21], [9, 0, 21.5], [12, 0, 21.5], [14, 0, 21.5], [17, 30, 22], [22, 0, 18], [8, 30, 21], [23, 0, 18]],
};

/** Wochenplan aus dem Geräte-Zeitplan: Werktage = Zeitfenster 1–6, Sa/So = Tag und Nacht (wie die Bridge). */
const rcWeekFromSlots = (slots) => {
  const night = slots[7];
  const nm = night[0] * 60 + night[1];
  const we = [slots[6], night, ...[1, 2, 3, 4].map((i) => {
    const m = Math.min(nm + i, 1439);
    return [Math.floor(m / 60), m % 60, night[2]];
  })];
  const week = {};
  for (let d = 0; d < 7; d++) week[String(d)] = (d >= 5 ? we : slots.slice(0, 6)).map((s) => [...s]);
  return week;
};

/** Plan eines Profils (aus export_profiles) für die Wochenübersicht im gewünschten Modus. */
const rcPlan = (prof, mode) => {
  if (!prof || !Array.isArray(prof.slots) || prof.slots.length < 8) return null;
  const conv = (arr) =>
    (arr || [])
      .map((s) => [Number(s[0]) * 60 + Number(s[1]), Number(s[2])])
      .filter((s) => !isNaN(s[0]) && !isNaN(s[1]))
      .sort((a, b) => a[0] - b[0]);
  if (mode === "custom") {
    const week = prof.week || rcWeekFromSlots(prof.slots);
    return [0, 1, 2, 3, 4, 5, 6].map((d) => conv(week[String(d)]));
  }
  const work = conv(prof.slots.slice(0, 6));
  const we = conv(prof.slots.slice(6, 8));
  if (mode === "7") return Array(7).fill(work);
  if (mode === "6_1") return [work, work, work, work, work, work, we];
  return [work, work, work, work, work, we, we];
};

/** Tage einer Gruppe im Geräte-Zeitplan (work = Zeitfenster 1–6, we = 7/8). */
const rcGroupDays = (mode, group) => {
  if (mode === "7") return [];
  const split = mode === "6_1" ? 6 : 5;
  return [0, 1, 2, 3, 4, 5, 6].filter((d) => (group === "we" ? d >= split : d < split));
};

/** Lang drücken (eigenständig für die Raum-Karte). */
const rcLongPress = (el, fn, delay = 500) => {
  let timer = null;
  let sx = 0;
  let sy = 0;
  el._lp = false;
  const cancel = () => {
    if (timer) clearTimeout(timer);
    timer = null;
  };
  el.addEventListener("pointerdown", (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return;
    el._lp = false;
    sx = ev.clientX;
    sy = ev.clientY;
    cancel();
    timer = setTimeout(() => {
      timer = null;
      el._lp = true;
      fn();
    }, delay);
  });
  el.addEventListener("pointermove", (ev) => {
    if (Math.abs(ev.clientX - sx) > 10 || Math.abs(ev.clientY - sy) > 10) cancel();
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((n) => el.addEventListener(n, cancel));
  el.addEventListener("contextmenu", (ev) => ev.preventDefault());
};

/** Thermostate mit EZAIoT Bridge (über die Profil-Auswahl der Bridge). */
const rcRooms = (hass, config) => {
  const states = hass?.states || {};
  const entities = hass?.entities || {};
  // Schalter 'Display immer aus' der Bridge je Gerät
  const displayOff = {};
  for (const [eid, e] of Object.entries(entities)) {
    if (e?.platform === "ezaiot_bridge" && e.translation_key === "display_always_off" && e.device_id) displayOff[e.device_id] = eid;
  }
  const wanted = Array.isArray(config?.entities) && config.entities.length ? config.entities : null;
  const rooms = Object.keys(states)
    .filter((id) => id.startsWith("select.") && entities[id]?.platform === "ezaiot_bridge" && states[id]?.attributes?.climate_entity)
    .map((id) => {
      const st = states[id];
      const a = st.attributes;
      const climate = states[a.climate_entity];
      return {
        id,
        climate: a.climate_entity,
        name: climate?.attributes?.friendly_name || a.climate_entity,
        profiles: Array.isArray(a.profiles) ? a.profiles : [],
        selected: a.selected_profile || st.state,
        mode: a.schedule_mode,
        boost: !!a.boost,
        temp: climate?.attributes?.current_temperature,
        heating: climate?.attributes?.hvac_action === "heating",
        hvac: climate?.state,
        displayOff: displayOff[entities[id]?.device_id] || null,
        displayOffOn: states[displayOff[entities[id]?.device_id]]?.state === "on",
      };
    })
    .filter((r) => !wanted || wanted.includes(r.climate) || wanted.includes(r.id));
  if (wanted) rooms.sort((a, b) => Math.max(wanted.indexOf(a.climate), wanted.indexOf(a.id)) - Math.max(wanted.indexOf(b.climate), wanted.indexOf(b.id)));
  else rooms.sort((a, b) => a.name.localeCompare(b.name));
  return rooms;
};

class EzaiotRoomsCard extends HTMLElement {
  static getStubConfig() {
    return {};
  }

  static getConfigElement() {
    return document.createElement("ezaiot-rooms-card-editor");
  }

  setConfig(config) {
    const before = this.config?.start_collapsed;
    this.config = { preselect: "all", start_collapsed: true, show_mode: true, show_week: true, show_boost: true, show_display: true, ...(config || {}) };
    this.config.card_style = cardStyle(this.config.card_style);
    if (before !== this.config.start_collapsed) this._collapsed = undefined;
    this._sel = null;
    this._sig = null;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    // Zahnrad nur für Admins und „Wer darf Einstellungen ändern“ (einmal prüfen)
    if (this._settingsAllowed === undefined && hass?.callWS) {
      this._settingsAllowed = false;
      ezSettingsAccess(hass).then((a) => {
        if (!a.allowed) return;
        this._settingsAllowed = true;
        this._render(true);
      });
    }
    this._render();
  }

  // Editor-Vorschau sofort erkennen (wie in der Thermostat-Karte)
  set preview(value) {
    this._previewFlag = value;
    this._recheckPreview();
  }

  get preview() {
    return this._previewFlag;
  }

  connectedCallback() {
    this._recheckPreview();
  }

  _recheckPreview() {
    if (!this._hass || !this.config || this.config.popup) return;
    if (ezIsPreview(this) !== !!this._preview) this._render(true);
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  // ---------------------------------------------------------------- Daten
  _data() {
    const rooms = rcRooms(this._hass, this.config);
    const demo = !rooms.length && !Object.keys(this._hass?.entities || {}).some((id) => this._hass.entities[id]?.platform === "ezaiot_bridge");
    const list = rooms.length ? rooms : demo ? this._demoRooms() : [];
    if (this._sel === null && list.length) {
      const pre = Array.isArray(this.config.preselect_entities) ? this.config.preselect_entities : null;
      this._sel = new Set(
        pre
          ? list.filter((r) => pre.includes(r.climate) || pre.includes(r.id)).map((r) => r.id)
          : this.config.preselect === "none" ? [] : list.map((r) => r.id)
      );
      if (demo) this._sel.delete("demo.kids");
    }
    if (!this._sel) this._sel = new Set();
    // nicht mehr vorhandene Räume entfernen
    for (const id of [...this._sel]) if (!list.some((r) => r.id === id)) this._sel.delete(id);
    if (!this._ui) {
      this._ui = {
        editing: null,
        adding: false,
        mode: null,
        modeTouched: false,
        // time/temp: null = Vorgabe aus dem angezeigten Plan
        week: { source: null, days: [0, 1, 2, 3, 4], slot: 1, group: "work", dslot: 1, time: null, temp: null },
        msg: "",
        ok: "",
      };
    }
    return { list, demo, chosen: list.filter((r) => this._sel.has(r.id)) };
  }

  _demoRooms() {
    if (detectLang(this._hass) === "de") return RC_DEMO;
    const en = { Wohnzimmer: "Living room", Bad: "Bathroom", "Büro": "Office", Kinderzimmer: "Kids room", Urlaub: "Vacation", Homeoffice: "Home office" };
    const tr = (v) => en[v] || v;
    return RC_DEMO.map((r) => ({ ...r, name: tr(r.name), selected: tr(r.selected), profiles: r.profiles.map((p) => ({ ...p, name: tr(p.name) })) }));
  }

  _profiles(chosen) {
    const map = new Map();
    for (const r of chosen) {
      for (const p of r.profiles) {
        if (!map.has(p.name)) map.set(p.name, { name: p.name, icon: p.icon, rooms: [], active: [], base: [], periods: new Set() });
        const e = map.get(p.name);
        e.rooms.push(r);
        if (r.selected === p.name) e.active.push(r);
        if (p.period) e.periods.add(JSON.stringify(p.period));
        if (p.default) e.base.push(r);
      }
    }
    return [...map.values()];
  }

  // ---------------------------------------------------------------- Ein-/Ausklappen
  _collapseKey() {
    return `ezaiot-rooms-collapsed:${this.config.title || ""}:${(this.config.entities || []).join(",")}`;
  }

  // start_collapsed (Standard an): beim Öffnen immer eingeklappt; false: der letzte Zustand wird gemerkt
  _isCollapsed() {
    if (this.config.popup) return false; // als Popup immer offen
    if (!this._scheduleAllowed()) return true;
    if (this._collapsed === undefined) {
      if (this.config.start_collapsed === true) this._collapsed = true;
      else {
        try {
          this._collapsed = window.localStorage.getItem(this._collapseKey()) === "1";
        } catch (e) {
          this._collapsed = false;
        }
      }
    }
    return this._collapsed;
  }

  _scheduleAllowed() {
    // in der Editor-Vorschau sieht man immer alles
    return this._preview || ezVisibleFor(this.config.schedule_visible_users, this.config.schedule_visible_mode, this._hass);
  }

  _toggleCollapsed() {
    if (!this.config.popup && !this._scheduleAllowed()) return;
    const collapsed = !this._isCollapsed();
    this._collapsed = collapsed;
    if (this.config.start_collapsed !== true) {
      try {
        window.localStorage.setItem(this._collapseKey(), collapsed ? "1" : "0");
      } catch (e) {
        /* privater Modus: nur merken, solange die Seite offen ist */
      }
    }
    // nur Klassen umschalten, damit die Animation läuft
    this.shadowRoot.querySelector(".panel")?.classList.toggle("collapsed", collapsed);
    this.shadowRoot.querySelector(".wrap")?.classList.toggle("collapsed", collapsed);
    this.shadowRoot.querySelector(".head")?.setAttribute("aria-expanded", String(!collapsed));
  }

  // ---------------------------------------------------------------- Wochenplan
  /** Angezeigter Plan: Raum und Profil (Standard: erster gewählter Raum mit seinem aktiven Profil). */
  _source(list, chosen) {
    let parsed = null;
    try {
      parsed = this._ui.week.source ? JSON.parse(this._ui.week.source) : null;
    } catch (e) {
      parsed = null;
    }
    if (parsed) {
      const room = list.find((r) => r.id === parsed[0]);
      if (room && room.profiles.some((p) => p.name === parsed[1])) return { room, name: parsed[1] };
    }
    const room = [...chosen, ...list].find((r) => r.profiles.length);
    if (!room) return null;
    const name = room.profiles.some((p) => p.name === room.selected) ? room.selected : room.profiles[0].name;
    return { room, name };
  }

  _sourceMode(src) {
    if (!src) return "5_2";
    if (src.name === src.room.selected && src.room.mode) return src.room.mode;
    return src.room.profiles.find((p) => p.name === src.name)?.mode || "5_2";
  }

  /** Profile eines Raums (export_profiles), zwischengespeichert. */
  _planData(room) {
    if (this._demo) return this._demoPlan(room);
    this._plans = this._plans || {};
    const key = this._hass.states[room.id]?.last_updated;
    const c = this._plans[room.id];
    const stale = !c || c.key !== key || c.dirty || Date.now() - c.at > 120000;
    if (stale && !c?.loading) this._fetchPlan(room, key);
    return c?.data || null;
  }

  async _fetchPlan(room, key) {
    const c = { ...(this._plans[room.id] || {}), loading: true, key, dirty: false, at: Date.now() };
    this._plans[room.id] = c;
    try {
      const res = await this._hass.callWS({
        type: "call_service",
        domain: "ezaiot_bridge",
        service: "export_profiles",
        target: { entity_id: room.id },
        return_response: true,
      });
      c.data = res?.response?.[room.id] || null;
    } catch (err) {
      c.data = c.data || null;
    }
    c.loading = false;
    c.at = Date.now();
    this._planVer = (this._planVer || 0) + 1;
    this._render();
  }

  _demoPlan(room) {
    const kind = (name) => (/urlaub|vacation/i.test(name) ? "away" : /office/i.test(name) ? "office" : "normal");
    return {
      selected: room.selected,
      profiles: room.profiles.map((p) => {
        const slots = RC_DEMO_SLOTS[kind(p.name)].map((s) => [...s]);
        const week = rcWeekFromSlots(slots);
        if (room.mode === "custom") {
          week["2"] = [[6, 0, 21], [8, 30, 18], [13, 0, 21], [15, 0, 18], [17, 0, 22], [22, 0, 17.5]];
          week["4"][4] = [16, 0, 22];
        }
        return { name: p.name, mode: p.name === room.selected ? room.mode : "5_2", slots, week };
      }),
    };
  }

  // ---------------------------------------------------------------- Aktionen
  /** Dienst für mehrere Räume nacheinander aufrufen, Ergebnis als Text. */
  // „Wer darf bedienen“: null = alles erlaubt, "profile" = nur Profil wechseln, "view" = nur ansehen.
  // Nicht im Popup der Thermostat-Karte (die prüft selbst) und nicht in der Editor-Vorschau.
  _restriction() {
    if (!this.config || this.config.popup || this._preview) return null;
    const users = Array.isArray(this.config.restricted_users) ? this.config.restricted_users : [];
    if (!users.includes(this._hass?.user?.id)) return null;
    return this.config.restricted_mode === "profile" ? "profile" : "view";
  }

  async _run(what, rooms, service, dataFor, skipped = []) {
    const tr = rcT(this._hass);
    if (this._busy) return;
    // Sperre: nur der Profilwechsel ist bei „profile“ erlaubt, sonst nichts
    const rs = this._restriction();
    if (rs && !(rs === "profile" && service === "select_profile")) {
      this._ui.ok = "";
      this._ui.msg = t(this._hass).rs[rs];
      return this._render(true);
    }
    this._ui.msg = "";
    this._ui.ok = "";
    if (!this._sel.size) {
      this._ui.msg = tr.no_selection;
      return this._render(true);
    }
    if (this._demo) {
      this._ui.ok = fmt(tr.done, { what, ok: rooms.length, rooms: rooms.length === 1 ? tr.room_one : tr.room_many });
      return this._render(true);
    }
    this._busy = true;
    this._render(true);
    let ok = 0;
    const failed = [];
    for (const r of rooms) {
      try {
        const [domain, name] = service.includes(".") ? service.split(".") : ["ezaiot_bridge", service];
        await this._hass.callService(domain, name, { entity_id: r.id, ...(dataFor ? dataFor(r) : {}) });
        ok += 1;
      } catch (err) {
        failed.push(`${r.name} (${err?.message || err})`);
      }
    }
    this._busy = false;
    for (const r of rooms) if (this._plans?.[r.id]) this._plans[r.id].dirty = true;
    const parts = [fmt(tr.done, { what, ok, rooms: ok === 1 ? tr.room_one : tr.room_many })];
    if (skipped.length) parts.push(fmt(tr.skipped, { list: skipped.join(", ") }));
    this._ui.ok = parts.join(" · ");
    this._ui.msg = failed.length ? fmt(tr.failed, { list: failed.join(", ") }) : "";
    this._render(true);
  }

  _isoDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  _formatPeriod(per) {
    if (!per?.start || !per?.end) return "";
    const lang = fmtLocale(this._hass);
    const f = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString(lang, { day: "numeric", month: "numeric", timeZone: "UTC" });
    return `${f(per.start)} – ${f(per.end)}`;
  }

  // ---------------------------------------------------------------- Darstellung
  _render(force = false) {
    if (!this.shadowRoot || !this._hass || !this.config) return;
    // „Wer sieht es“: Karte ausblenden, außer in der Editor-Vorschau (dort mit Hinweis)
    this._preview = !this.config.popup && ezIsPreview(this);
    this._hiddenForMe = !ezVisibleFor(this.config.visible_users, this.config.visible_mode, this._hass);
    this.style.display = !this._hiddenForMe || this._preview ? "" : "none";
    if (this._hiddenForMe && !this._preview) return;
    const rs = this._restriction();
    const { list, demo, chosen } = this._data();
    this._demo = demo;
    const ui0 = this._ui;
    // Angezeigter Plan (Raum · Profil); der Modus folgt ihm, bis er von Hand gewählt wird
    const src = this.config.show_week || this.config.show_mode ? this._source(list, chosen) : null;
    if (!ui0.modeTouched || !this.config.show_mode) ui0.mode = this._sourceMode(src);
    const w0 = ui0.week;
    if (ui0.mode === "7") w0.group = "work";
    const allowed = w0.group === "we" ? [7, 8] : [1, 2, 3, 4, 5, 6];
    if (!allowed.includes(Number(w0.dslot))) w0.dslot = allowed[0];
    const pdata = src && this.config.show_week ? this._planData(src.room) : null;
    const minute = Math.floor(Date.now() / 60000);
    const style = this.config.card_style;
    const cardClass = style === "classic" ? "" : "prism" + (prismLight(style, this._hass) ? " light" : "");
    const sig = JSON.stringify([list, [...this._sel], this._ui, !!this._busy, detectLang(this._hass), this.config, cardClass,
      this._planVer || 0, minute, src && [src.room.id, src.name], !!pdata]);
    if (!force && sig === this._sig) return;
    // Eingaben nicht zerstören, solange getippt wird
    const active = this.shadowRoot.activeElement;
    if (!force && active && (active.tagName === "INPUT" || active.tagName === "SELECT")) return;
    this._sig = sig;
    const tr = rcT(this._hass, chosen.length);
    const tt = t(this._hass);
    const ui = this._ui;
    const esc = escapeHtml;

    const roomChips = list
      .map((r) => {
        const on = this._sel.has(r.id);
        const temp = typeof r.temp === "number" ? `${r.temp.toLocaleString(fmtLocale(this._hass), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} °C` : "";
        const badges = [
          r.mode === "custom" ? `<ha-icon class="mini" icon="mdi:calendar-week" title="${esc(tr.custom_badge)}"></ha-icon>` : "",
          r.boost ? `<ha-icon class="mini boost" icon="mdi:rocket-launch" title="${esc(tr.boost_badge)}"></ha-icon>` : "",
        ].join("");
        return `<button type="button" class="room ${on ? "on" : ""}" data-room="${esc(r.id)}">
          <ha-icon class="check" icon="${on ? "mdi:checkbox-marked-circle" : "mdi:checkbox-blank-circle-outline"}"></ha-icon>
          <span class="room-text"><span class="room-name">${esc(r.name)}</span>
          <span class="room-sub">${badges}${esc(r.selected || tr.no_profile)}${temp ? ` · ${esc(temp)}` : ""}${r.heating ? ' <ha-icon class="flame" icon="mdi:fire"></ha-icon>' : ""}</span></span></button>`;
      })
      .join("");

    const profiles = this._profiles(chosen);
    const profileItems = profiles
      .map((p) => {
        const name = esc(p.name);
        const all = p.active.length && p.active.length === chosen.length;
        const some = p.active.length && !all;
        const per = p.periods.size === 1 ? this._formatPeriod(JSON.parse([...p.periods][0])) : "";
        let html = `<button type="button" class="pitem ${all ? "active" : some ? "partial" : ""}" data-a="select" data-name="${name}">
          <ha-icon icon="${esc(p.icon || "mdi:calendar-clock")}"></ha-icon>
          <span class="pname">${name}${per ? `<span class="pper">: ${esc(per)}</span>` : ""}</span>
          <span class="pcount" title="${esc(p.rooms.map((r) => r.name).join(", "))}">${esc(fmt(tr.count, { n: p.rooms.length, total: chosen.length }))}</span></button>`;
        if (ui.editing === p.name) {
          const today = new Date();
          const first = p.periods.size ? JSON.parse([...p.periods][0]) : null;
          const ed = ui.edit || {};
          const start = ed.start || first?.start || this._isoDate(today);
          const end = ed.end || first?.end || this._isoDate(new Date(today.getTime() + 7 * 864e5));
          const rename = esc(ed.rename ?? p.name);
          const baseHint = p.base.length ? `<div class="hint">${esc(fmt(tr.base_skip, { list: p.base.map((r) => r.name).join(", ") }))}</div>` : "";
          html += `<div class="pedit">
            <div class="row"><label>${esc(tr.period_from)}</label><input type="date" data-f="start" value="${start}"></div>
            <div class="row"><label>${esc(tr.period_to)}</label><input type="date" data-f="end" value="${end}"></div>
            <div class="actions">${p.periods.size ? `<button type="button" data-a="period-clear" data-name="${name}">${esc(tr.period_clear)}</button>` : ""}<button type="button" class="primary" data-a="period-save" data-name="${name}">${esc(tr.period_save)}</button></div>
            ${baseHint}
            <div class="row"><label>${esc(tr.rename)}</label><input type="text" maxlength="24" data-f="rename" value="${rename}"><button type="button" class="icon primary" data-a="rename" data-name="${name}" title="${esc(tr.rename)}"><ha-icon icon="mdi:check"></ha-icon></button></div>
            <div class="actions"><button type="button" data-a="edit-close">${esc(tr.cancel)}</button><button type="button" data-a="delete" data-name="${name}"><ha-icon icon="mdi:trash-can-outline"></ha-icon> ${esc(tr.delete)}</button></div>
          </div>`;
        }
        return html;
      })
      .join("");
    const adding = ui.adding
      ? `<div class="pedit"><div class="row"><input type="text" maxlength="24" data-f="new" value="${esc(ui.newName || "")}" placeholder="${esc(tr.name_placeholder)}">
          <button type="button" class="icon" data-a="add-cancel" title="${esc(tr.cancel)}"><ha-icon icon="mdi:close"></ha-icon></button>
          <button type="button" class="icon primary" data-a="add-save" title="${esc(tr.new_profile)}"><ha-icon icon="mdi:check"></ha-icon></button></div></div>`
      : `<button type="button" class="pitem add" data-a="add"><ha-icon icon="mdi:plus"></ha-icon><span class="pname">${esc(tr.new_profile)}</span></button>`;

    const modes = ["5_2", "6_1", "7", "custom"];
    const modeSection = this.config.show_mode
      ? `<div class="section"><div class="stitle">${esc(tr.mode)}</div>
          <div class="row"><select data-f="mode">${modes.map((m) => `<option value="${m}" ${ui.mode === m ? "selected" : ""}>${esc(tt.modes[m])}</option>`).join("")}</select>
          <button type="button" data-a="mode">${esc(tr.apply)}</button></div></div>`
      : "";

    const w = ui.week;
    // andere Räume gewählt: Vorschau passt nicht mehr
    if (w.confirm && w.confirm.rooms !== chosen.map((r) => r.id).join()) w.confirm = null;
    const viewMode = ui.mode || "5_2";
    const custom = viewMode === "custom";
    const prof = pdata?.profiles?.find((p) => p.name === src?.name) || null;
    const plan = rcPlan(prof, viewMode);
    let graph = "";
    if (plan && plan.some((d) => d.length)) {
      const now = new Date();
      const selDays = custom ? w.days : rcGroupDays(viewMode, w.group);
      const { svg, height, width, temps, fmtT } = wgSvg(this._hass, plan, {
        today: (now.getDay() + 6) % 7,
        nowMin: now.getHours() * 60 + now.getMinutes(),
        sel: selDays,
        tap: viewMode !== "7",
      });
      graph = `<div class="wg"><div class="wg-head"><span>${esc(tt.wg.title)} · ${esc(tt.modes[viewMode] || viewMode)}</span>
          <span>${fmtT(Math.min(...temps))}–${fmtT(Math.max(...temps))} °C</span></div>
        <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(tt.wg.title)}">${svg}</svg></div>`;
    } else if (src && !pdata) graph = `<div class="hint">${esc(tr.loading)}</div>`;

    const srcVal = src ? JSON.stringify([src.room.id, src.name]) : "";
    const srcOptions = list
      .filter((r) => r.profiles.length)
      .map((r) => `<optgroup label="${esc(r.name)}">${r.profiles
        .map((p) => {
          const v = JSON.stringify([r.id, p.name]);
          const mark = p.name === r.selected ? ` (${tr.active_mark})` : "";
          return `<option value="${esc(v)}" ${v === srcVal ? "selected" : ""}>${esc(`${r.name} · ${p.name}${mark}`)}</option>`;
        })
        .join("")}</optgroup>`)
      .join("");

    // Vorgabe für Uhrzeit und Temperatur aus dem angezeigten Plan
    let entry = null;
    if (prof && custom) entry = (prof.week || rcWeekFromSlots(prof.slots))[String(w.days[0] ?? 0)]?.[Number(w.slot) - 1] || null;
    else if (prof) entry = prof.slots?.[Number(w.dslot) - 1] || null;
    const defTime = entry ? `${String(entry[0]).padStart(2, "0")}:${String(entry[1]).padStart(2, "0")}` : "";
    const defTemp = entry ? String(entry[2]) : "";
    const slotLabel = (n) => `${n} · ${tt.slots[SLOT_META[n - 1].key]}`;
    let picker;
    if (custom) {
      picker = `<div class="days">${tr.days.map((d, i) => `<button type="button" class="day ${w.days.includes(i) ? "on" : ""}" data-day="${i}">${esc(d)}</button>`).join("")}</div>
          <div class="days presets"><button type="button" data-preset="work">${esc(tr.workdays)}</button><button type="button" data-preset="weekend">${esc(tr.weekend)}</button><button type="button" data-preset="all">${esc(tr.every_day)}</button></div>
          <div class="row"><label>${esc(tr.slot)}</label><select data-f="slot">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(w.slot) === n ? "selected" : ""}>${esc(slotLabel(n))}</option>`).join("")}</select></div>`;
    } else {
      const groups = viewMode === "7" ? [] : viewMode === "6_1" ? [["work", tr.g_work6], ["we", tr.g_we6]] : [["work", tr.g_work5], ["we", tr.g_we5]];
      const nums = w.group === "we" ? [7, 8] : [1, 2, 3, 4, 5, 6];
      picker = `${groups.length
          ? `<div class="days groups">${groups.map(([g, label]) => `<button type="button" class="day ${w.group === g ? "on" : ""}" data-group="${g}">${esc(label)}</button>`).join("")}</div>`
          : `<div class="sub">${esc(tr.every_day)}</div>`}
          <div class="row"><label>${esc(tr.slot)}</label><select data-f="dslot">${nums.map((n) => `<option value="${n}" ${Number(w.dslot) === n ? "selected" : ""}>${esc(slotLabel(n))}</option>`).join("")}</select></div>`;
    }
    // Ziel der Kopie: aktives Profil, ein vorhandenes Profil der gewählten Räume oder ein neues
    const destNames = [...new Set(chosen.flatMap((r) => r.profiles.map((p) => p.name)))];
    let dest = w.dest || "";
    if (dest && dest !== "__new__" && !destNames.includes(dest)) dest = "";
    const destOptions = [`<option value="" ${dest === "" ? "selected" : ""}>${esc(tr.dest_active)}</option>`,
      ...destNames.map((n) => `<option value="${esc(n)}" ${dest === n ? "selected" : ""}>${esc(n)}</option>`),
      `<option value="__new__" ${dest === "__new__" ? "selected" : ""}>${esc(tr.dest_new)}</option>`].join("");
    const modeName = tt.modes[viewMode] || viewMode;
    const copyHint = dest === "__new__" ? fmt(tr.copy_hint_new, { mode: modeName })
      : dest ? fmt(tr.copy_hint_profile, { name: dest, mode: modeName })
      : fmt(tr.copy_hint, { mode: modeName });

    // Räume im Modus „Benutzerdefiniert“: Plan auf Wunsch sofort senden statt zur nächsten Übertragungszeit
    const sendRooms = chosen.filter((r) => r.mode === "custom" && ezSaveScheduleButton(this._hass, r.id));
    const weekSection = this.config.show_week
      ? `<div class="section"><div class="stitle">${esc(tr.week)}</div>
          <div class="row"><label>${esc(tr.copy_from)}</label><select data-f="source">${srcOptions}</select></div>
          ${graph}
          <div class="row"><label>${esc(tr.copy_to)}</label><select data-f="dest">${destOptions}</select></div>
          ${dest === "__new__" ? `<div class="row"><label>${esc(tr.dest_new_name)}</label><input type="text" data-f="destname" maxlength="40" value="${esc(w.destName || "")}" placeholder="${esc(tr.dest_new_name)}"></div>` : ""}
          <div class="actions left indent"><button type="button" class="iconbtn" data-a="copy"><ha-icon icon="mdi:content-copy"></ha-icon> ${esc(tr.copy_do)}</button></div>
          <div class="hint">${esc(copyHint)}</div>
          <div class="sub">${esc(tr.slot_title)}</div>
          ${picker}
          <div class="row"><label>${esc(tr.time)}</label><input type="time" data-f="time" value="${esc(w.time ?? defTime)}" ${w.confirm ? "disabled" : ""}></div>
          <div class="row"><label>${esc(tr.temperature)}</label><div class="stepper ${w.confirm ? "off" : ""}"><button type="button" class="step" data-step="-0.5" ${w.confirm ? "disabled" : ""}>−</button><span class="val">${esc(rcTempText(w.temp ?? defTemp, this._hass))}</span><button type="button" class="step" data-step="0.5" ${w.confirm ? "disabled" : ""}>+</button><input type="hidden" data-f="temp" value="${esc(w.temp ?? defTemp)}"></div></div>
          ${w.confirm
            ? `<div class="confirm"><div class="stitle">${esc(tr.confirm_title)}</div>
              <ul>${w.confirm.rows.map((r) => `<li class="${r.same ? "same" : ""}"><b>${esc(r.day)}</b> ${r.same ? `${esc(r.to)} · ${esc(tr.confirm_same)}` : `${r.from ? `<s>${esc(r.from)}</s> → ` : ""}${esc(r.to)}`}</li>`).join("")}</ul>
              ${w.confirm.other ? `<div class="hint warn">${esc(w.confirm.other)}</div>` : ""}
              <div class="hint">${esc(w.confirm.profiles)}</div>
              <div class="actions"><button type="button" data-a="slot-cancel">${esc(tr.cancel)}</button><button type="button" class="primary" data-a="slot-confirm">${esc(tr.confirm_do)}</button></div></div>`
            : `<div class="actions"><button type="button" class="primary" data-a="slot">${esc(tr.slot_do)}</button></div>`}
          <div class="hint">${esc(custom ? tr.slot_hint_custom : tr.slot_hint_device)}</div>
          ${sendRooms.length
            ? `<div class="sub">${esc(tr.send_title)}</div>
              <div class="actions left indent"><button type="button" class="iconbtn" data-a="send-now"><ha-icon icon="mdi:send"></ha-icon> ${esc(fmt(tr.send_now, { n: sendRooms.length }))}</button></div>
              <div class="hint">${esc(tr.send_hint)}</div>`
            : ""}</div>`
      : "";

    // Display immer aus (nur Räume mit dem Schalter der Bridge)
    const withDisp = chosen.filter((r) => r.displayOff);
    const nOff = withDisp.filter((r) => r.displayOffOn).length;
    const dState = withDisp.length && nOff === withDisp.length ? "all" : nOff ? "some" : "none";
    const dIcon = { all: "mdi:checkbox-marked", some: "mdi:minus-box", none: "mdi:checkbox-blank-outline" }[dState];
    const displaySection = this.config.show_display !== false && list.some((r) => r.displayOff)
      ? `<div class="section"><div class="stitle">${esc(tr.display)}</div>
          <button type="button" class="checkrow ${dState}" data-a="display-off" ${withDisp.length ? "" : "disabled"}>
            <ha-icon icon="${dIcon}"></ha-icon><span class="pname">${esc(tr.display_off)}</span>
            <span class="pcount">${esc(fmt(tr.count, { n: nOff, total: withDisp.length }))}</span></button>
          <div class="hint">${esc(tr.display_off_hint)}</div></div>`
      : "";

    const anyBoost = chosen.some((r) => r.boost);
    const boostSection = this.config.show_boost
      ? `<div class="section"><div class="stitle">${esc(tr.boost)}</div><div class="actions left">
          <button type="button" class="boost" data-a="boost-start"><ha-icon icon="mdi:rocket-launch-outline"></ha-icon> ${esc(tr.boost_start)}</button>
          ${anyBoost ? `<button type="button" data-a="boost-stop">${esc(tr.boost_stop)}</button>` : ""}</div></div>`
      : "";

    const backupSection = this.config.show_backup === true
      ? `<div class="section"><div class="stitle">${esc(tr.backup)}</div><div class="actions left">
          <button type="button" data-a="export"><ha-icon icon="mdi:download"></ha-icon> ${esc(tr.export)}</button>
          <button type="button" data-a="import"><ha-icon icon="mdi:upload"></ha-icon> ${esc(tr.import)}</button></div>
          <label class="check"><input type="checkbox" data-f="replace" ${ui.replace ? "checked" : ""}> ${esc(tr.import_replace)}</label>
          <div class="hint">${esc(tr.backup_hint)}</div></div>`
      : "";

    const collapsed = this._isCollapsed();
    const popup = this.config.popup === true;
    // Kopf wie der Zeitplan der Thermostat-Karte: Symbol, Titel, rechts runde Taste (Pfeil bzw. ✕ im Popup)
    const headText = `<ha-icon class="hicon" icon="mdi:home-thermometer-outline"></ha-icon>
        <span class="htext"><span class="title">${esc(this.config.title || tr.title)}</span>
        ${list.length ? `<span class="count">${esc(fmt(tr.selected, { n: chosen.length, total: list.length }))}</span>` : ""}</span>`;
    // Zahnrad: Einstellungen der Zentrale (nur für Admins und „Wer darf Einstellungen ändern“)
    const gear = this._settingsAllowed
      ? `<span class="chev gear" role="button" tabindex="0" data-a="settings" title="${esc(ezSetT(this._hass).open)}"><ha-icon icon="mdi:cog-outline"></ha-icon></span>`
      : "";
    const head = popup || !this._scheduleAllowed()
      ? popup ? `<div class="head">${headText}${gear}<button type="button" class="chev x" data-a="close" title="${esc(tr.close)}"><ha-icon icon="mdi:close"></ha-icon></button></div>`
        : `<div class="head">${headText}${gear}</div>`
      : `<button type="button" class="head" data-a="toggle" aria-expanded="${!collapsed}" title="${esc(tr.toggle)}">${headText}${gear}
        <span class="chev"><ha-icon icon="mdi:chevron-down"></ha-icon></span></button>`;
    const inner = list.length
      ? `${demo ? `<div class="demo">${esc(tr.demo)}</div>` : ""}
        <div class="row tight"><span class="stitle grow">${esc(tr.rooms)}</span>
          <button type="button" class="small" data-a="sel-all">${esc(tr.all)}</button><button type="button" class="small" data-a="sel-none">${esc(tr.none)}</button></div>
        <div class="rooms">${roomChips}</div>
        ${chosen.length
          ? `<div class="section"><div class="stitle">${esc(tr.profiles)}</div>
          <div class="plist">${profileItems}${rs ? "" : adding}</div>
          ${rs ? `<div class="rnote"><ha-icon icon="mdi:lock-outline"></ha-icon><span>${esc(`${tt.rs[`chip_${rs}`]} – ${tt.rs[rs]}`)}</span></div>`
            : `<div class="hint">${esc(tr.profiles_hint)}</div>`}</div>
        ${rs ? "" : `${modeSection}${weekSection}${displaySection}${boostSection}${backupSection}`}`
          : `<div class="pick-rooms"><ha-icon icon="mdi:gesture-tap"></ha-icon><span>${esc(tr.pick_rooms)}</span></div>`}
        <div class="ok">${esc(ui.ok || "")}</div><div class="err">${esc(ui.msg || "")}</div>`
      : `<div class="hint">${esc(tr.no_rooms)}</div>`;
    const body = `${head}<div class="panel ${collapsed ? "collapsed" : ""}"><div class="panel-inner">${inner}</div></div>`;

    this.shadowRoot.innerHTML = `<style>${EzaiotRoomsCard.styles}</style><ha-card class="${cardClass}${ezColorClass(this.config)}" style="${ezColorStyle(this.config)}"><div class="wrap ${this._busy ? "busy" : ""} ${collapsed ? "collapsed" : ""}">${body}</div></ha-card>`;
    ezHiddenNote(this.shadowRoot.querySelector("ha-card"), this._hiddenForMe, this._hass);
    this._bind(list, chosen, profiles);
  }

  _bind(list, chosen, profiles) {
    const root = this.shadowRoot;
    const tr = rcT(this._hass, chosen.length);
    const ui = this._ui;
    const byName = (n) => profiles.find((p) => p.name === n);

    root.querySelectorAll(".room").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.dataset.room;
        if (this._sel.has(id)) this._sel.delete(id);
        else this._sel.add(id);
        ui.ok = ui.msg = "";
        this._render(true);
      })
    );
    root.querySelectorAll(".pitem[data-a=select]").forEach((b) =>
      // eingeschränkte Benutzer: kein Bearbeiten per langem Druck
      rcLongPress(b, () => {
        if (this._restriction()) return;
        ui.editing = ui.editing === b.dataset.name ? null : b.dataset.name;
        ui.edit = {};
        ui.adding = false;
        this._render(true);
      })
    );
    root.querySelectorAll(".day").forEach((b) =>
      b.addEventListener("click", () => {
        const d = Number(b.dataset.day);
        ui.week.days = ui.week.days.includes(d) ? ui.week.days.filter((x) => x !== d) : [...ui.week.days, d].sort();
        ui.week.time = ui.week.temp = ui.week.confirm = null;
        this._render(true);
      })
    );
    root.querySelectorAll("[data-preset]").forEach((b) =>
      b.addEventListener("click", () => {
        ui.week.days = { work: [0, 1, 2, 3, 4], weekend: [5, 6], all: [0, 1, 2, 3, 4, 5, 6] }[b.dataset.preset];
        ui.week.time = ui.week.temp = ui.week.confirm = null;
        this._render(true);
      })
    );
    // Geräte-Zeitplan: Werktage oder Wochenende
    const setGroup = (g) => {
      ui.week.group = g;
      ui.week.dslot = g === "we" ? 7 : 1;
      ui.week.time = ui.week.temp = ui.week.confirm = null;
      this._render(true);
    };
    root.querySelectorAll("[data-group]").forEach((b) => b.addEventListener("click", () => setGroup(b.dataset.group)));
    // Tag in der Wochenübersicht antippen: diesen Tag (bzw. seine Gruppe) bearbeiten
    root.querySelectorAll(".wg .wg-row.tap").forEach((g) =>
      g.addEventListener("click", () => {
        const d = Number(g.dataset.day);
        if (ui.mode === "custom") {
          ui.week.days = [d];
          ui.week.time = ui.week.temp = ui.week.confirm = null;
          return this._render(true);
        }
        setGroup(rcGroupDays(ui.mode, "we").includes(d) ? "we" : "work");
      })
    );
    // Temperatur wie im Zeitplan der Thermostat-Karte: − / + in 0,5-°C-Schritten
    root.querySelectorAll(".stepper .step").forEach((b) =>
      b.addEventListener("click", () => {
        const box = b.closest(".stepper");
        const inp = box.querySelector("input[data-f=temp]");
        const cur = parseFloat(inp.value);
        const next = Math.min(35, Math.max(5, (Number.isFinite(cur) ? cur : 20) + Number(b.dataset.step)));
        inp.value = String(next);
        ui.week.temp = inp.value;
        box.querySelector(".val").textContent = rcTempText(next, this._hass);
      })
    );
    // Eingaben merken, damit ein neues Zeichnen sie nicht verliert
    const keep = {
      time: (v) => (ui.week.time = v),
      temp: (v) => (ui.week.temp = v),
      new: (v) => (ui.newName = v),
      destname: (v) => (ui.week.destName = v),
      start: (v) => (ui.edit = { ...(ui.edit || {}), start: v }),
      end: (v) => (ui.edit = { ...(ui.edit || {}), end: v }),
      rename: (v) => (ui.edit = { ...(ui.edit || {}), rename: v }),
    };
    root.querySelectorAll("[data-f]").forEach((inp) => {
      const f = keep[inp.dataset.f];
      if (f) {
        inp.addEventListener("input", () => f(inp.value));
        inp.addEventListener("change", () => f(inp.value));
      }
    });
    // Auswahllisten: neu zeichnen (Plan, Vorgabe für Uhrzeit/Temperatur)
    const pick = {
      mode: (v) => {
        ui.mode = v;
        ui.modeTouched = true;
      },
      source: (v) => {
        ui.week.source = v;
        ui.modeTouched = false;
      },
      slot: (v) => (ui.week.slot = Number(v)),
      dslot: (v) => (ui.week.dslot = Number(v)),
      dest: (v) => (ui.week.dest = v),
    };
    root.querySelectorAll("select[data-f]").forEach((sel) => {
      const f = pick[sel.dataset.f];
      if (!f) return;
      sel.addEventListener("change", () => {
        f(sel.value);
        ui.week.time = ui.week.temp = ui.week.confirm = null;
        this._render(true);
      });
    });
    root.querySelectorAll("input[type=text]").forEach((inp) =>
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") inp.parentElement.querySelector("button.primary")?.click();
        if (e.key === "Escape") root.querySelector("[data-a=add-cancel], [data-a=edit-close]")?.click();
      })
    );
    const focus = root.querySelector("input[data-f=new]");
    if (focus) focus.focus();

    root.querySelectorAll("[data-a]").forEach((b) =>
      b.addEventListener("click", async (ev) => {
        if (b.dataset.a === "settings") {
          ev.stopPropagation();
          ezOpenSettings(this._hass, { general: true }, this);
          return;
        }
        if (b.dataset.a === "toggle") return this._toggleCollapsed();
        if (b.dataset.a === "close") {
          this.dispatchEvent(new CustomEvent("ezaiot-popup-close", { bubbles: true, composed: true }));
          return;
        }
        if (this._busy) return;
        const a = b.dataset.a;
        const name = b.dataset.name;
        const p = name ? byName(name) : null;
        const without = (rooms) => chosen.filter((r) => !rooms.includes(r)).map((r) => r.name);
        if (a === "sel-all") {
          this._sel = new Set(list.map((r) => r.id));
          return this._render(true);
        }
        if (a === "sel-none") {
          this._sel = new Set();
          return this._render(true);
        }
        if (a === "select") {
          if (b._lp) {
            b._lp = false;
            return;
          }
          const targets = p.rooms.filter((r) => r.selected !== name);
          const skipped = without(p.rooms);
          if (!targets.length && chosen.length) {
            // schon überall aktiv: nichts schreiben (Display bleibt dunkel)
            ui.msg = "";
            ui.ok = [fmt(tr.already, { what: name }), skipped.length ? fmt(tr.skipped, { list: skipped.join(", ") }) : ""].filter(Boolean).join(" · ");
            return this._render(true);
          }
          return this._run(name, targets, "select_profile", () => ({ name }), skipped);
        }
        if (a === "add") {
          ui.newName = "";
          ui.adding = true;
          ui.editing = null;
          return this._render(true);
        }
        if (a === "add-cancel" || a === "edit-close") {
          ui.adding = false;
          ui.editing = null;
          return this._render(true);
        }
        if (a === "add-save") {
          const value = root.querySelector("input[data-f=new]")?.value || "";
          if (!value.trim()) return;
          const has = chosen.filter((r) => r.profiles.some((x) => x.name === value.trim()));
          ui.adding = false;
          ui.newName = "";
          return this._run(value.trim(), chosen.filter((r) => !has.includes(r)), "create_profile", () => ({ name: value.trim() }), has.map((r) => r.name));
        }
        if (a === "period-save") {
          const start = root.querySelector("input[data-f=start]")?.value;
          const end = root.querySelector("input[data-f=end]")?.value;
          ui.editing = null;
          // im Grundprofil gibt es keinen Zeitraum: diese Räume überspringen
          const targets = p.rooms.filter((r) => !p.base.includes(r));
          return this._run(`${name} ${this._formatPeriod({ start, end })}`, targets, "set_profile_period", () => ({ name, start, end }), [...without(p.rooms), ...p.base.map((r) => r.name)]);
        }
        if (a === "period-clear") {
          ui.editing = null;
          const targets = p.rooms.filter((r) => !p.base.includes(r));
          return this._run(name, targets, "clear_profile_period", () => ({ name }), [...without(p.rooms), ...p.base.map((r) => r.name)]);
        }
        if (a === "rename") {
          const nn = root.querySelector("input[data-f=rename]")?.value || "";
          if (!nn.trim() || nn === name) return;
          ui.editing = null;
          return this._run(`${name} → ${nn}`, p.rooms, "rename_profile", () => ({ name, new_name: nn }), without(p.rooms));
        }
        if (a === "delete") {
          ui.editing = null;
          return this._run(`${tr.delete} ${name}`, p.rooms, "delete_profile", () => ({ name }), without(p.rooms));
        }
        if (a === "mode") {
          const mode = root.querySelector("[data-f=mode]")?.value;
          return this._run(t(this._hass).modes[mode], chosen, "set_schedule_mode", () => ({ mode }));
        }
        if (a === "send-now") {
          // wie die geplante Übertragung um Tages-/Abendzeit, nur sofort (Taste „Zeitplan speichern“ je Raum)
          const targets = chosen.filter((r) => r.mode === "custom" && ezSaveScheduleButton(this._hass, r.id));
          return this._run(tr.send_what, targets, "button.press", (r) => ({ entity_id: ezSaveScheduleButton(this._hass, r.id) }), without(targets));
        }
        if (a === "copy") {
          // angezeigten Plan (Raum · Profil, im gewählten Modus) ins aktive Profil der Ziele
          const src = this._source(list, chosen);
          if (!src) return;
          const mode = ui.mode || this._sourceMode(src);
          let dest = ui.week.dest || "";
          if (dest === "__new__") {
            dest = (root.querySelector("input[data-f=destname]")?.value || "").trim();
            if (!dest) {
              ui.msg = tr.copy_need_name;
              ui.ok = "";
              return this._render(true);
            }
          }
          const into = (r) => dest || r.selected;
          const targets = chosen.filter((r) => !(r.id === src.room.id && into(r) === src.name));
          const label = `${dest || tr.week} ← ${src.room.name} · ${src.name}`;
          const res = this._run(label, targets, "copy_schedule", () => ({ source: src.room.id, profile: src.name, mode, ...(dest ? { to_profile: dest } : {}) }));
          if (ui.week.dest === "__new__") {
            ui.week.dest = dest;
            ui.week.destName = "";
          }
          return res;
        }
        if (a === "slot-cancel") {
          ui.week.confirm = null;
          return this._render(true);
        }
        if (a === "slot-confirm") {
          const c = ui.week.confirm;
          ui.week.confirm = null;
          if (!c) return this._render(true);
          ui.week.time = ui.week.temp = null;
          return this._run(c.label, chosen, c.service, () => c.data);
        }
        if (a === "slot") {
          const w = ui.week;
          const custom = ui.mode === "custom";
          const time = root.querySelector("input[data-f=time]")?.value || "";
          const temp = root.querySelector("input[data-f=temp]")?.value ?? "";
          if (custom && !w.days.length) {
            ui.msg = tr.pick_days;
            return this._render(true);
          }
          if (!time && temp === "") {
            ui.msg = tr.pick_value;
            return this._render(true);
          }
          const data = custom ? { day: w.days, slot: Number(w.slot) } : { slot: Number(w.dslot) };
          if (time) data.time = time;
          if (temp !== "") data.temperature = Number(temp);
          const six = ui.mode === "6_1";
          const groupLabel = ui.mode === "7" ? tr.every_day : w.group === "we" ? (six ? tr.g_we6 : tr.g_we5) : (six ? tr.g_work6 : tr.g_work5);
          const where = custom ? w.days.map((d) => tr.days[d]).join(", ") : groupLabel;
          const label = `${tr.slot} ${custom ? w.slot : w.dslot} (${where})`;
          // Vorschau: bisheriger Wert je Tag aus dem angezeigten Plan → neuer Wert
          const src = this._source(this._data().list, chosen);
          const prof = (src && this._planData(src.room))?.profiles?.find((p) => p.name === src.name) || null;
          const week = prof ? prof.week || rcWeekFromSlots(prof.slots) : null;
          const hm = (e) => `${String(e[0]).padStart(2, "0")}:${String(e[1]).padStart(2, "0")}`;
          const show = (h, tval) => `${h} · ${String(tval).replace(".", detectLang(this._hass) === "de" ? "," : ".")} °C`;
          const row = (day, old) => {
            const nt = time || (old ? hm(old) : "");
            const nv = temp !== "" ? Number(temp) : old ? Number(old[2]) : null;
            const to = nt && nv !== null ? show(nt, nv) : nt || (nv !== null ? `${nv} °C` : "");
            const from = old ? show(hm(old), Number(old[2])) : "";
            return { day, from, to, same: !!old && hm(old) === nt && Number(old[2]) === nv };
          };
          const rows = custom
            ? w.days.map((d) => row(t(this._hass).cm.days_long[d], week?.[String(d)]?.[Number(w.slot) - 1]))
            : [row(groupLabel, prof?.slots?.[Number(w.dslot) - 1])];
          const profiles = fmt(tr.confirm_profile, { list: chosen.map((r) => `${r.name} (${r.selected || tr.no_profile})`).join(", ") });
          const other = src && chosen.some((r) => r.id === src.room.id && r.selected !== src.name) ? fmt(tr.confirm_other, { shown: src.name }) : "";
          ui.week.confirm = { label, data, service: custom ? "set_custom_slot" : "set_schedule_slot", rows, profiles, other, rooms: chosen.map((r) => r.id).join() };
          return this._render(true);
        }
        if (a === "display-off") {
          const withDisp = chosen.filter((r) => r.displayOff);
          const turnOn = !withDisp.every((r) => r.displayOffOn);
          const targets = withDisp.filter((r) => r.displayOffOn !== turnOn);
          const skipped = chosen.filter((r) => !r.displayOff).map((r) => r.name);
          return this._run(turnOn ? tr.display_on_done : tr.display_off_done, targets, turnOn ? "switch.turn_on" : "switch.turn_off",
            (r) => ({ entity_id: r.displayOff }), skipped);
        }
        if (a === "boost-start") return this._run(tr.boost, chosen, "start_boost");
        if (a === "boost-stop") return this._run(tr.boost_stop, chosen.filter((r) => r.boost), "stop_boost");
        if (a === "export") return this._export(chosen);
        if (a === "import") return this._pickImport(chosen);
      })
    );
    const replace = root.querySelector('input[data-f="replace"]');
    if (replace) replace.addEventListener("change", () => (ui.replace = replace.checked));
  }

  // ---------------------------------------------------------------- Sicherung
  async _export(chosen) {
    const tr = rcT(this._hass);
    this._ui.msg = "";
    this._ui.ok = "";
    if (!chosen.length) {
      this._ui.msg = tr.no_selection;
      return this._render(true);
    }
    const done = () => fmt(tr.exported, { n: chosen.length, rooms: chosen.length === 1 ? tr.room_one : tr.room_many });
    if (this._demo) {
      this._ui.ok = done();
      return this._render(true);
    }
    this._busy = true;
    this._render(true);
    const rooms = [];
    const failed = [];
    for (const r of chosen) {
      try {
        const res = await this._hass.callWS({
          type: "call_service",
          domain: "ezaiot_bridge",
          service: "export_profiles",
          target: { entity_id: r.id },
          return_response: true,
        });
        rooms.push({ entity_id: r.id, climate: r.climate, name: r.name, data: res?.response?.[r.id] });
      } catch (err) {
        failed.push(`${r.name} (${err?.message || err})`);
      }
    }
    this._busy = false;
    if (rooms.length) {
      const file = { ezaiot_profiles: 1, exported: new Date().toISOString(), rooms };
      const blob = new Blob([JSON.stringify(file, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `ezaiot-profiles-${this._isoDate(new Date())}.json`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 1000);
      this._ui.ok = fmt(tr.exported, { n: rooms.length, rooms: rooms.length === 1 ? tr.room_one : tr.room_many });
    }
    this._ui.msg = failed.length ? fmt(tr.failed, { list: failed.join(", ") }) : "";
    this._render(true);
  }

  _pickImport(chosen) {
    const tr = rcT(this._hass);
    this._ui.msg = "";
    this._ui.ok = "";
    if (!chosen.length) {
      this._ui.msg = tr.no_selection;
      return this._render(true);
    }
    // Eigenes Eingabefeld außerhalb der Karte: übersteht ein Neuzeichnen, während die Dateiauswahl offen ist
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.addEventListener("change", async () => {
      const f = input.files && input.files[0];
      if (!f) return;
      let parsed = null;
      try {
        parsed = JSON.parse(await f.text());
      } catch (e) {
        parsed = null;
      }
      this._import(chosen, parsed);
    });
    input.click();
  }

  _import(chosen, parsed) {
    const tr = rcT(this._hass);
    // Einträge aus der Datei: Raum-Liste, einzelnes Thermostat oder Dienst-Antwort {entity_id: {...}}
    let entries = [];
    if (parsed && Array.isArray(parsed.rooms)) entries = parsed.rooms.filter((e) => e && e.data && Array.isArray(e.data.profiles));
    else if (parsed && Array.isArray(parsed.profiles)) entries = [{ data: parsed }];
    else if (parsed && typeof parsed === "object")
      entries = Object.entries(parsed)
        .filter(([, v]) => v && Array.isArray(v.profiles))
        .map(([k, v]) => ({ entity_id: k, climate: v.climate_entity, data: v }));
    if (!entries.length) {
      this._ui.msg = tr.import_bad;
      return this._render(true);
    }
    const single = entries.length === 1 ? entries[0] : null;
    const pick = (r) =>
      entries.find((e) => e.entity_id === r.id) ||
      entries.find((e) => (e.climate || e.data?.climate_entity) === r.climate) ||
      single;
    const targets = chosen.filter((r) => pick(r));
    const missing = chosen.filter((r) => !pick(r)).map((r) => r.name);
    const mode = this._ui.replace ? "replace" : "merge";
    return this._run(tr.import, targets, "import_profiles", (r) => ({ data: pick(r).data, mode }), missing);
  }

  static get styles() {
    return `
      ha-card { overflow: hidden; }
      .wrap { padding: 16px; display: flex; flex-direction: column; font-size: 14px; transition: padding 0.25s ease; }
      .wrap.collapsed { padding: 10px; }
      .panel { display: grid; grid-template-rows: 1fr; transition: grid-template-rows 0.25s ease, opacity 0.25s ease; }
      .panel > .panel-inner { overflow: hidden; min-height: 0; display: flex; flex-direction: column; gap: 12px; padding-top: 12px; }
      .panel.collapsed { grid-template-rows: 0fr; opacity: 0; }
      .title { font-size: 20px; font-weight: 500; flex: 1 1 auto; }
      .count, .hint, .sub { color: var(--secondary-text-color); font-size: 12px; }
      .rnote { display: flex; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 8px; background: rgba(255, 152, 0, 0.13); font-size: 12px; }
      .rnote ha-icon { --mdc-icon-size: 16px; color: var(--warning-color, #ff9800); flex: 0 0 auto; }
      .check { display: flex; align-items: center; gap: 6px; font-size: 13px; margin-top: 6px; }
      .check input[type="checkbox"] { flex: 0 0 auto; width: 18px; height: 18px; min-width: 0; margin: 0; padding: 0; accent-color: var(--primary-color); }
      .sub { margin-top: 4px; }
      .demo { font-size: 12px; color: #fff; background: #3b7ddd; border-radius: 10px; padding: 2px 10px; align-self: flex-start; }
      .stitle { font-weight: 600; }
      .grow { flex: 1 1 auto; }
      .section { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-radius: 10px;
        background: rgba(127, 127, 127, 0.08); border: 1px solid rgba(127, 127, 127, 0.15); }
      .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
      .row.tight { flex-wrap: nowrap; }
      .row label { min-width: 84px; color: var(--secondary-text-color); font-size: 13px; }
      .rooms { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
      button { height: 36px; padding: 0 12px; border-radius: 8px; border: none;
        background: rgba(127, 127, 127, 0.12); color: var(--primary-text-color); font: inherit; font-size: 13px; cursor: pointer;
        user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; touch-action: manipulation; }
      button.small { height: 32px; padding: 0 12px; }
      button.primary { background: #43a047; border-color: #43a047; color: #fff; }
      button.icon { width: 36px; padding: 0; display: flex; align-items: center; justify-content: center; }
      button.boost, button.iconbtn { display: inline-flex; align-items: center; gap: 6px; }
      /* Kopf wie der Zeitplan-Kopf der Thermostat-Karte: blaues Symbol, Titel, rechts eine runde Taste */
      .head, button.head { width: 100%; height: auto; min-height: 40px; padding: 0; border: none; border-radius: 0; background: none; box-shadow: none;
        display: flex; align-items: center; gap: 10px; text-align: left; font-size: 14px; color: var(--ez-text, #4da3ff); }
      button.head:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 4px; }
      .head .hicon { flex: none; --mdc-icon-size: 24px; color: var(--ez-icon, #4da3ff); }
      /* Titel ohne Umbruch (zu lang: …), Anzahl darunter */
      .head .htext { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
      .head .title { font-size: 20px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .head .count { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--secondary-text-color); font-weight: 400; }
      .head .chev { flex: none; width: 36px; height: 36px; padding: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center;
        border: none; background: rgba(127, 127, 127, 0.14); color: var(--secondary-text-color); cursor: pointer; }
      .head .chev ha-icon { --mdc-icon-size: 20px; transition: transform 0.25s ease; transform: rotate(180deg); }
      .head[aria-expanded="false"] .chev ha-icon { transform: rotate(0deg); }
      .head:hover .chev { color: var(--primary-text-color); }
      .head .chev.gear ha-icon { transform: none !important; }
      .checkrow { width: 100%; height: 44px; display: flex; align-items: center; gap: 10px; text-align: left; font-size: 14px; }
      .checkrow ha-icon { --mdc-icon-size: 22px; flex: none; color: var(--secondary-text-color); }
      .checkrow.all { border-color: #43a047; background: rgba(67, 160, 71, 0.18); }
      .checkrow.all ha-icon, .checkrow.some ha-icon { color: #43a047; }
      .checkrow.some { border-color: #43a047; box-shadow: inset 4px 0 0 #43a047; }
      .checkrow:disabled { opacity: 0.5; cursor: default; }
      .wg-head { display: flex; flex-wrap: wrap; gap: 0 12px; justify-content: space-between; font-size: 12px;
        color: var(--secondary-text-color); margin-bottom: 4px; }
      .wg svg { display: block; width: 100%; height: auto; }
      .wg .wg-row.tap { cursor: pointer; }
      .wg .wg-row.tap:hover .wg-day { fill: var(--primary-color, #03a9f4); }
      ha-icon { --mdc-icon-size: 18px; }
      .room { height: auto; min-height: 52px; display: flex; align-items: center; gap: 8px; text-align: left; padding: 6px 10px;
        transition: background 0.2s, border-color 0.2s; }
      .room .check { color: var(--secondary-text-color); flex: none; }
      .room.on { background: rgba(67, 160, 71, 0.18); border-color: #43a047; }
      .room.on .check { color: #43a047; }
      .room-text { display: flex; flex-direction: column; min-width: 0; flex: 1 1 auto; }
      .room-name { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .room-sub { font-size: 11px; color: var(--secondary-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .flame { --mdc-icon-size: 12px; color: #ff7043; animation: rc-flicker 1.6s ease-in-out infinite; }
      @keyframes rc-flicker { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.55; transform: scale(0.85); } }
      .mini { --mdc-icon-size: 13px; color: var(--ez-icon, #64b5f6); margin-right: 3px; vertical-align: -2px; }
      .mini.boost { color: #ff9800; animation: rc-flicker 1.6s ease-in-out infinite; }
      .plist { display: flex; flex-direction: column; gap: 6px; }
      .pitem { width: 100%; height: 44px; display: flex; align-items: center; gap: 10px; text-align: left; font-size: 14px; }
      .pitem ha-icon { --mdc-icon-size: 20px; flex: none; }
      .pitem.active { background: #43a047; border-color: #43a047; color: #fff; }
      .pitem.partial { border-color: #43a047; box-shadow: inset 4px 0 0 #43a047; }
      .pitem.add { border-style: dashed; color: var(--secondary-text-color); }
      .pname { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .pper { color: var(--secondary-text-color); }
      .pitem.active .pper { color: rgba(255, 255, 255, 0.85); }
      .pcount { flex: none; font-size: 12px; padding: 2px 8px; border-radius: 10px; background: rgba(127, 127, 127, 0.25); }
      .pedit { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 8px; background: rgba(127, 127, 127, 0.08); }
      .actions { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; }
      .actions.left { justify-content: flex-start; }
      .confirm { display: flex; flex-direction: column; gap: 6px; padding: 10px; border-radius: 8px;
        border: 1px solid var(--warning-color, #ffa600); background: rgba(255, 166, 0, 0.08); }
      .confirm ul { margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.6; }
      .confirm li.same { color: var(--secondary-text-color); }
      .confirm s { color: var(--secondary-text-color); }
      .hint.warn { color: var(--warning-color, #ffa600); }
      .pick-rooms { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 12px;
        border: 1px dashed rgba(127, 127, 127, 0.45); color: var(--secondary-text-color); font-size: 13px; line-height: 1.4; }
      .pick-rooms ha-icon { flex: none; --mdc-icon-size: 26px; color: var(--ez-icon, var(--primary-color, #03a9f4)); }
      ha-card.ez-ic .pitem:not(.active) ha-icon, ha-card.ez-ic button.iconbtn ha-icon, ha-card.ez-ic button[data-a="export"] ha-icon,
      ha-card.ez-ic button[data-a="import"] ha-icon { color: var(--ez-icon); }
      /* unter dem Eingabefeld statt unter der Beschriftung (84 px + 8 px Abstand) */
      .actions.indent { padding-left: 92px; }
      input, select { flex: 1 1 120px; min-width: 0; height: 36px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(127, 127, 127, 0.3);
        background: rgba(127, 127, 127, 0.1); color: var(--primary-text-color); font: inherit; font-size: 13px; color-scheme: light dark; }
      input[type=number] { flex: 0 1 90px; }
      input[type=time] { flex: 0 1 150px; }
      /* lange Einträge (Raum · Profil): bei schmaler Karte unter die Beschriftung, volle Breite */
      select[data-f="source"], select[data-f="dest"] { flex: 1 1 250px; }
      .unit-wrap { position: relative; flex: 0 1 110px; display: flex; min-width: 0; }
      .unit-wrap input { flex: 1 1 auto; width: 100%; padding-right: 34px; }
      .unit-wrap .unit { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); pointer-events: none;
        color: var(--secondary-text-color); font-size: 14px; }
      .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
      /* Temperatur wie im Zeitplan der Thermostat-Karte */
      .stepper { flex: 0 1 150px; display: flex; align-items: center; justify-content: space-between; height: 36px; padding: 0 4px;
        border-radius: 8px; background: rgba(127, 127, 127, 0.1); }
      .stepper button { width: 28px; height: 28px; padding: 0; border-radius: 6px; background: transparent; font-size: 18px;
        color: var(--secondary-text-color); display: flex; align-items: center; justify-content: center; }
      .stepper .val { font-size: 13px; font-weight: 500; }
      .stepper.off { opacity: 0.45; }
      .days.presets { grid-template-columns: repeat(3, 1fr); }
      .days.groups { grid-template-columns: repeat(2, 1fr); }
      .day { padding: 0; height: 32px; }
      .day.on { background: #ef6c00; border-color: #ef6c00; color: #fff; }
      .ok { color: #66bb6a; font-size: 12px; }
      .err { color: #ef5350; font-size: 12px; }
      .ok:empty, .err:empty { display: none; }
      .wrap.busy button { opacity: 0.6; pointer-events: none; }

      /* ---------- Design „Prism“ wie die Thermostat-Karte ---------- */
      ${PZ_CARD_CSS}
      ha-card.prism .wrap { padding: 18px; }
      ha-card.prism .wrap.collapsed { padding: 12px; }
      /* Der aufklappbare Bereich schneidet über den Rand Ragendes ab (für die Animation):
         etwas Luft rundum, damit Schatten und Ränder der Tasten und Felder ganz zu sehen sind */
      ha-card.prism .panel > .panel-inner { padding: 14px 10px 12px; margin: 0 -10px -12px; }
      ha-card.prism .title { font-weight: 600; }
      ha-card.prism .section { border: none; border-radius: 18px; background: var(--pz-inset-bg); box-shadow: var(--pz-inset); padding: 12px 14px; }
      ha-card.prism button { border: none; border-radius: 14px; height: 42px; background: var(--pz-surface); box-shadow: var(--pz-raised); color: var(--pz-text);
        transition: box-shadow 0.2s, background 0.2s, color 0.2s, transform 0.1s; }
      ha-card.prism button.small { height: 34px; border-radius: 12px; }
      ha-card.prism .room { height: auto; }
      ha-card.prism .pitem, ha-card.prism .checkrow { height: 44px; }
      ha-card.prism .day { height: 34px; border-radius: 10px; }
      ha-card.prism .stepper { height: 40px; border-radius: 12px; background: var(--pz-inset-bg); box-shadow: var(--pz-inset); }
      ha-card.prism .stepper button { width: 30px; height: 30px; border-radius: 50%; background: var(--pz-surface); box-shadow: var(--pz-raised); color: var(--pz-text); }
      ha-card.prism .stepper .val { color: var(--pz-blue-ink); }
      ha-card.prism button:active { box-shadow: var(--pz-inset); }
      ha-card.prism input, ha-card.prism select { height: 40px; border: none; border-radius: 12px; background: var(--pz-inset-bg); box-shadow: var(--pz-inset); color: var(--pz-text); }
      ha-card.prism .pedit { border-radius: 14px; background: var(--pz-inset-bg); box-shadow: var(--pz-inset); }
      /* Kopf wie der Zeitplan-Kopf der Thermostat-Karte (Prism) */
      ha-card.prism .head, ha-card.prism button.head { height: auto; background: none; box-shadow: none; border-radius: 0; color: var(--pz-text); }
      ha-card.prism .head .title { font-size: 18px; }
      ha-card.prism .head .hicon { color: var(--pz-blue-ink); filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.6)); }
      ha-card.prism .head .chev { width: 36px; height: 36px; background: var(--pz-surface); box-shadow: var(--pz-raised); color: var(--pz-muted); }
      ha-card.prism .head:hover .chev { color: var(--pz-text); }
      ha-card.prism button.head:active .chev, ha-card.prism .head .chev:active { box-shadow: var(--pz-inset); }
      .head .chev.x ha-icon { transform: none; }
      /* Räume: gewählt eingedrückt mit grünem Rand */
      ha-card.prism .room.on, ha-card.prism .checkrow.all { background: var(--pz-inset-bg);
        box-shadow: var(--pz-inset), 0 0 0 1px color-mix(in srgb, var(--pz-green) 55%, transparent); }
      ha-card.prism .room.on .check, ha-card.prism .checkrow.all ha-icon, ha-card.prism .checkrow.some ha-icon { color: var(--pz-green); }
      ha-card.prism .checkrow.some { box-shadow: var(--pz-raised), inset 4px 0 0 var(--pz-green); }
      /* Profile: aktiv blau hinterlegt (Prism-Blau für Zeitpläne) */
      ha-card.prism .pitem.active { color: #fff; background: linear-gradient(135deg, rgba(56, 189, 248, 0.42), rgba(14, 165, 233, 0.22));
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.18); outline: 1px solid rgba(56, 189, 248, 0.5); }
      ha-card.prism.light .pitem.active { color: #0c4a6e; }
      ha-card.prism.light .pitem.active .pper { color: rgba(12, 74, 110, 0.8); }
      ha-card.prism .pitem.partial { box-shadow: var(--pz-raised), inset 4px 0 0 var(--pz-blue-ink); }
      ha-card.prism .pitem.add { background: none; box-shadow: none; outline: 1px dashed color-mix(in srgb, var(--pz-muted) 60%, transparent); }
      ha-card.prism .pcount { background: var(--pz-inset-bg); box-shadow: var(--pz-inset); }
      /* Tage, Hauptaktion, Boost */
      ha-card.prism .day.on, ha-card.prism button.primary { color: #fff; background: linear-gradient(135deg, rgba(56, 189, 248, 0.55), rgba(14, 165, 233, 0.3));
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.35); }
      ha-card.prism.light .day.on, ha-card.prism.light button.primary { background: linear-gradient(135deg, #38bdf8, #0ea5e9); }
      ha-card.prism button.boost ha-icon { color: var(--pz-red); }
      ha-card.prism .flame { color: var(--pz-accent); }
      ha-card.prism .mini.boost { color: var(--pz-red); }
      ha-card.prism .demo { background: linear-gradient(135deg, var(--pz-blue-ink), var(--pz-blue-2)); }
      ha-card.prism .confirm { border-radius: 14px; }
      ha-card.prism .pick-rooms { border-radius: 16px; border-color: color-mix(in srgb, var(--pz-muted) 50%, transparent); }
      ha-card.prism .pick-rooms ha-icon { color: var(--pz-blue-ink); }
      ha-card.prism .wg .wg-row.tap:hover .wg-day { fill: var(--pz-blue-ink); }
      ha-card.prism .check input[type="checkbox"] { accent-color: var(--pz-blue-ink); }
    `;
  }
}

if (!customElements.get("ezaiot-rooms-card")) customElements.define("ezaiot-rooms-card", EzaiotRoomsCard);

class EzaiotRoomsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...(config || {}) };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  // Konfiguration aufräumen und melden (aus dem Formular oder dem Bereich Benutzerrechte)
  _apply(value) {
    if (Array.isArray(value.entities) && !value.entities.length) delete value.entities;
    if (Array.isArray(value.restricted_users) && !value.restricted_users.length) delete value.restricted_users;
    if (!value.restricted_users) delete value.restricted_mode;
    delete value.restricted_range; // in der Zentrale gibt es keine Temperatur-Grenze
    if (!value.title) delete value.title;
    if (value.start_collapsed !== false) delete value.start_collapsed; // Standard: an
    if (!value.card_style || value.card_style === "classic") delete value.card_style;
    for (const p of ["", "schedule_"]) {
      if (Array.isArray(value[`${p}visible_users`]) && !value[`${p}visible_users`].length) delete value[`${p}visible_users`];
      if (!value[`${p}visible_users`] || value[`${p}visible_mode`] !== "except") delete value[`${p}visible_mode`];
    }
    this._config = value;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: value }, bubbles: true, composed: true }));
    this._render();
  }

  _render() {
    if (!this._hass || !this._config) return;
    const tr = rcT(this._hass);
    const climates = rcRooms(this._hass, {}).map((r) => r.climate);
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => this._apply({ ...ev.detail.value }));
      this.appendChild(this._form);
    }
    this._form.computeLabel = (s) => tr[`e_${s.name}`] || s.name;
    this._form.computeHelper = (s) => tr[`h_${s.name}`];
    this._form.hass = this._hass;
    this._form.schema = [
      { name: "title", selector: { text: {} } },
      {
        name: "card_style",
        selector: {
          select: {
            mode: "dropdown",
            options: ["classic", "prism", "prism_auto", "prism_light"].map((v) => ({ value: v, label: t(this._hass).editor[`style_${v}`] })),
          },
        },
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "icon_color", selector: { ui_color: { include_none: true } } },
          { name: "text_color", selector: { ui_color: { include_none: true } } },
        ],
      },
      { name: "entities", selector: { entity: { multiple: true, domain: "climate", include_entities: climates } } },
      { name: "preselect", selector: { select: { mode: "dropdown", options: [{ value: "all", label: tr.e_pre_all }, { value: "none", label: tr.e_pre_none }] } } },
      { name: "start_collapsed", selector: { boolean: {} } },
      { name: "show_mode", selector: { boolean: {} } },
      { name: "show_week", selector: { boolean: {} } },
      { name: "show_display", selector: { boolean: {} } },
      { name: "show_boost", selector: { boolean: {} } },
      { name: "show_backup", selector: { boolean: {} } },
    ];
    this._form.data = { card_style: "classic", preselect: "all", start_collapsed: true, show_mode: true, show_week: true, show_display: true, show_boost: true, ...this._config };
    // Benutzerrechte: eigener Bereich unter dem Formular (wie in der Thermostat-Karte)
    if (!this._perm) {
      this._perm = new EzPermPanel((patch) => {
        const value = { ...this._config };
        for (const [k, v] of Object.entries(patch)) {
          if (v === undefined) delete value[k];
          else value[k] = v;
        }
        this._apply(value);
      });
      this.appendChild(this._perm.el);
    }
    const pt = ezPermT(this._hass);
    this._perm.update(this._hass, this._config, [
      { kind: "see", prefix: "", title: pt.see, hint: pt.hint_card },
      { kind: "see", prefix: "schedule_", title: tr.e_schedule_visible_users, hint: tr.h_schedule_visible_users },
      { kind: "control", modes: ["view", "profile"], mayHint: tr.h_restricted_mode },
      { kind: "settings" },
    ]);
  }
}

if (!customElements.get("ezaiot-rooms-card-editor")) customElements.define("ezaiot-rooms-card-editor", EzaiotRoomsCardEditor);
window.customCards.push({
  type: "ezaiot-rooms-card",
  name: RC_I18N[detectLang(null)].name,
  description: RC_I18N[detectLang(null)]?.description || RC_I18N.en.description,
  preview: true,
});
