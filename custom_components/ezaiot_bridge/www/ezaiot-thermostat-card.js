const SLOT_META = [
  { key: "morgens", defaultLabel: "Morgens", icon: "mdi:weather-sunset-up" },
  { key: "vormittags", defaultLabel: "Vormittags", icon: "mdi:briefcase-outline" },
  { key: "mittags", defaultLabel: "Mittags", icon: "mdi:weather-sunny" },
  { key: "nachmittags", defaultLabel: "Nachmittags", icon: "mdi:sofa-outline" },
  { key: "abends", defaultLabel: "Abends", icon: "mdi:weather-sunset-down" },
  { key: "nachts", defaultLabel: "Nachts", icon: "mdi:weather-night" },
  { key: "we_tag", defaultLabel: "WE: Tag", icon: "mdi:weather-sunny" },
  { key: "we_nacht", defaultLabel: "WE: Nacht", icon: "mdi:bed-outline" },
];

class EzaiotThermostatCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
    this._thermostatCard = null;
  }

  setConfig(config) {
    if (!config.entity) {
      throw new Error("Bitte 'entity' (z. B. climate.wohnzimmer_heizung) angeben.");
    }
    this.config = {
      name: config.name || "",
      entity: config.entity,
      floor_sensor: config.floor_sensor || "",
      window_sensors: Array.isArray(config.window_sensors) ? config.window_sensors : [],
      schedule_select: config.schedule_select || "",
      frost_switch: config.frost_switch || "",
      lock_switch: config.lock_switch || "",
      bridge_prefix: config.bridge_prefix || "",
      ...config,
    };
    this._built = false;
  }

  static getStubConfig() {
    return {
      entity: "climate.wohnzimmer_heizung",
      window_sensors: [],
    };
  }

  _resolveEntities(hass) {
    const climateId = this.config.entity;
    const climateObj = hass.states[climateId];
    const baseName = climateId.replace(/^climate\./, "");
    const cleanBase = baseName.replace(/_heizung(_\d+)?$/, "");
    const prefix = this.config.bridge_prefix || cleanBase;

    const allIds = Object.keys(hass.states);

    const findEntity = (domain, patterns) => {
      for (const pat of patterns) {
        const exact = `${domain}.${pat}`;
        if (hass.states[exact]) return exact;
      }
      for (const pat of patterns) {
        const hit = allIds.find(
          (id) => id.startsWith(`${domain}.`) && id.includes(pat)
        );
        if (hit) return hit;
      }
      return null;
    };

    // Bodentemperatur
    const floorSensor =
      this.config.floor_sensor ||
      findEntity("sensor", [
        `${baseName}_bodentemperatur`,
        `${cleanBase}_bodentemperatur`,
        `${baseName}_floor_temperature`,
        `${cleanBase}_floor_temperature`,
      ]);

    // Zeitplan-Modus Select (tuya_local)
    const scheduleSelect =
      this.config.schedule_select ||
      findEntity("select", [
        `${baseName}_zeitplan`,
        `${cleanBase}_zeitplan`,
        `${baseName}_schedule`,
        `${cleanBase}_schedule`,
      ]);

    // Frostschutz- & Tastensperre-Switches
    const frostSwitchId =
      this.config.frost_switch ||
      findEntity("switch", [
        `${baseName}_frostschutz`,
        `${cleanBase}_frostschutz`,
        `${baseName}_frost_protection`,
        `${cleanBase}_frost_protection`,
      ]);

    const lockSwitchId =
      this.config.lock_switch ||
      findEntity("switch", [
        `${baseName}_kindersicherung`,
        `${cleanBase}_kindersicherung`,
        `${baseName}_tastensperre`,
        `${cleanBase}_tastensperre`,
        `${baseName}_child_lock`,
        `${cleanBase}_child_lock`,
      ]);

    // 8 Bridge-Slots passend zu SLOTS_META (time + number)
    const slots = SLOT_META.map((meta, idx) => {
      const n = idx + 1;
      const timeId = findEntity("time", [
        `${prefix}_${meta.key}_time`,
        `${prefix}_${meta.key}_zeit`,
        `${prefix}_${meta.key}`,
        `${baseName}_${meta.key}_time`,
        `${baseName}_${meta.key}`,
        `${prefix}_slot_${n}_time`,
        `${prefix}_slot_${n}`,
      ]);
      const tempId = findEntity("number", [
        `${prefix}_${meta.key}_temperature`,
        `${prefix}_${meta.key}_temperatur`,
        `${prefix}_${meta.key}_temp`,
        `${prefix}_${meta.key}`,
        `${baseName}_${meta.key}_temperature`,
        `${baseName}_${meta.key}_temp`,
        `${prefix}_slot_${n}_temperature`,
        `${prefix}_slot_${n}_temp`,
      ]);
      const friendly =
        hass.states[timeId]?.attributes?.friendly_name || meta.defaultLabel;
      const shortLabel = friendly
        .replace(new RegExp(`^${climateObj?.attributes?.friendly_name || ""}\\s*`, "i"), "")
        .replace(/\s*(Start|Zeit|Time|Temperatur|Temp)$/i, "")
        .trim();

      return {
        ...meta,
        label: shortLabel || meta.defaultLabel,
        timeId,
        tempId,
      };
    });

    // Display-Dimmung (DP 106)
    const dimStartId = findEntity("time", [
      `${prefix}_dim_start`,
      `${baseName}_dim_start`,
      `${prefix}_dimmung_start`,
      `${prefix}_display_dimmung_start`,
    ]);
    const dimEndId = findEntity("time", [
      `${prefix}_dim_end`,
      `${baseName}_dim_end`,
      `${prefix}_dimmung_ende`,
      `${prefix}_display_dimmung_ende`,
    ]);
    const autoDimId = findEntity("switch", [
      `${prefix}_auto_dim`,
      `${baseName}_auto_dim`,
      `${prefix}_auto_dimmung`,
      `${prefix}_automatische_dimmung`,
    ]);
    const brightnessId = findEntity("number", [
      `${prefix}_brightness`,
      `${baseName}_brightness`,
      `${prefix}_helligkeit`,
      `${prefix}_display_helligkeit`,
    ]);

    // Sende-Buttons
    const sendScheduleBtn = findEntity("button", [
      `${prefix}_zeitplan_senden`,
      `${baseName}_zeitplan_senden`,
      `${prefix}_send_schedule`,
      `${prefix}_push_dp30`,
    ]);
    const sendDisplayBtn = findEntity("button", [
      `${prefix}_display_senden`,
      `${baseName}_display_senden`,
      `${prefix}_send_display`,
      `${prefix}_push_dp106`,
    ]);

    return {
      climateId,
      climateObj,
      baseName,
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
    ).replace(/\s*Heizung$/i, "");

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

        .blue-divider {
          height: 1px;
          background: #2b6cb0;
          margin: 12px 0;
          opacity: 0.85;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #4da3ff;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 12px;
        }
        .section-header ha-icon {
          --mdc-icon-size: 18px;
        }

        .select-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
          font-size: 13px;
          font-weight: 500;
        }
        .select-row select {
          flex: 1;
          max-width: 190px;
          background: rgba(255, 255, 255, 0.07);
          color: var(--primary-text-color);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 8px 10px;
          font-size: 13px;
          outline: none;
        }

        .slot-row {
          display: grid;
          grid-template-columns: 78px 1fr 122px;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
        }
        .slot-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          font-size: 11px;
          color: var(--primary-text-color);
          gap: 3px;
        }
        .slot-label ha-icon {
          --mdc-icon-size: 20px;
          color: var(--secondary-text-color);
        }

        .time-box {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }
        .time-box input {
          width: 34px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          color: var(--primary-text-color);
          text-align: center;
          font-size: 13px;
          padding: 5px 2px;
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
          grid-template-columns: 78px 1fr;
          gap: 10px;
          align-items: center;
          padding: 4px 0;
        }
        .dim-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          font-size: 11px;
          gap: 4px;
        }
        .dim-left ha-icon {
          --mdc-icon-size: 22px;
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
          <button class="mode-btn" data-mode="frost" title="Frostschutz">
            <ha-icon icon="mdi:snowflake"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="manual" title="Manuell">
            <ha-icon icon="mdi:hand-back-right"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="auto" title="Zeitplan-Automatik">
            <ha-icon icon="mdi:thermostat-auto"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="heat" title="Heizen">
            <ha-icon icon="mdi:fire"></ha-icon>
          </button>
          <button class="mode-btn" data-mode="lock" title="Tastensperre">
            <ha-icon icon="mdi:lock"></ha-icon>
          </button>
        </div>

        <div class="blue-divider"></div>

        <div class="section-header">
          <ha-icon icon="mdi:calendar-month-outline"></ha-icon>
          <span>${titleBase} Zeitplan</span>
        </div>

        <div class="select-row" id="schedule-select-row">
          <span>verwendeter Zeitplan:</span>
          <select id="schedule-select"></select>
        </div>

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
            <span>Display-<br/>dimmung</span>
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
                <div class="dim-sub-label">Auto-Dimmung</div>
                <div class="toggle-btn" id="auto-dim-toggle" data-entity="${resolved.autoDimId || ""}">
                  <div class="toggle-knob"></div>
                </div>
              </div>
              <div>
                <div class="dim-sub-label">Helligkeit</div>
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
            <span>Speichern</span>
          </button>
        </div>
      </ha-card>
    `;

    const thermoEl = document.createElement("hui-thermostat-card");
    thermoEl.setConfig({
      type: "thermostat",
      entity: this.config.entity,
      name: this.config.name || undefined,
    });
    this._thermostatCard = thermoEl;
    this.shadowRoot.querySelector("#thermostat-slot").appendChild(thermoEl);

    this._bindEvents(resolved);
    this._built = true;
  }

  _bindEvents(
