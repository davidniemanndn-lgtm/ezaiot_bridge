# EZAIoT Bridge for Home Assistant

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/davidniemanndn-lgtm/ezaiot_bridge)](https://github.com/davidniemanndn-lgtm/ezaiot_bridge/releases)
[![License](https://img.shields.io/github/license/davidniemanndn-lgtm/ezaiot_bridge)](LICENSE)

A local Home Assistant custom integration that decodes and encodes the raw Base64 weekly heating schedules (`DP 30`) and display backlight settings (`DP 106`) for **EZAIoT R9Lite / V8W** underfloor heating thermostats (`dq6nlukkifyawj9n`) in combination with **Tuya Local** – completely cloud-free and without cluttering your Home Assistant helpers.

---

## Features

- **Bidirectional Base64 Sync (`DP 30` & `DP 106`):** Automatically decodes incoming schedule and backlight updates from the thermostat / SmartLife app and encodes changes back into raw Base64 strings for `tuya_local`.
- **8 Weekly Heating Slots:** Exposes dedicated `time` and `number` entities (`5 °C – 30 °C`) for all 6 weekday slots (*Morning*, *Out*, *Home*, *Leave*, *Evening*, *Night*) and 2 weekend slots (*Weekend: Day*, *Weekend: Night*).
- **Display & Backlight Control (`DP 106`):** Native entities for active display brightness (`0–100 %`), dimmed brightness (`0–100 %`), and display timeout/dimming settings.
- **Zero Helper Clutter:** Creates clean, grouped device entities directly under your thermostat device instead of dozens of manual `input_datetime` and `input_number` helpers.
- **Automatic Entity Mapping:** Links automatically to your existing `tuya_local` thermostat entities during UI setup (`Config Flow`), with customizable slot labels via integration options.
- **Separate Send Triggers:** Dedicated buttons under **Controls** to push weekly schedule changes (`DP 30`) or display settings (`DP 106`) independently to the thermostat.
- **Window & Door Shut-off:** Select window/door contacts under *Settings → Devices & Services → EZAIoT Bridge → Configure*. When any of them is open (after a configurable delay), the thermostat is switched off; once **all** are closed again, the previous mode (`auto` / manual) is restored. Manual changes in between are respected, and the state survives Home Assistant restarts. A `Fenster-/Türabschaltung` switch lets you pause the feature and shows which contacts are open. Contacts that are only added to the card are display-only.
- **Multilingual (German / English):** Entity names, setup/options dialogs, the dashboard card and its visual editor follow the Home Assistant language (German for `de`, English for everything else). The card finds the bridge entities via the entity registry, independent of language and entity IDs. Existing installations keep their entity IDs.

---

## Prerequisites

1. **Home Assistant** (`2024.12` or newer recommended).
2. **[Tuya Local](https://github.com/make-all/tuya-local)** installed and configured with an EZAIoT R9Lite / V8W device definition that exposes:
   - `schedule_base64` (`DP 30`, `text` entity)
   - `backlight_base64` (`DP 106`, `text` entity)

> **Tip:** A ready-to-use `tuya_local` device definition (`ezaiot_r9lite_thermostat.yaml`) with full `DP 30` and `DP 106` support is available in the [`ezaiot-r9lite-thermostat`](https://github.com/davidniemanndn-lgtm/tuya-local/tree/ezaiot-r9lite-thermostat) branch.

---

## Installation

### Option 1: HACS (Recommended)

1. Open **HACS** in Home Assistant.
2. Click the three dots (`⋮`) in the top right corner and select **Custom repositories**.
3. Add the repository URL:
   ```text
   [https://github.com/davidniemanndn-lgtm/ezaiot_bridge](https://github.com/davidniemanndn-lgtm/ezaiot_bridge)
