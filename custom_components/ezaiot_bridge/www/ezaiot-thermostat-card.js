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
    },
    title_suffix: "Zeitplan",
    schedule_used: "verwendeter Zeitplan:",
    display_dimming: "Display-<br/>dimmung",
    auto_dim: "Auto-Dimmung",
    brightness: "Helligkeit",
    save: "Speichern",
    btn_frost: "Frostschutz",
    btn_lock: "Kindersicherung",
    btn_auto: "Zeitplan-Automatik (lange drücken: Zeitplan ein-/ausklappen)",
    btn_heat: "Handbetrieb (manuelle Temperatur)",
    btn_off: "Ausschalten",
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
      schedule_of: "Profil: {name}",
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
        profile_users: "Benutzer",
        profile_users_mode: "Profil-Reihe pro Benutzer",
      },
      helpers: {
        entity: "Die climate-Entität deines EZAIoT-Thermostats.",
        name: "Leer lassen, um den Namen des Thermostats zu verwenden.",
        window_sensors:
          "Nur Anzeige als Chips neben der Bodentemperatur. Welche Kontakte die Heizung abschalten, stellst du unter Einstellungen → Geräte & Dienste → EZAIoT Thermostat (Tuya Local) → Konfigurieren ein.",
        door_sensors: "Nur Anzeige als Chips mit Tür-Symbol, vor den Fenstern.",
        schedule_select: "Leer lassen für automatische Erkennung.",
        floor_sensor: "Leer lassen für automatische Erkennung.",
        frost_switch: "Leer lassen für automatische Erkennung.",
        lock_entity: "Leer lassen für automatische Erkennung.",
        floor_position: "„Im Thermostat“ zeigt sie unter der Raumtemperatur, „Als Schildchen“ in der Reihe darunter.",
        show_profiles: "Profil- und Boost-Button unter den Modus-Buttons (Zeitplan-Profile mit Zeiträumen).",
        profile_users: "Leer lassen = alle Benutzer sehen die Profil-Reihe.",
        profile_users_mode: "Legt fest, ob die ausgewählten Benutzer die Profil- und Boost-Buttons sehen oder nicht. Der Rest der Karte bleibt für alle sichtbar.",
        schedule_collapsed:
          "An: Beim Betreten des Dashboards ist der Zeitplan immer eingeklappt. Aus: Der zuletzt gewählte Zustand bleibt erhalten. Ein-/Ausklappen jederzeit per langem Druck auf den Auto-Button.",
      },
      more_entities: "Weitere Entitäten (werden sonst automatisch erkannt)",
      floor_dial: "Im Thermostat (unter der Raumtemperatur)",
      users_include: "Nur für diese Benutzer anzeigen",
      users_exclude: "Für diese Benutzer ausblenden",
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
    },
    title_suffix: "Schedule",
    schedule_used: "Schedule mode:",
    display_dimming: "Display<br/>dimming",
    auto_dim: "Auto dimming",
    brightness: "Brightness",
    save: "Save",
    btn_frost: "Frost protection",
    btn_lock: "Child lock",
    btn_auto: "Schedule mode (long press: collapse/expand schedule)",
    btn_heat: "Manual mode (fixed temperature)",
    btn_off: "Turn off",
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
      schedule_of: "Profile: {name}",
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
        profile_users: "Users",
        profile_users_mode: "Profile row per user",
      },
      helpers: {
        entity: "The climate entity of your EZAIoT thermostat.",
        name: "Leave empty to use the thermostat's name.",
        window_sensors:
          "Display only, shown as chips next to the floor temperature. Which contacts turn the heating off is set under Settings → Devices & services → EZAIoT Thermostat (Tuya Local) → Configure.",
        door_sensors: "Display only, shown as chips with a door icon before the windows.",
        schedule_select: "Leave empty for automatic detection.",
        floor_sensor: "Leave empty for automatic detection.",
        frost_switch: "Leave empty for automatic detection.",
        lock_entity: "Leave empty for automatic detection.",
        floor_position: "\"In the dial\" shows it below the room temperature, \"As chip\" in the row below.",
        show_profiles: "Profile and boost buttons below the mode buttons (schedule profiles with periods).",
        profile_users: "Leave empty = all users see the profile row.",
        profile_users_mode: "Whether the selected users see the profile and boost buttons or not. The rest of the card stays visible for everyone.",
        schedule_collapsed:
          "On: the schedule is always collapsed when you open the dashboard. Off: the last state is kept. Long press the auto button to collapse/expand at any time.",
      },
      more_entities: "More entities (detected automatically otherwise)",
      floor_dial: "In the dial (below the room temperature)",
      users_include: "Show only for these users",
      users_exclude: "Hide for these users",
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

const fmt = (str, vars) => String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));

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

class EzaiotThermostatCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
    this._thermostatCard = null;
  }

  setConfig(config) {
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
    };
    this._built = false;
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
    const climates = Object.keys(states).filter((id) => id.startsWith("climate.")).sort();
    return {
      entity: bridged[0] || climates[0] || "climate.wohnzimmer_heizung",
    };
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
          name: "door_sensors",
          selector: { entity: { domain: "binary_sensor", multiple: true } },
        },
        {
          name: "window_sensors",
          selector: { entity: { domain: "binary_sensor", multiple: true } },
        },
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
        { name: "show_profiles", selector: { boolean: {} } },
        { name: "schedule_collapsed", selector: { boolean: {} } },
      ],
      computeLabel: (schema) => tr().labels[schema.name],
      computeHelper: (schema) => tr().helpers[schema.name],
    };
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
          font-family: var(--paper-font-body1_-_font-family, sans-serif);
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
          gap: 10px;
          color: #4da3ff;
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
        }
        .section-header ha-icon {
          --mdc-icon-size: 24px;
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
        .time-box input {
          width: 36px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          color: var(--primary-text-color);
          text-align: center;
          font-size: 13px;
          padding: 6px 2px;
          outline: none;
        }
        .time-box input:focus {
          border-color: #4da3ff;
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
          color: #4da3ff;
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
      </style>

      <ha-card>
        <div class="thermostat-wrap" id="thermostat-slot"></div>

        <div class="chip-row" id="chip-row"></div>

        <div class="mode-row">
          <button class="mode-btn" data-mode="frost" title="${tr.btn_frost}">
            <ha-icon icon="mdi:snowflake"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="lock" title="${tr.btn_lock}">
            <ha-icon icon="mdi:hand-back-right"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="auto" title="${tr.btn_auto}">
            <ha-icon icon="mdi:thermostat-auto"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="heat" title="${tr.btn_heat}">
            <ha-icon icon="mdi:fire"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="off" title="${tr.btn_off}">
            <ha-icon icon="mdi:power"></ha-icon>
          </button>
        </div>

        <div class="profile-row" id="profile-row"></div>
        <div class="profile-panel" id="profile-panel" hidden></div>

        <div class="schedule-panel" id="schedule-panel">
        <div class="schedule-panel-inner">
        <div class="blue-divider"></div>

        <div class="section-header">
          <ha-icon icon="mdi:calendar-month-outline"></ha-icon>
          <span>${titleBase} ${tr.title_suffix}</span>
          <span class="profile-badge" id="schedule-profile"></span>
        </div>

        <div class="select-row" id="schedule-select-row">
          <span>${tr.schedule_used}</span>
          <select id="schedule-select"></select>
        </div>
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
                <input type="text" maxlength="2" class="hh" data-entity="${s.timeId || ""}" placeholder="--" />
                <span>:</span>
                <input type="text" maxlength="2" class="mm" data-entity="${s.timeId || ""}" placeholder="--" />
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

        <div class="blue-divider"></div>

        <div class="dim-grid">
          <div class="dim-left">
            <ha-icon icon="mdi:brightness-6"></ha-icon>
            <span>${tr.display_dimming}</span>
          </div>
          <div class="dim-right">
            <div class="dim-times">
              <div class="time-box" id="dim-start-box">
                <input type="text" maxlength="2" class="hh" data-entity="${resolved.dimStartId || ""}" placeholder="--" />
                <span>:</span>
                <input type="text" maxlength="2" class="mm" data-entity="${resolved.dimStartId || ""}" placeholder="--" />
              </div>
              <span>–</span>
              <div class="time-box" id="dim-end-box">
                <input type="text" maxlength="2" class="hh" data-entity="${resolved.dimEndId || ""}" placeholder="--" />
                <span>:</span>
                <input type="text" maxlength="2" class="mm" data-entity="${resolved.dimEndId || ""}" placeholder="--" />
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

    try {
      const CardClass = customElements.get("hui-thermostat-card");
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
  _isScheduleCollapsed() {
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

  // Wird aufgerufen, wenn die Karte (wieder) im Dashboard angezeigt wird,
  // z. B. nach dem Zurückwechseln in die Ansicht.
  connectedCallback() {
    if (this.config?.schedule_collapsed === true) {
      this._scheduleCollapsed = true;
      this._applyScheduleCollapsed(true);
    }
  }

  _applyScheduleCollapsed(collapsed) {
    const panel = this.shadowRoot.querySelector("#schedule-panel");
    if (panel) panel.classList.toggle("collapsed", collapsed);
  }

  _toggleScheduleCollapsed() {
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
    const sig = JSON.stringify([day, c.today, c.send_times, detectLang(hass), !!this._copyOpen]);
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
    box.innerHTML = `
      <div class="cm-status">${escapeHtml(fmt(tr.status, { today: tr.days_long[c.today ?? 0], ...this._sendTimes(c) }))}</div>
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
    const users = Array.isArray(this.config.profile_users) ? this.config.profile_users : [];
    const listed = users.includes(hass.user?.id);
    const allowed = !users.length || (this.config.profile_users_mode === "exclude" ? !listed : listed);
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
    const sig = JSON.stringify([ps.profiles, ps.selected, ps.running, !!ps.boost, detectLang(hass)]);
    if (sig !== this._profileSig) {
      this._profileSig = sig;
      const label = ps.selected || tr.profile;
      row.innerHTML =
        `<button type="button" class="pf-btn wide ${this._panel ? "open" : ""}" data-kind="profiles" title="${escapeHtml(tr.list_title)}">
          <ha-icon icon="mdi:calendar-star"></ha-icon><span>${escapeHtml(label)}</span><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></button>` +
        `<button type="button" class="pf-btn ${ps.boost ? "boost-active" : ""}" data-kind="boost" title="${escapeHtml(fmt(tr.boost_hint, { min: ps.boostDuration ?? 30, temp: ps.boostTemp ?? 24 }))}">
          <ha-icon icon="mdi:rocket-launch-outline"></ha-icon><span class="boost-label">${escapeHtml(tr.boost)}</span></button>`;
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
    clearTimeout(this._boostTimer);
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
      const hh = box.querySelector(".hh");
      const mm = box.querySelector(".mm");
      const commitTime = () => {
        const hVal = Math.min(23, Math.max(0, parseInt(hh.value, 10) || 0));
        const mVal = Math.min(59, Math.max(0, parseInt(mm.value, 10) || 0));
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
        const entityId = hh.dataset.entity;
        if (!entityId) return;
        const formatted = `${String(hVal).padStart(2, "0")}:${String(mVal).padStart(2, "0")}:00`;
        this._hass.callService("time", "set_value", {
          entity_id: entityId,
          time: formatted,
        });
      };
      hh.addEventListener("change", commitTime);
      mm.addEventListener("change", commitTime);
    });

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
    this._hass = hass;
    currentLang = hass.locale?.language || hass.language || currentLang;

    try {
      const resolved = this._resolveEntities(hass);

      if (!this._built) {
        this._buildDOM(hass, resolved);
      }

      if (this._thermostatCard) {
        this._thermostatCard.hass = hass;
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
        chips.push({ entity: id, icon, label, open: isOpen });
      }
      // Nur neu zeichnen, wenn sich etwas geändert hat (sonst bricht ein langer Druck ab)
      const chipSig = JSON.stringify(chips);
      if (chipSig !== this._chipSig) {
      this._chipSig = chipSig;
      chipRow.innerHTML = chips
        .map(
          (c) => `
        <div class="info-chip ${c.open ? "open" : ""}" data-more-info="${escapeHtml(c.entity)}" title="${escapeHtml(c.label)}">
          <ha-icon icon="${c.icon}"></ha-icon>
          <span>${escapeHtml(c.label)}</span>
        </div>
      `
        )
        .join("");
      // Details erst bei langem Druck öffnen; kurzes Antippen tut nichts
      chipRow.querySelectorAll(".info-chip").forEach((el) => {
        this._bindLongPress(el, () => {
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
      } else {
        selRow.style.display = "none";
        this._updateWeekendVisibility(null);
        this._renderCustomBox(hass, null);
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
        const hh = row.querySelector(".hh");
        const mm = row.querySelector(".mm");
        if (
          tState &&
          tState.includes(":") &&
          this.shadowRoot.activeElement !== hh &&
          this.shadowRoot.activeElement !== mm
        ) {
          const [h, m] = tState.split(":");
          hh.value = h.padStart(2, "0");
          mm.value = m.padStart(2, "0");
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
        const hh = box.querySelector(".hh");
        const mm = box.querySelector(".mm");
        if (
          st &&
          st.includes(":") &&
          this.shadowRoot.activeElement !== hh &&
          this.shadowRoot.activeElement !== mm
        ) {
          const [h, m] = st.split(":");
          hh.value = h.padStart(2, "0");
          mm.value = m.padStart(2, "0");
        }
      };
      updateTimeBox("#dim-start-box", resolved.dimStartId);
      updateTimeBox("#dim-end-box", resolved.dimEndId);

      const toggle = this.shadowRoot.querySelector("#auto-dim-toggle");
      if (resolved.autoDimId && hass.states[resolved.autoDimId]) {
        toggle.classList.toggle("on", hass.states[resolved.autoDimId].state === "on");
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
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    currentLang = hass?.locale?.language || hass?.language || currentLang;
    this._loadUsers();
    this._render();
  }

  // Benutzerliste für die Auswahl "Profil-Reihe nur für diese Benutzer" (nur Admins dürfen sie lesen)
  async _loadUsers() {
    if (this._users || this._usersLoading || !this._hass?.callWS) return;
    this._usersLoading = true;
    try {
      const list = await this._hass.callWS({ type: "config/auth/list" });
      this._users = list
        .filter((u) => !u.system_generated && u.is_active !== false)
        .map((u) => ({ value: u.id, label: u.name || u.username || u.id }));
    } catch (e) {
      // keine Admin-Rechte: Feld bleibt ausgeblendet, YAML funktioniert weiterhin
      this._users = [];
    }
    this._usersLoading = false;
    this._schemaKey = null;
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
      profile_users_mode: cfg.profile_users_mode === "exclude" ? "exclude" : "include",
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
    if (this._users?.length) {
      const idx = schema.findIndex((s) => s.name === "show_profiles");
      schema.splice(
        idx + 1,
        0,
        {
          name: "profile_users_mode",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "include", label: t(this._hass).editor.users_include },
                { value: "exclude", label: t(this._hass).editor.users_exclude },
              ],
            },
          },
        },
        {
          name: "profile_users",
          selector: { select: { multiple: true, mode: "list", options: this._users } },
        }
      );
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
    const key = `${detectLang(this._hass)}|${this._contactIds(data).join(",")}|${(this._users || []).length}`;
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
  }

  _valueChanged(ev) {
    ev.stopPropagation();
    const value = { ...ev.detail.value };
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
    for (const key of ["door_sensors", "window_sensors", "profile_users"]) {
      if (Array.isArray(value[key]) && !value[key].length) delete value[key];
    }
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
