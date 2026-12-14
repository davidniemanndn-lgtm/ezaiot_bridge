<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/custom_components/ezaiot_bridge/brand/icon@2x.png" alt="EZAIoT Thermostat (Tuya Local) logo" width="128">
</p>

# EZAIoT Thermostat (Tuya Local)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/davidniemanndn-lgtm/ezaiot_bridge)](https://github.com/davidniemanndn-lgtm/ezaiot_bridge/releases)
[![Works with Tuya Local](https://img.shields.io/badge/works%20with-Tuya%20Local-ff6a00)](https://github.com/make-all/tuya-local)
[![Validate](https://github.com/davidniemanndn-lgtm/ezaiot_bridge/actions/workflows/validate.yml/badge.svg)](https://github.com/davidniemanndn-lgtm/ezaiot_bridge/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A local Home Assistant integration and dashboard card for **EZAIoT R9Lite / V8W** underfloor heating thermostats (`dq6nlukkifyawj9n`), built on top of **[Tuya Local](https://github.com/make-all/tuya-local)**.

> **Independent project:** this integration is made by the community. It is not made, supported or endorsed by EZAIoT / Rti-Tek or Tuya.

The thermostat stores its weekly schedule (`DP 30`) and display dimming (`DP 106`) as raw Base64 strings. The bridge decodes them into normal Home Assistant entities, writes your changes back, and ships a complete dashboard card. Everything runs locally and cloud-free, without dozens of `input_datetime` / `input_number` helpers.

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-overview.png" alt="Thermostat card (schedule collapsed)" width="340">
  &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-schedule.png" alt="Thermostat card with weekly schedule" width="340">
</p>

---

## Contents

- [Features](#features)
- [Supported devices](#supported-devices)
- [Requirements](#requirements)
- [Installation](#installation)
- [Setup](#setup)
  - [1. Add the integration](#1-add-the-integration)
  - [2. Window & door shut-off (optional)](#2-window--door-shut-off-optional)
  - [3. Add the dashboard card](#3-add-the-dashboard-card)
- [Using the card](#using-the-card)
- [Schedule profiles & boost](#schedule-profiles--boost)
- [Heating plan hub (all thermostats at once)](#heating-plan-hub-all-thermostats-at-once)
- [Tuya Local device definition](#tuya-local-device-definition)
- [Data points (DP)](#data-points-dp)
- [Card options (YAML)](#card-options-yaml)
- [Entities created by the bridge](#entities-created-by-the-bridge)
- [Languages](#languages)
- [Troubleshooting](#troubleshooting)
- [Thanks](#thanks)
- [Copyright & trademarks](#copyright--trademarks)
- [License](#license)

---

## Features

- **Weekly schedule (`DP 30`):** 6 weekday slots (*Morning, Late morning, Midday, Afternoon, Evening, Night*) and 2 weekend slots, each with time and target temperature (5–30 °C). Changes made in the SmartLife app or on the thermostat are synced back automatically.
- **Schedule mode:** *Weekdays + weekend* (5+2), *Mon–Sat + Sun* (6+1), *Daily*, or **Custom**: a week plan with its own six slots (time and temperature) for every day. In *Daily* mode, the card hides the weekend slots.
- **Display dimming (`DP 106`):** dimming start/end, auto dimming and brightness (1–100 %).
- **All-in-one dashboard card** with a visual editor: thermostat dial, room and floor temperature, door/window contacts, mode buttons, schedule and display settings.
- **Window & door shut-off:** turns the heating off while a selected contact is open and restores the previous mode once *all* of them are closed again.
- **Schedule profiles & boost:** your own schedules per room (e.g. *Normal*, *Home office*, *Vacation*). Edit them directly in the card, switch with one tap, give them a period (e.g. *Vacation: 12.12. – 19.12.*) for automatic switching, or boost the heating for 30 minutes.
- **Heating plan hub:** switch profiles, set periods, view and copy week plans and start a boost for several thermostats at once.
- **Optional extras (off by default):** window shut-off countdown and a coloured week overview in the card, push notifications when a window stays open or a thermostat goes offline, an away profile when nobody is home, profiles from calendar events, holiday plans in *Custom* mode, heating time, energy and estimated heating cost sensors (also for PV and tenant electricity), calendar rules for all thermostats from one place, a profile backup (export/import), learned pre-heating in *Custom* mode and [user permissions](#user-permissions) per card (who sees it, who may operate it, e.g. for children).
- **Outage notice (on by default):** a repair issue when a thermostat has been unavailable for 15 minutes, plus a *Connection* sensor. See [Outage notice](#outage-notice).
- **Multilingual:** German and English for entities, dialogs, card and editor.
- **No helper clutter:** all entities are grouped under one device per thermostat.

---

## Supported devices

Tested with the **EZAIoT** underfloor heating thermostat (electric heating, 16 A, Tuya product ID `dq6nlukkifyawj9n`), sold as **R9Lite** and **V8W**:

| Model | Where to buy |
|---|---|
| **EZAIoT R9Lite** | [AliExpress](https://www.aliexpress.com/item/1005006020556081.html) |
| **EZAIoT V8W** | [AliExpress](https://www.aliexpress.com/item/1005007003776782.html) |

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/devices/r9lite-black.jpg" alt="EZAIoT R9Lite, black" width="160">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/devices/r9lite-white.jpg" alt="EZAIoT R9Lite, white" width="160">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/devices/v8w-black.jpg" alt="EZAIoT V8W, black" width="160">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/devices/v8w-white.jpg" alt="EZAIoT V8W, white" width="160">
  <br>
  <sub>R9Lite (black, white) and V8W (black, white). Product photos © <a href="https://www.rti-tek.com/">Rti-Tek</a>, provided by the manufacturer.</sub>
</p>

EZAIoT is a brand of **[Rti-Tek](https://www.rti-tek.com/)** (Shenzhen, China), a maker of smart HVAC and garden controls and the manufacturer of these thermostats.

---

## Requirements

1. **Home Assistant 2025.7** or newer.
2. **[Tuya Local](https://github.com/make-all/tuya-local)** with an EZAIoT R9Lite / V8W device definition that exposes:
   - `schedule_base64` (`DP 30`, `text` entity)
   - `backlight_base64` (`DP 106`, `text` entity)
   - plus the usual climate, schedule mode (`select`), anti-frost (`switch`), child lock (`lock`) and floor temperature (`sensor`) entities.

> **Good to know:** You don't need a modified Tuya Local. The bridge ships the EZAIoT device definition (`ezaiot_r9lite_thermostat.yaml` with full `DP 30` and `DP 106` support, plus names and icons) and puts it into Tuya Local by itself, also after every Tuya Local update. See [Tuya Local device definition](#tuya-local-device-definition). The same definition is also available in the [`ezaiot-r9lite-thermostat`](https://github.com/davidniemanndn-lgtm/tuya-local/tree/ezaiot-r9lite-thermostat) branch.

---

## Installation

### Option 1: HACS (recommended)

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=davidniemanndn-lgtm&repository=ezaiot_bridge&category=integration)

1. Open **HACS** in Home Assistant.
2. Search for **EZAIoT Thermostat (Tuya Local)** and install it.
3. **Restart Home Assistant.**

If the search finds nothing yet, add the repository by hand first: in HACS click the three dots (`⋮`) in the top right corner, select **Custom repositories** and add `https://github.com/davidniemanndn-lgtm/ezaiot_bridge` with the type **Integration**.

### Option 2: Manual

1. Copy the folder `custom_components/ezaiot_bridge` into your Home Assistant `config/custom_components/` directory.
2. Restart Home Assistant.

The dashboard card is included in the integration and is loaded automatically. You don't need to add a separate Lovelace resource.

---

## Setup

### 1. Add the integration

**Settings → Devices & services → Add integration → EZAIoT Thermostat (Tuya Local)**

Select the `climate` entity of your thermostat. The schedule (`DP 30`) and display (`DP 106`) entities of the same device are detected automatically. Repeat this for every thermostat.

Only thermostats that **Tuya Local** set up with the **EZAIoT device definition** (`ezaiot_r9lite_thermostat`, R9Lite and V8W) are offered. Thermostats that are already set up are not listed again. The bridge writes the schedule and display settings as raw Tuya data points to the device, so a different device could end up with wrong settings.

A new thermostat starts with these settings, which you can change any time under *Configure*: window shut-off delay **10 s** when opening (10 s when closing), **heating time** sensors switched on, and a copy of the [calendar rules of the hub](#calendars-for-all-thermostats) if the hub has any. Thermostats you set up earlier keep their settings.

For identical devices that use another device definition in Tuya Local, turn on **Allow other Tuya Local thermostats at your own risk**. The next step then lists every thermostat from Tuya Local. Thermostats from other integrations are never offered, because `DP 30` and `DP 106` are Tuya data points.

> **First installation:** when you add the integration for the first time, the bridge puts its device definition into Tuya Local (see [Tuya Local device definition](#tuya-local-device-definition)). If the setup then says the schedule entity (`DP 30`) is missing, restart Home Assistant once (*Settings → Repairs* offers it) and add the thermostat again.

### 2. Window & door shut-off (optional)

**Settings → Devices & services → EZAIoT Thermostat (Tuya Local) → Configure** (per thermostat)

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/integration-options.png" alt="Window and door contact options" width="560">
</p>

| Option | Description |
|---|---|
| **Contacts that turn the heating off** | Window or door contacts (`binary_sensor`). If **any** of them is open, the thermostat is switched off. |
| **Delay when opening** | How long a contact must stay open before the heating turns off (10 s for new thermostats, 30 s for thermostats set up before this version), so short airing is ignored. |
| **Delay when closing** | How long **all** contacts must be closed before the previous mode (auto or manual) is restored (default 10 s). |
| **Week plan: daytime / evening transfer** | Times at which the *Custom* week plan is sent to the thermostat (default 9:00 and 18:00, never at night). See [Custom schedule mode](#custom-schedule-mode-week-plan). |

The collapsible section **Notifications** contains the [outage notice](#outage-notice) (on by default) and optional push notifications (off by default):

| Option | Description |
|---|---|
| **Repair issue on outage** | On by default. See [Outage notice](#outage-notice). |
| **Delay before the notice (minutes)** | Default 15. |
| **Notification service** | e.g. `notify.mobile_app_my_phone` (a `notify` entity such as `notify.telegram` works too). Empty = no notifications. |
| **Window open: notify after** | One notification when one of the contacts above has been open this long (minutes, 0 = off). It is sent once per opening. |
| **Thermostat unavailable: notify after** | One notification when the thermostat has been unavailable this long (minutes, 0 = off), and one when it is back. |
| **Repair notice for missing entities** | On by default. Shows a notice under **Settings → Repairs** while the thermostat, its schedule entities or a contact are missing (e.g. renamed or deleted). It is checked one minute after start and then every 30 minutes, and disappears by itself once everything is back. |

#### Outage notice

If a thermostat fails, you find out without switching anything on:

- **Repair issue:** when the thermostat (its Tuya Local climate entity) has been unavailable for longer than the delay (default **15 minutes**), an issue appears under **Settings → Repairs**. It names the thermostat, since when it has been unavailable and what to check (power, Wi-Fi / IP address, Tuya Local). It disappears by itself once the thermostat delivers data again, no restart needed. There is one issue per thermostat.
- **No false alarms after a restart:** the delay always starts again, so a thermostat that needs a moment after a restart of Home Assistant is not reported.
- **On by default**, also for thermostats you set up earlier. Turn it off or change the delay under *Configure → Notifications*.
- **Connection** diagnostic sensor (`binary_sensor`, device class *connectivity*) per thermostat: *Connected* / *Disconnected*, for your own automations.
- **Push notification:** optional and in addition, via *Notification service* and *Thermostat unavailable: notify after* (see above).

The collapsible section **Automation (optional)** is off by default as well. See [Automatic profiles](#automatic-profiles-away-calendar):

| Option | Description |
|---|---|
| **Away: persons** | `person` entities. When none of them is home for the delay, the away profile is selected. Empty = off. |
| **Away: profile** | Profile used while away, e.g. *Away* with lower temperatures. Create it in the card first. |
| **Away: switch after** | How long everyone has to be away (default 30 min). |
| **Away: return from zone** | Optional `zone`. As soon as someone is in it (e.g. *Almost home*), the previous profile is restored, so the rooms are warm on arrival. |
| **Days off from the Workday sensor** | `binary_sensor` of the [Workday](https://www.home-assistant.io/integrations/workday/) integration. A day off from Monday to Friday gets the week plan of the weekday below. Empty = off. Calendars with days off are added as a calendar rule instead. |
| **Week plan on days off of the Workday sensor** | Weekday whose *Custom* plan is used (default Sunday). |

The collapsible section **Calendars** holds the calendar rules of this thermostat. See [Calendars](#calendars) and [holidays](#holidays):

| Option | Description |
|---|---|
| **Calendar rules** | A list: per rule a `calendar` entity and what applies on its days, either a **profile** (e.g. *Vacation → Profile: Vacation*, *School holidays → Profile: School holidays*) or the **week plan of a weekday** (e.g. *Public holidays → week plan of Sunday*). Add, edit, delete and reorder with the buttons of the list; the upper rule wins. Missing profiles are created as a copy of the base profile. |
| **Profile by event title (optional)** | One or more `calendar` entities. While an event is running whose title matches a profile name, that profile is selected. |

Older settings (vacation, school holiday and public holiday calendars, *Calendars with a fixed profile*) are turned into rules automatically.

The collapsible section **Heating time and energy (optional)** is off by default too:

| Option | Description |
|---|---|
| **Heating time sensors** | Creates sensors that count how long the thermostat has been heating (from its `hvac_action`): **today**, **yesterday**, **this week** (from Monday), **this month** and **this year**. They count from the moment you switch them on, reset at the start of each period and survive restarts. With a heater power set they are always created. |
| **Heater power** | Power of the floor heating in watts. Greater than 0 also creates an **energy sensor** (kWh, *total increasing*) that you can add to the energy dashboard. It is an estimate: heating time × power. With an electricity price in the **EZAIoT Bridge** entry (see [heating costs](#heating-costs)), cost sensors are added. **0 = power unknown:** only the heating time is counted, no energy sensor. |

### Heating costs

In the hub (entry **EZAIoT Bridge**, *Configure*), the collapsible section **Heating costs (optional)** applies to all thermostats with a heater power:

| Option | Description |
|---|---|
| **Grid electricity price** | Fixed price in ct/kWh. Empty or 0 = no costs (unless a price sensor is set). |
| **Electricity price from sensor** | Optional, e.g. a dynamic tariff. Takes precedence over the fixed price. Unit €/kWh or ct/kWh. |
| **How is power from PV and battery billed?** | **Grid power only** (no PV) · **PV/battery power is free** (e.g. a tenant pays only for grid power) · **PV/battery power at its own price** (e.g. tenant electricity from the landlord) · **Own system** (self-consumed power costs the lost feed-in tariff). |
| **Price for PV/battery power** | ct/kWh, only for *at its own price*, e.g. 16 ct/kWh. |
| **Feed-in tariff** | ct/kWh, only for *Own system*. 0 = self-consumed power is free. |
| **House consumption** | Current consumption of the house or flat (W or kW). Needed for the PV/battery share. |
| **Grid import (optional)** | Current import from the grid (W or kW). The most accurate way: share = 1 − grid import ÷ house consumption (includes the battery). |
| **PV power / battery discharge (optional)** | If there is no grid import sensor: share = (PV power + battery discharge) ÷ house consumption. A *PV self-consumption* sensor works as PV power too. |

Each thermostat then gets **Heating cost today / yesterday / this week / this month / this year** (in your Home Assistant currency). Every minute while heating, the bridge adds *energy × price*, with price = grid price × (1 − share) + PV/battery price × share (at most 100 % share). Example: grid 30 ct, tenant electricity 16 ct, half of the consumption from PV → 23 ct/kWh.

> **The costs are an estimate.** They assume the heating draws its full power whenever the thermostat reports *heating*, and the PV/battery share is estimated from the whole house. The actual consumption can differ noticeably. The attributes show the prices, the billing model, the share and this note.

The collapsible section **Learn heat-up time (optional)** is off by default as well:

| Option | Description |
|---|---|
| **Learn heat-up time and start earlier** | Learns how fast the room warms up and starts warmer slots of the *Custom* week plan earlier, see [pre-heating](#pre-heating). |
| **At most this much earlier** | Upper limit for the head start (default 120 min). |

How it behaves:

- If you switch the heating back on yourself while a window is open, the bridge leaves it on.
- The state survives Home Assistant restarts.
- Once contacts are configured, the thermostat gets a **Window/door shut-off** switch. Use it to pause the feature, for example in summer. Its attributes show which contacts are currently open.
- Contacts that are only added to the **card** are display-only and never switch the heating.

### 3. Add the dashboard card

Edit a dashboard → **Add card** → **EZAIoT Thermostat Card**. Everything can be configured in the visual editor:

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-editor.png" alt="Visual card editor" width="380">
</p>

- **Thermostat:** the only required field.
- **Door / window contacts:** shown as round icons in a frame below the dial, doors first. Open contacts are highlighted.
- **Display names:** give every contact its own short name, e.g. *Large* instead of *Bedroom large window*. Leave a field empty to use the automatic name.
- **More entities:** floor temperature, schedule mode, anti-frost and child lock are detected automatically. Set them here only if detection picks the wrong entity.
- **Show floor temperature:** *In the dial* (below the room temperature) or *As chip*.
- **Show profile row:** shows the *Profile* and *Boost* buttons below the mode buttons.
- **Who sees the profile row:** *Only selected users* or *Everyone except selected users* – tick the users in the list (admins only). Everyone else sees the card without the Profile and Boost buttons.
- **Always collapse schedule when opening:** the schedule section starts collapsed every time you open the dashboard.

**Preview in the card picker:** the picker shows a live preview with your first thermostat that is set up with the bridge. Without one, an animated demo is shown.

---

## Using the card

| Button | Function |
|---|---|
| ❄️ **Frost protection** | Toggles the thermostat's anti-frost mode (blue when on). |
| ✋ **Child lock** | Locks / unlocks the buttons on the thermostat. Orange with a crossed-out hand while locked. |
| 🅰️ **Auto** | Switches to the weekly schedule. **Long press** collapses / expands the schedule section. |
| 🔥 **Manual** | Fixed target temperature (manual mode). Highlighted while active. |
| ⏻ **Off** | Turns the thermostat off. Red while off; tap again to switch back on in auto mode. |
| 📅 **Profile** | Shows the selected schedule profile; tap to open the profile list (see [profiles](#schedule-profiles--boost)). |
| 🚀 **Boost** | Heats for a while at a higher temperature, with a countdown; tap again to stop. |

**Schedule section:**

- Choose the schedule mode.
- Adjust times and temperatures. Times use the normal time field of your browser (tap it to pick the time, or type it).
- Set display dimming. Default: display off from **20:00 to 8:00**.
- **Display always off:** switch it on to keep the display dark all the time (dimming 0:00–0:00). It is sent to the thermostat right away. While it is on, dimming times, auto dimming and brightness are hidden and locked; switch it off to get back to 20:00–8:00.
- Press **Save** to send the schedule and display settings to the thermostat. Changes are stored in the selected profile right away, but the thermostat only gets them when you press Save, so you can edit several slots first.

**Long press** gestures (a short tap does nothing, so nothing opens by accident while scrolling):

| Long press on | Opens |
|---|---|
| a door / window chip | details and history of the contact |
| the **target temperature** in the dial | history and activity of the thermostat |
| another part of the dial center | details of the thermostat |
| the floor temperature in the dial | details and history of the floor sensor |
| the **Auto** button | collapses / expands the schedule section |

### Card design: classic or glass

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-styles.png" alt="Thermostat card in the glass design (dark and light) and in the classic design" width="720">
</p>

In the card editor, **Design** switches the thermostat card between:

- **Classic**: the previous look (default, nothing changes for existing cards).
- **Glass, automatic (follows Home Assistant)** / **Glass (dark)** / **Glass (light)**: a glass look: raised buttons that look pressed when active with a glowing icon (the *Profile* and *Boost* buttons too), inset fields, an orange accent for heating and the schedule section in glass blue. *Automatic* follows the light/dark mode of Home Assistant (your profile or the theme) and switches along when it changes. Everything else works exactly the same.

  - **Dark** uses the card colour of your dashboard theme (in the default theme a neutral graphite grey), slightly lighter at the top, so the card blends in with your other cards.
  - **Light** uses a bright frosted surface with soft shadows.

  In the glass design the card has its **own dial** instead of the Home Assistant thermostat: drag the ring or use − / + to set the target temperature (sent to the thermostat when you let go, or shortly after the last tap). A small dot shows the room temperature on the ring. The centre shows the status (or the window shut-off countdown), the target, the room temperature and the floor temperature. A long press works as before: on the target for history, on the floor temperature for the floor sensor, elsewhere for the thermostat details.

  <p align="center">
    <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-ring.png" alt="Glass dial: green while idle, orange while heating" width="560">
  </p>

  The dial is a wide ring in a dark groove with a fine scale, and a centre disc that is lighter at the top. The **ring colour** shows what the thermostat is doing: **green** while idle and **orange** while heating. When the thermostat is off, the ring is hidden and the centre shows *Off*. The ring has no glow effects, so it looks the same on a PC, on Android and on an iPhone.

  A round **thermostat button** at the top left opens the thermostat details. The round **arrow button** at the top right opens and closes the schedule section; it points up while the schedule is open. With a restricted card it is hidden. While heating it is pressed in with an orange edge. Active mode buttons get a slightly stronger edge.

  **Windows and doors** are shown as round buttons in an inset frame that is as wide as the mode buttons below, with the name underneath. A closed contact is raised, an open one is pressed in with an orange edge and orange text, and the icon changes: the window sash swings into the room, the door leaf swings open. Doors come before windows. Long names are shortened with "…". A long press opens the sensor details. Without contacts the frame is hidden. The window shut-off countdown is never shown in the frame but in the dial instead of *Idle*.

  <p align="center">
    <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-contacts.png" alt="Glass: door and window open (top) and closed (bottom), dark and light" width="640">
  </p>

  The **schedule section** uses blue instead of orange: the section icon, the selected day, the time slot heading, the temperatures and the *Save* button. Orange stays reserved for heating.

  <p align="center">
    <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-schedule-prism.png" alt="Glass: schedule section in blue, dark and light" width="640">
  </p>

**Active profile:** in both designs the schedule header shows *Active profile: Normal* (the profile you are editing). If the card is narrow, it moves to its own line below the title.

**Labels under the mode buttons** (`button_labels`) shows *Frost*, *Lock*, *Auto*, *Manual* and *Off* under the icons. It is on by default in the glass design and off in the classic one, and can be switched in both.

### Window countdown and week overview (optional)

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/week-overview.png" alt="Window shut-off countdown in the dial and coloured week overview" width="340">
</p>

Both are off by default and can be switched on in the card editor:

- **Window shut-off countdown** (`show_countdown`): while the bridge's [window shut-off](#2-window--door-shut-off-optional) is waiting, the thermostat dial shows *Off in 25 s* (orange) or *On in 8 s* (green) instead of *Idle* / *Heating*. While the heating is paused it shows *Heating paused*. Afterwards the normal status is back. Needs contacts configured in the integration options.
- **Week overview** (`show_week_graph`): a Mon–Sun timeline coloured by temperature (pastel blue up to 17.5 °C, then light yellow, orange and red the warmer it gets; the text turns black or white for readability). A line with the current time marks *now*, and the part of today that has already passed is lightly hatched. It follows the schedule mode (5+2, 6+1, daily or custom). In *Custom* mode, tap a day to open it in the schedule below. Choose where it appears:
  - **Always show**: above the schedule, also when the schedule is collapsed.
  - **Collapse with the schedule**: inside the schedule section, so it collapses and expands with it (long press on the Auto button).

### Restrict the card per user (optional)

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-restricted.png" alt="Card for a restricted user: the temperature can only be changed by ±2 °C" width="320">
  &nbsp;
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/editor-restrict.png" alt="Card editor: restriction per user" width="320">
</p>

For a kids' room, for example, you can restrict what selected users may do in this card. Open **User permissions** in the card editor (requires an admin account) and tick the users under **Who can operate it**. Then choose what they may do:

| Mode | What these users can do |
|---|---|
| **Change the temperature, within limits** (`range`) | Change the target temperature by at most ±X °C around the temperature of the current schedule slot (default ±2 °C). Larger changes are limited, e.g. 21 °C in the plan → 19–23 °C. |
| **Only switch the profile** (`profile`) | Select another [profile](#schedule-profiles--boost). Boost and editing profiles are not available. |
| **View only** (`view`) | Look, but change nothing. |

In every mode the schedule section is hidden, the mode buttons only show the state, and detail dialogs of the thermostat (where everything could be changed) don't open. A chip such as *Restricted: ±2 °C* shows the restriction, and a short message explains why an action was blocked. Everyone else uses the card as usual.

> **Note:** This only restricts **this card**. The users can still reach the thermostat in other dashboards, in the entity settings or with automations. For a real child lock, give them a non-admin account and a dashboard of their own that only contains this card. The thermostat's own child lock (the hand button) blocks the buttons on the device.

#### User permissions

All permissions are in one section of the card editor, **User permissions** (requires an admin account). Each part shows a summary (e.g. *Visible to 2 of 5 users*, *1 user restricted*) and a list of the Home Assistant users with picture or initials. Service accounts (system users, Claude, mqtt, Supervisor …) are not listed. The choice *only / except* appears once a user is ticked.

| Setting | Options | Keys |
|---|---|---|
| **Who can see it** (the whole card) | Everyone / Only selected users / Everyone except selected users | `visible_users`, `visible_mode` (`only` / `except`) |
| **Who sees the profile row** | same | `profile_visible_users`, `profile_visible_mode` |
| **Who sees the schedule (expand)** | same | `schedule_visible_users`, `schedule_visible_mode` |
| **Who can operate it** | Everyone who can see it / selected users restricted (temperature within limits, only switch the profile, view only) | `restricted_users`, `restricted_mode`, `restricted_range` |

The heating plan hub has *Who can see it*, *Who sees the hub (expand)* and *Who can operate it* with two levels: **View only** (`view`, default) and **Only switch the profile** (`profile`). Restricted users see the rooms and profiles, but the hub settings, schedules, display, boost and backup are hidden for them. With `profile` they can switch profiles, but not create, rename or delete them. Inside the popup of the thermostat card the restriction of that card applies.

No selection = all users. If a user may not see the card, it is hidden for them. In the editor preview admins always see everything, with the note *Hidden for you*. Older keys (`profile_users`, `profile_users_mode`, `restrict_users`, `restrict_mode`, `restrict_range`) keep working and are converted the next time you save the card in the editor.

#### Settings in the card (gear)

Home Assistant shows **Configure** of an integration to administrators only. So that other people in the household can still adjust the heating, both cards have a **gear** (thermostat card: next to the schedule title, heating plan hub: in the header). It opens the same settings as **Configure**, with the same fields, checks and questions (for example when calendar rules are passed on to all thermostats). The thermostat card opens the settings of its thermostat, the hub opens the settings for all thermostats.

| Setting | Options | Where it is stored |
|---|---|---|
| **Who can change settings** | Administrators only (default) / administrators and selected users | Option `settings_users` of the entry *EZAIoT Bridge – General* |

You set the list in the card editor under **User permissions** (admins only) or in the integration: *EZAIoT Bridge – General* → **Configure** → **User permissions**. The gear is shown to administrators and to the users on the list, no one else sees it. Home Assistant checks the permission on every save, so hiding the gear is not the only protection. The list itself and the **Tuya Local** section stay administrator-only. After saving, the entry reloads, so the entities of that room are unavailable for a few seconds.

### Custom schedule mode (week plan)

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/custom-mode.png" alt="Custom schedule mode: week plan with its own slots for every day" width="480">
</p>

The thermostat itself only knows 5+2, 6+1 and daily. Choose **Custom** in *Schedule mode* to give **every weekday its own six slots** (time and temperature):

- **Tap a day** (Mo … Su) to edit it. The slot rows below then show this day's times and temperatures. Today is underlined in green.
- **Copy to other days** copies the selected day to the days you tap, e.g. Monday to Tuesday–Friday.
- Changes that apply right now are sent to the thermostat immediately.

**When is the plan sent?** Writing to the thermostat briefly lights up its display, so the bridge **never writes at night**. It sends the plan at two times (adjustable in the integration options, default **9:00** and **18:00**):

| Time | What the thermostat receives |
|---|---|
| **Daytime** (9:00) | today's day plan |
| **Evening** (18:00) | the rest of today **and tomorrow morning** (until 9:00), so nothing has to be written at midnight |

If tomorrow has the same plan as today, nothing is written at all. The bridge also skips writing whenever the thermostat already has the right plan (e.g. after a Home Assistant restart at night).

**Send now:** to send the plan right away instead of waiting for the next transfer time, tap **Send now** next to the status line in the *Custom* section of the card, or **Send now to … rooms** in the *Week plan* section of the [hub](#heating-plan-hub-all-thermostats-at-once) (only rooms in *Custom* mode). It works like a scheduled transfer (including pre-heating). The *Save schedule* button entity of the bridge does the same, e.g. for automations.

<a id="holidays"></a>**Holidays:** with a calendar rule *→ week plan of …* (under *Configure → Calendars*) and/or a Workday sensor (under *Configure → Automation*), a day off from Monday to Friday (e.g. a public holiday) uses the plan of another weekday (e.g. Sunday). In a calendar, every all-day event on that day counts (multi-day events such as school holidays too); events with a time don't. The bridge checks yesterday, today and tomorrow before each transfer, so the evening before a holiday already gets the holiday morning. Weekends keep their own plans. The card shows *Holiday: plan of Sunday* in the status line.

<a id="pre-heating"></a>**Pre-heating (optional):** switched on under *Configure → Learn heat-up time*, the bridge measures how fast the room warms up. Each time the target temperature rises (by the schedule or by hand) and the room is colder, it measures the time until the room reaches the target and keeps a running average in °C per hour. From the second measurement on, every slot that is warmer than the one before starts earlier when the plan is sent: difference ÷ rate, in steps of 5 minutes and at most the set limit. Example: 18 → 21 °C at 1.5 °C/h starts 2 hours earlier, so it is warm at the set time. Measurements shorter than 10 minutes or longer than 6 hours, and those interrupted by an open window or a new target, are ignored. The saved plan and the card keep your times; the week overview shows *Pre-heating: 1.5 °C/h*. The learned rate survives restarts.

**Multiple custom plans:** the week plan is stored in the selected **profile**. Create one profile per plan (e.g. *Normal*, *Shift work*, *Home office*), set each to *Custom* and switch between them, or give them a period (see below).

How it works: the thermostat runs in *daily* mode (6 slots) and the bridge writes the plan it needs until the next transfer. If the evening plan would need more than 6 slots, slots with the same temperature are merged first, then the two closest slots. While *Custom* is active the real schedule is kept by the bridge, so changes made in the SmartLife app are overwritten at the next transfer. When you switch to *Custom* for the first time, the week plan is filled from the current schedule (Mon–Fri from the weekday slots, Sa/Su from the weekend slots; a previous custom weekend setting is taken over).

> **Note:** This assumes that the thermostat uses the first six slots in *daily* mode. Please report if your device behaves differently.

---

## Schedule profiles & boost

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/card-profiles.png" alt="Profile list with periods" width="480">
</p>

Below the mode buttons the card shows **Profile** (with the selected profile, e.g. *Normal*) and **Boost**. Profiles are stored per thermostat in the bridge, so they work on every dashboard, survive restarts and can be used in automations.

### How profiles work

- **One profile is always selected.** The schedule section of the card *is* this profile: whatever you change there (times, temperatures, schedule mode) is **saved to the selected profile automatically**. The schedule header shows which profile you are editing (*Active profile: …*).
- **Tap the Profile button** to open the list of profiles. **Tap a profile** to select it: its schedule is written to the thermostat and from now on you edit this profile below.
- **+ New profile** creates a profile from the current schedule and selects it. Then adjust its times and temperatures below.
- The first profile (created automatically as **Normal**) is the **base profile**. It applies whenever no other profile has a period.

### Periods (vacation, home office, …)

**Long press** a profile (except the base profile) to give it a period, e.g. *Vacation: 12.12. – 19.12.* The bridge switches to this profile at the start of the first day and back to the previous profile (usually *Normal*) after the last day. Periods must not overlap. A running period is marked as *running* in the list. Expired periods are removed automatically.

If the thermostat was in manual mode when a period starts, it is switched to auto (so the profile schedule applies) and back to manual afterwards.

The long-press menu is also where you **rename** and **delete** a profile. The last remaining profile cannot be deleted.

### Automatic profiles (away, calendar)

Optional, set up under *Configure → Automation* and *Configure → Calendars* (see [step 2](#2-window--door-shut-off-optional)):

- **Away:** when none of the selected persons is home for the delay, the bridge selects the away profile. When someone comes home (or enters the *return zone*), the previous profile is selected again.
- **Calendar:** while an event is running whose title is a profile name (e.g. *Home office*, upper/lower case doesn't matter), this profile is selected. Afterwards the previous profile comes back. Events with other titles are ignored. You can select several calendars; overlapping events are recognised too (the bridge asks the calendars every 5 minutes, not only when the calendar's state changes).
- **Calendar rules:** every running event in the calendar of a rule *→ Profile* selects that profile, whatever its title (see [Calendars](#calendars)). Order: event title = profile name, then the rules from top to bottom.
- **Priority:** a [period](#periods-vacation-home-office-) from the card wins, then a calendar event, then away. Example: if you leave during a vacation period, nothing changes; when the period ends while you are still away, the away profile follows.
- **You stay in control:** if you select a profile yourself while an automatic profile is active, the bridge doesn't switch back and doesn't force the automatic profile again until the reason has ended (e.g. you came home).
- The card shows an automatically selected profile with its own icon on the Profile button (🏠 away, 📅 calendar). The state survives restarts.

#### Public and school holidays in Germany (all 16 states)

1. **Public holidays:** add the [Holiday](https://www.home-assistant.io/integrations/holiday/) integration (*Settings → Devices & services → Add integration → Holiday*), country *Germany* and your state. It creates a calendar (e.g. `calendar.germany_ni` for Lower Saxony) with the nationwide holidays plus those of the state. Choose *Germany* without a state for the nationwide holidays only. The holiday data comes from the open-source library [python-holidays](https://github.com/vacanza/holidays), works offline and is updated with Home Assistant.

   Nationwide: New Year's Day, Good Friday, Easter Monday, Labor Day, Ascension Day, Whit Monday, German Unity Day, Christmas Day, Second Day of Christmas. In addition per state:

   | State | Code | Additional holidays |
   |---|---|---|
   | Baden-Württemberg | `BW` | Epiphany, Corpus Christi, All Saints' Day |
   | Bavaria (Bayern) | `BY` | Epiphany, Corpus Christi, All Saints' Day; Assumption Day with the *catholic* category |
   | Berlin | `BE` | International Women's Day |
   | Brandenburg | `BB` | Reformation Day (Easter Sunday and Whit Sunday are on a Sunday anyway) |
   | Bremen | `HB` | Reformation Day |
   | Hamburg | `HH` | Reformation Day |
   | Hesse (Hessen) | `HE` | Corpus Christi |
   | Lower Saxony (Niedersachsen) | `NI` | Reformation Day |
   | Mecklenburg-Western Pomerania | `MV` | International Women's Day, Reformation Day |
   | North Rhine-Westphalia | `NW` | Corpus Christi, All Saints' Day |
   | Rhineland-Palatinate | `RP` | Corpus Christi, All Saints' Day |
   | Saarland | `SL` | Corpus Christi, Assumption Day, All Saints' Day |
   | Saxony (Sachsen) | `SN` | Reformation Day, Repentance and Prayer Day; Corpus Christi with the *catholic* category |
   | Saxony-Anhalt | `ST` | Epiphany, Reformation Day |
   | Schleswig-Holstein | `SH` | Reformation Day |
   | Thuringia (Thüringen) | `TH` | World Children's Day, Reformation Day; Corpus Christi with the *catholic* category |

   Holidays that only apply in some municipalities (e.g. Assumption Day in Bavaria) can be added under *Configure* of the Holiday integration as an additional *category*.

2. **School holidays:** Home Assistant has no built-in school holiday source, and they are set per state (there are no nationwide school holidays). Add the [Remote Calendar](https://www.home-assistant.io/integrations/remote_calendar/) integration with the URL of an iCal/ICS file for the school holidays of your state (offered by several school holiday websites), or import such a file into a [Local Calendar](https://www.home-assistant.io/integrations/local_calendar/).
3. Under *Configure → Calendars* (of a thermostat, or for all of them in the *EZAIoT Bridge* entry), add rules, e.g.:
   - *Germany, NI → week plan of Sunday*: public holidays use the Sunday plan.
   - *School holidays → Profile: School holidays*: the whole school holiday period uses its own profile.

<a id="calendars"></a>
### Calendars for all thermostats

In the **EZAIoT Bridge** entry (*Settings → Devices & services → EZAIoT Thermostat → EZAIoT Bridge → Configure*, section **Calendar rules**) you set the calendar rules once. On saving they are entered into every thermostat, so each thermostat has its own copy. If nothing is set there, every thermostat keeps its own rules.

- **Different rules in one thermostat:** change them under *Configure → Calendars* of that thermostat. The difference is kept. If the change makes it differ from the hub, you are asked first: **Save the difference** or **Use the hub's calendars**.
- **Change the hub:** if a thermostat has other calendars than the hub had before, a second step lists them and asks: **Overwrite all thermostats** or **Keep differences, update only the others**. Thermostats without a difference are updated without asking.

### Boost

Tap **Boost** to heat in manual mode at the boost temperature (default 24 °C) for the boost duration (default 30 min). Set both in the expanded schedule of the card, row **Boost** (− / +), or with the entities *Boost duration* and *Boost temperature* of the thermostat (under *Configuration*). They apply from the next boost. The button shows a countdown. Afterwards the thermostat returns to its previous mode (and temperature). Tap again to stop early. Switching to auto or off yourself also ends the boost. If a window is opened during the boost, the window/door shut-off takes over and restores the previous mode once all contacts are closed.

### Services

All functions are available as services for automations. The target is the thermostat's **Schedule profile** select entity:

| Service | Fields |
|---|---|
| `ezaiot_bridge.select_profile` | `name` (or use `select.select_option` on the profile entity) |
| `ezaiot_bridge.create_profile` | `name`, optional `icon` (from the current schedule) |
| `ezaiot_bridge.rename_profile` | `name`, `new_name` |
| `ezaiot_bridge.delete_profile` | `name` |
| `ezaiot_bridge.set_profile_period` | `name`, `start`, `end` (dates, inclusive) |
| `ezaiot_bridge.clear_profile_period` | `name` |
| `ezaiot_bridge.set_schedule_mode` | `mode`: `5_2`, `6_1`, `7` or `custom` (stored in the selected profile) |
| `ezaiot_bridge.set_custom_slot` | `day` (0 = Mon … 6 = Sun, or a list such as `[0, 1, 2, 3, 4]`), `slot` (1–6), optional `time`, `temperature` (week plan) |
| `ezaiot_bridge.copy_custom_day` | `source` day, `targets` (list of days) |
| `ezaiot_bridge.copy_custom_week` | `source` (profile select of another thermostat), optional `activate` (switch to *Custom*, default `true`) |
| `ezaiot_bridge.copy_schedule` | `source` (profile select, also the target itself), optional `profile` (default: the one selected there), optional `mode` (default: the mode of that profile), optional `to_profile` (default: the selected profile; a new name creates the profile without selecting it). Copies schedule, week plan and mode into that profile; it is only written to the thermostat if that profile is selected. |
| `ezaiot_bridge.set_schedule_slot` | `slot` (1–6 weekdays, 7 weekend day, 8 weekend night), optional `time`, `temperature` (thermostat schedule of the selected profile) |
| `ezaiot_bridge.start_boost` | optional `duration` (min), `temperature` |
| `ezaiot_bridge.stop_boost` | – |
| `ezaiot_bridge.export_profiles` | – (returns all profiles as a response) |
| `ezaiot_bridge.import_profiles` | `data` (the export), optional `mode`: `merge` (default, profiles with the same name are replaced, others kept) or `replace` (all existing profiles removed). Expired or overlapping periods are dropped. |

```yaml
# Example: home office profile for next week
action: ezaiot_bridge.set_profile_period
target:
  entity_id: select.living_room_heating_schedule_schedule_profile
data:
  name: Home office
  start: "2026-12-07"
  end: "2026-12-11"
```

Several thermostats can be targeted at once, e.g. all thermostats that have a *Vacation* profile:

```yaml
action: select.select_option
target:
  entity_id: >
    {{ states.select
       | selectattr('entity_id', 'in', integration_entities('ezaiot_bridge'))
       | selectattr('attributes.options', 'contains', 'Vacation')
       | map(attribute='entity_id') | list }}
data:
  option: Vacation
```

Copy all profiles from one thermostat to another (script):

```yaml
sequence:
  - action: ezaiot_bridge.export_profiles
    target:
      entity_id: select.living_room_heating_schedule_schedule_profile
    response_variable: backup
  - action: ezaiot_bridge.import_profiles
    target:
      entity_id: select.bathroom_heating_schedule_schedule_profile
    data:
      data: "{{ backup }}"
      mode: merge
```

---

## Heating plan hub (all thermostats at once)

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/rooms-card.png" alt="Heating plan hub for several thermostats" width="420">
</p>

Edit a dashboard → **Add card** → **EZAIoT Heating plan hub** (card type `custom:ezaiot-rooms-card`). The card finds all thermostats set up with the bridge automatically.

**As a popup from a thermostat card:** switch on **"Heating plan hub" button** (`show_hub_button: true`) in the thermostat card. When you expand the schedule, a button at its top opens the hub over the dashboard, in the design of the thermostat card: the whole hub with all rooms selected (tap *None* or single rooms to narrow it down). Close it with ✕, a tap next to it or Esc.

**Tap the header** to collapse or expand the card. Collapsed, it is a single button. Like the schedule of the thermostat card, it is **collapsed every time you open the dashboard** (*Collapsed when opening the dashboard*, on by default). Switch that off (`start_collapsed: false`) and the card remembers whether it was open or collapsed. With only one room selected, the texts say *room* instead of *rooms*. With no room selected, only the room list and a short hint are shown.

**Design:** like the thermostat card, the hub can be shown in the **glass** design (`card_style`: `prism_auto`, `prism` or `prism_light`, see [Card design](#card-design-classic-or-glass)): sections as inset fields, raised buttons, selected rooms pressed in with a green edge, and the active profile, the selected days and the main actions in glass blue (like the schedule section of the thermostat card). Default is `classic`.

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/rooms-prism.png" alt="Heating plan hub in the glass design, dark and light" width="720">
</p>

1. **Select rooms:** tap the rooms you want to change (or *All* / *None*). Each room shows its current profile and temperature; a calendar icon means *Custom* mode, a rocket means boost, a flame means heating.
2. **Profiles:** all profiles of the selected rooms are listed with the number of rooms that have them (e.g. *2/3*). A green profile is active in all selected rooms, a green edge means it is active in some of them.
   - **Tap** a profile: all selected rooms that have it switch to it. Rooms without it are skipped and listed below the card. If it is already active everywhere, nothing is sent to the thermostats.
   - **Long press** a profile: set or remove a **period** (e.g. vacation), **rename** or **delete** it in the selected rooms. Rooms where it is the base profile are skipped for periods.
   - **+ New profile in selected rooms:** creates the profile in every selected room that doesn't have it yet (each room starts with its current schedule).
3. **Schedule mode:** set *Weekdays + weekend*, *Mon–Sat + Sun*, *Daily* or *Custom* for all selected rooms. The list starts with the mode of the plan shown below; picking another mode also switches the week overview and the slots below to it.
4. **Week plan:**
   - **Plan of:** pick a room and one of its profiles (e.g. *Living room · Vacation*). The colour week overview shows this plan in the selected schedule mode; tap a day to edit it below.
   - **To:** where the copy goes: *Active profile* (default), any profile of the selected rooms (e.g. *Vacation → Normal*) or *New profile …* with a name (e.g. *Normal → Winter*). Rooms without that profile get it created; a new profile is not activated.
   - **Copy to selected rooms:** copies the plan shown (schedule, week plan and mode) into that profile of the selected rooms. A different profile of the same room works too. It is only sent to a thermostat where the target profile is active.
   - **Set a slot for all:** the choice follows the schedule mode: *Custom* = days Mon–Sun with slots 1–6, *Weekdays + weekend* = *Mon–Fri* (slots 1–6) or *Sat–Sun* (weekend day/night), *Mon–Sat + Sun* = *Mon–Sat* or *Sun*, *Daily* = slots 1–6. Time and temperature are prefilled from the plan shown. Change them and tap **Set**: the slot changes in the active profile of all selected rooms.
5. **Display:** *Display always off* for the selected rooms (shown as *2/3* like the profiles). Tapping it switches the display off for good in all selected rooms, tapping again goes back to 20:00–8:00. It is sent to the thermostats right away.
6. **Boost:** start or stop a boost in the selected rooms.

The result is shown at the bottom, e.g. *Vacation: 3 rooms · skipped: Bathroom*.

```yaml
type: custom:ezaiot-rooms-card
title: Heating plan hub       # optional
card_style: prism_auto        # classic (default), prism_auto, prism or prism_light
icon_color: light-blue        # optional, a Home Assistant colour name, "#rrggbb" or [r, g, b]
text_color: white             # optional
entities:                     # optional, default: all thermostats with the bridge
  - climate.living_room_heating
  - climate.bathroom_heating
preselect: all                # all (default) or none
start_collapsed: true         # default; false = remember open/collapsed
visible_users: []             # optional: who sees the card (empty = everyone), with visible_mode only/except
restricted_users: []          # optional: restricted users, with restricted_mode view (default) or profile
schedule_visible_users: []    # optional: who may expand the hub (empty = everyone), with schedule_visible_mode only/except
show_mode: true
show_week: true
show_display: true            # display always off
show_boost: true
show_backup: false            # export/import buttons
```

<p align="center">
  <img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/rooms-backup.png" alt="Backup section of the rooms card" width="420">
</p>

**Backup (optional, `show_backup: true`):** **Export** saves the profiles of the selected rooms to a JSON file. **Import** reads such a file: every room gets its own profiles back. If the file contains only one room, all selected rooms get its profiles, which is a quick way to copy profiles from one room to others. By default profiles are merged (same name = replaced, including the base profile); tick *Replace existing profiles* to remove all others first.

---

## Tuya Local device definition

A Tuya Local update through HACS replaces the whole `custom_components/tuya_local` folder, so changes made there are lost. The bridge therefore keeps the EZAIoT changes itself and puts them back:

| File in `tuya_local` | What the bridge does |
|---|---|
| `devices/ezaiot_r9lite_thermostat.yaml` | Replaced by the bridge's version if it differs. |
| `icons.json`, `translations/de.json`, `translations/en.json` | Merged: only missing entries are added (e.g. `schedule_base64`, `hysteresis`). Everything else stays as Tuya Local ships it, including entries Tuya Local already has itself. |

**When it happens** (only after a Tuya Local update, otherwise nothing is touched):

1. **Right after the update:** the bridge checks the version of Tuya Local every 5 minutes and applies the changes as soon as it changes, before you restart.
2. **When Home Assistant shuts down:** one last check before the restart, in case you restarted right after the update.
3. **On startup:** as a safety net, e.g. after a power cut. Only then a second restart is needed; *Settings → Repairs* offers it.

So the one restart Tuya Local asks for after an update is enough.

**Backup:** before the first change to a Tuya Local version, the bridge copies the original files to `ezaiot_bridge_backup/tuya_local/<version>/` in your configuration folder (outside `custom_components`, so HACS updates don't remove it). Each file is backed up only once per version, so the backup always holds the files exactly as Tuya Local shipped them. Besides the backup of the installed version, the two most recent older ones are kept; older backups are deleted automatically.

**Settings:** the integration creates an extra entry **EZAIoT Bridge** by itself (once, next to your thermostats). Its *Configure* opens the **hub: settings for all thermostats** (calendar rules, heating costs, Tuya Local); a thermostat's *Configure* only has that thermostat's settings.

- *Tuya Local → Apply changes automatically*: off on new installations. You are asked during setup, with a list of what gets changed; without your consent Tuya Local is not touched. Installations from earlier versions keep it on. Applies to all thermostats.
- *Tuya Local → Restore Tuya Local now* (shown once a backup exists): after saving, asks once more, then puts the original files back and turns the automatic option off. Restart Home Assistant afterwards (*Settings → Repairs* offers it). Also available as the action `ezaiot_bridge.restore_tuya_local` (administrators only; automations may call it).

**Device EZAIoT Bridge:** the general entry has a service device with two buttons (under *Configuration*) and diagnostic sensors. All of them can be put on a dashboard:

| Button | Does |
|---|---|
| Tuya Local: apply changes now | Applies the changes right away (the original files are backed up first) and turns the automatic option back on. Afterwards *Settings → Repairs* offers a restart. |
| Restore Tuya Local | Same as *Restore Tuya Local* under *Configure*. Only available once a backup exists. |

Buttons on a dashboard have no confirmation by default. For the restore button, add one in the card's tap action (*Confirmation*).

| Sensor | Shows |
|---|---|
| Tuya Local changes | *Applied*, *Error*, *Turned off*, *Tuya Local not found* or *Restored (restart needed)*. Attributes: last check, changed files, errors. |
| Tuya Local version | Installed version, read from disk (so a HACS update shows up before the restart). |
| Tuya Local last changed | When the bridge last applied its changes to this version. |
| Tuya Local backup created | When the backup of the installed version was made. Attributes: version, folder and files. |
| Tuya Local backup version | Which Tuya Local version the backup comes from (the one *Restore* puts back). Attribute: all backups kept in the folder (the installed version and up to two older ones). |

**If something goes wrong**, e.g. a file can't be written or is damaged, a notification appears (you can dismiss it). Downloading Tuya Local again in HACS and restarting usually fixes it; the bridge tries again on every start and after every Tuya Local update, and the notification disappears once it works.

---

## Data points (DP)

The official data point list of the R9Lite / V8W, as provided by the manufacturer (Rti-Tek, dated 2026-12-08). The last column shows what the bridge and the EZAIoT device definition do with it.

| DP | Name (manufacturer) | Type | Access | Used for |
|---|---|---|---|---|
| 1 | Switch (`switch`) | bool | read/write | Climate on/off |
| 2 | Mode (`mode`) | enum `auto`, `manual` | read/write | Climate mode (auto = schedule, manual = heat) |
| 8 | Window check (`window_check`) | bool | read/write | – (not supported by the tested devices, see below) |
| 10 | Frost protection (`frost`) | bool | read/write | Anti-frost switch |
| 16 | Set temperature (`temp_set`) | value 50–3000, step 5, scale 1 | read/write | Target temperature |
| 19 | Set temperature ceiling (`upper_temp`) | value 50–3000, step 10, scale 1 | read/write | Maximum temperature |
| 23 | Temperature scale (`temp_unit_convert`) | enum `c`, `f` | read/write | Temperature unit |
| 24 | Current temperature (`temp_current`) | value −300–1000, scale 1 | read only | Room temperature |
| 26 | Set temperature flooring (`lower_temp`) | value 50–3000, step 10, scale 1 | read/write | Minimum temperature |
| 30 | Weekly program (`week_program3`) | raw | read/write | **Weekly schedule**: decoded and written by the bridge |
| 31 | Working day setting (`work_days`) | enum `5_2`, `6_1`, `7` | read/write | Schedule mode |
| 36 | Valve state (`valve_state`) | enum `close`, `open` | read only | Climate attribute |
| 40 | Child lock (`child_lock`) | bool | read/write | Child lock |
| 45 | Fault warning (`fault`) | fault `e1`, `e2`, `e3` | read only | Problem sensor |
| 101 | Support features (`support_features`) | value (bit mask) | read only | Climate attribute |
| 102 | Temperature adjust step (`temp_adjust_step`) | value 1–50 | read only | Climate attribute |
| 105 | Mfg model (`mfg_model`) | string | read only | Climate attribute (e.g. `V8W`, `V8W_V2`) |
| 106 | Backlight setting (`light_mode`) | raw | read/write | **Display dimming and brightness**: decoded and written by the bridge |
| 107 | Battery power (`battery_percent`) | value 0–101 % | read only | – (battery models only) |
| 108 | Temp calibration step (`temp_calib_step`) | value 1–50 | read only | Climate attribute |
| 109 | Temp calibration (`temp_calib`) | value −99–99, scale 1 | read/write | Temperature calibration |
| 110 | Valve state (`graph_valve_state`) | bool | read only | Heating / idle |
| 111 | Software version (`soft_version`) | string | read only | Climate attribute |
| 112 | Switch diff (`switch_diff`) | value 0–100, scale 1 | read/write | Hysteresis |
| 113 | Sensor type (`sensor_type`) | enum `IN`, `OUT`, `ALL` | read only in practice | Climate attribute (control sensor: room, floor or both) |
| 114 | Floor sensor type (`floor_sensor_type`) | value 0–100 | read/write | – |
| 115 | Floor temperature (`floor_temp`) | value −300–1000, scale 1 | read/write | Floor temperature sensor |
| 116 | Towel rack timer (`towel_config`) | raw | read/write | – (towel rail models) |
| 120 | Self-adaptive heating (`self_adaptive_heat`) | bool | read/write | – (not supported by the tested devices) |
| 121 | State of the window (`window_state`) | bool | read/write | – (not supported by the tested devices) |

The list covers the whole product family. Tested with V8W (firmware 1.9.3) and V8W_V2 (firmware 1.17.0):

- **DP 8, 120 and 121** are never reported and are ignored when sent, so the tested devices have no built-in window detection or adaptive heating. Use the bridge's [window & door shut-off](#2-window--door-shut-off-optional) and [pre-heating](#pre-heating) instead.
- **DP 113** reports the control sensor, but the device ignores changes over Tuya, although the list says *Send and Report*. Change it on the device itself.
- **DP 107, 114 and 116** are not reported by the tested devices either.

---

## Card options (YAML)

```yaml
type: custom:ezaiot-thermostat-card
entity: climate.living_room_heating          # required
name: Living room                            # optional, defaults to the thermostat name
door_sensors:
  - binary_sensor.terrace_door
window_sensors:
  - binary_sensor.living_room_window
  - entity: binary_sensor.kitchen_window     # object form with a custom name
    name: Kitchen
contact_names:                               # alternative way to set display names
  binary_sensor.terrace_door: Terrace
floor_position: dial                         # dial (default) or chip
card_style: prism_auto                       # classic (default), prism_auto, prism or prism_light
button_labels: true                          # labels under the mode buttons (default: on for the glass design, off for classic)
schedule_collapsed: true                     # always start collapsed
visible_users:                               # optional: who sees the card at all (empty = everyone)
  - 1234567890abcdef1234567890abcdef
visible_mode: except                         # only or except
schedule_visible_users:                      # optional: who may expand the schedule (empty = everyone)
  - 1234567890abcdef1234567890abcdef
schedule_visible_mode: only                  # only or except
show_profiles: true                          # Profile + Boost buttons (default true)
profile_visible_users:                               # optional: users for the profile row
  - 1234567890abcdef1234567890abcdef
profile_visible_mode: only                  # only = only these users see it, except = everyone except them
show_countdown: true                         # optional: window shut-off countdown in the dial
show_week_graph: true                        # optional: week overview (true = always, schedule = collapses with the schedule)
restricted_users:                              # optional: users with a restricted card
  - 1234567890abcdef1234567890abcdef
restricted_mode: range                         # range (default), profile or view
restricted_range: 2                            # ±°C around the schedule temperature (range only)
# Only needed if automatic detection picks the wrong entity:
floor_sensor: sensor.living_room_heating_floor_temperature
schedule_select: select.living_room_heating_schedule
frost_switch: switch.living_room_heating_anti_frost
lock_entity: lock.living_room_heating_child_lock
```

| Option | Default | Description |
|---|---|---|
| `entity` | – | `climate` entity of the thermostat (**required**). |
| `name` | thermostat name | Title of the dial and the schedule section. |
| `door_sensors` / `window_sensors` | `[]` | Contacts shown as round icons below the dial. Entries can be entity IDs or `{entity, name}`. |
| `contact_names` | `{}` | Map of entity ID → display name. |
| `card_style` | `classic` | Design of the card: `classic` (the previous look), `prism_auto` (glass look, light or dark like Home Assistant), `prism` (glass look, dark) or `prism_light` (glass look, light). See [Card design](#card-design-classic-or-glass). |
| `icon_color` | blue | Colour of all icons without a status colour (orange = heating, green = idle etc. stay). In the editor: a Home Assistant colour, in YAML also `"#rrggbb"` or `[r, g, b]`. Also used by the hub popup. |
| `text_color` | white (dark in the light design) | Colour of the texts. Same values as `icon_color`. |
| `button_labels` | glass: on, `classic`: off | Show *Frost*, *Lock*, *Auto*, *Manual* and *Off* under the mode button icons. |
| `floor_position` | `dial` | `dial` shows the floor temperature below the room temperature, `chip` shows it as a chip. |
| `schedule_collapsed` | `false` | `true`: schedule is collapsed every time the dashboard is opened. `false`: the last state is remembered per device. |
| `visible_users` | all users | Who sees the card: user IDs (editor: *User permissions → Who can see it*). The card is hidden for everyone else; in the editor preview admins always see it, with the note *Hidden for you*. |
| `visible_mode` | `only` | `only`: only the listed users. `except`: everyone except the listed users. |
| `schedule_visible_users` | all users | Who sees the schedule: user IDs (editor: tick the users). Users who may not see it get no arrow to expand it, and it stays collapsed for them. |
| `schedule_visible_mode` | `only` | `only`: only the listed users. `except`: everyone except the listed users. |
| `show_profiles` | `true` | Show the Profile and Boost buttons. |
| `show_hub_button` | `false` | Show a **Heating plan hub** button at the top of the expanded schedule that opens the [hub](#heating-plan-hub-all-thermostats-at-once) as a popup (the whole hub, all rooms selected). Hidden for restricted users. |
| `profile_visible_users` | all users | User IDs for the Profile and Boost buttons. In the visual editor you tick the users under *User permissions* (requires an admin account); this part appears only while the profile row is switched on. |
| `profile_visible_mode` | `only` | `only`: only the listed users see the Profile and Boost buttons. `except`: everyone except the listed users sees them. The rest of the card is always visible. The visual editor shows this choice only once users are ticked. |
| `show_countdown` | `false` | Countdown of the window shut-off in the dial instead of the status (*Off in 25 s*, *On in 8 s*, *Heating paused*). |
| `show_week_graph` | `false` | Coloured Mon–Sun timeline of the schedule with a *now* marker. `true`: always shown above the schedule. `schedule`: inside the schedule section, collapses with it. In *Custom* mode a tap on a day opens it. |
| `restricted_users` | none | User IDs with a [restricted card](#restrict-the-card-per-user-optional). Empty = no restriction. |
| `restricted_mode` | `range` | `range`: temperature ±`restricted_range` around the schedule. `profile`: only switch profiles. `view`: view only. |
| `restricted_range` | `2` | Allowed deviation in °C for `range`. |
| `floor_sensor`, `schedule_select`, `frost_switch`, `lock_entity` | auto | Override automatic detection. |

---

## Entities created by the bridge

<img src="https://raw.githubusercontent.com/davidniemanndn-lgtm/ezaiot_bridge/main/docs/images/bridge-device.png" alt="Bridge device with its entities" width="300" align="right">

Each thermostat gets its own bridge device (e.g. *Living room heating Schedule*) with:

- **8 schedule slots:** time (`time`) and target temperature (`number`) each
- **Save schedule** button: sends `DP 30` to the thermostat
- **Display dimming:** start / end (`time`), **auto dimming** (`switch`), **brightness** (`number`, 1–100 %), **Display always off** (`switch`, dimming 0:00–0:00, locks the other display values while on, switching it off sets 20:00–8:00) and a **Save display** button that sends `DP 106`
- **Schedule profile** (`select`): the selected profile; selecting another option switches profiles. Its attributes list the profiles with their periods and the boost state (and, with pre-heating switched on, `preheat`: learned rate, number of measurements and whether it is active)
- **Heating time** (today, yesterday, week, month, year), **Heating energy (estimated)** and **Heating cost** sensors, if switched on in the options
- **Firmware** diagnostic sensor: the thermostat's firmware version (`DP 111`, e.g. `1.9.3` or `1.17.0`) with the hardware revision (`DP 105`, e.g. `V8W` / `V8W_V2`) as attribute `hardware`. Both are also shown in the device info (*Firmware* and *Model*). Firmware updates themselves are only possible via the Tuya / Smart Life app.
- **Connection** diagnostic sensor (`binary_sensor`): on while the thermostat is reachable via Tuya Local, see [Outage notice](#outage-notice)
- **Window/door shut-off** switch, if contacts are configured. Besides the open contacts, its attributes `off_at` and `restore_at` show when the heating will be switched off or back on (ISO time, empty when nothing is pending)

You can use these entities in automations as well, e.g. to change the schedule from a script and then press the save button.

<br clear="right">

---

## Languages

Entity names, the setup and options dialogs, the card and its editor are available in **German** and **English**:

- Entity names follow the Home Assistant system language.
- The card and editor follow the language of your user profile.
- Any language other than German falls back to English.

The card finds the bridge entities through the entity registry, so it works with any entity IDs. Existing installations keep their entity IDs when the language changes.

---

## Troubleshooting

- **The card doesn't show up or still looks old after an update:** reload the page with a cleared cache. In the companion app: *Settings → Companion app → Troubleshooting → Reset frontend cache*.
- **Schedule or display entities are missing after a Tuya Local update:** check *Settings → Repairs* for a restart hint and *Notifications* for an error from the bridge. Make sure *Apply changes automatically* is on (see [Tuya Local device definition](#tuya-local-device-definition)).
- **Schedule shows `--`:** check that the thermostat was added under *Settings → Devices & services → EZAIoT Thermostat (Tuya Local)* and that the Tuya Local `schedule_base64` entity has a value.
- **Floor temperature is shown as a chip although "In the dial" is selected:** the card couldn't find the dial's info area, for example after a Home Assistant frontend change. It falls back to the chip automatically. Please open an issue.
- **A contact doesn't turn the heating off:**
  - The heating is switched off only after the contact has been open for the *delay when opening* (**10 s** for new thermostats, 30 s for older ones). For a quick test, set it to 0.
  - Contacts in the card are display-only. Add them under *Configure* of the integration (see [step 2](#2-window--door-shut-off-optional)).
  - A contact shown in red as *unknown entity* under *Configure* doesn't exist (anymore), e.g. after renaming. Remove it and select the correct one.
  - Check the *Window/door shut-off* switch: it must be on, and its attributes show the configured and currently open contacts.
- **The away profile is not selected:** a running period has priority. Also check that every selected person has a known state (not *unknown*), that the profile name exists, and that the delay has passed.
- **A restricted user can still change everything somewhere else:** the restriction only applies to the card. Use a non-admin account and a dashboard of its own, see [restrict the card per user](#restrict-the-card-per-user-optional).
- **Pre-heating doesn't start earlier:** it only works in *Custom* mode and needs two complete measurements. Check the `preheat` attribute of the *Schedule profile* entity (`samples`, `active`). Changed times reach the thermostat at the next transfer (daytime or evening).
- **No notification arrives:** check the service name under *Configure → Notifications* (e.g. `notify.mobile_app_my_phone`, see *Developer tools → Actions*). The window notification is sent only once per opening and only for contacts selected in the integration options.

---

## Thanks

A big thank you to **[make-all](https://github.com/make-all)** and all contributors of **[Tuya Local](https://github.com/make-all/tuya-local)**. Their integration makes cloud-free control of Tuya devices possible in the first place, and this bridge builds entirely on it. If you find this project useful, please consider starring and supporting [Tuya Local](https://github.com/make-all/tuya-local) as well.

Thanks also to the Home Assistant community for the countless ideas and examples around thermostat dashboards, and to **[Rti-Tek](https://www.rti-tek.com/)** (EZAIoT) for providing the official data point list and product photos.

---

## Copyright & trademarks

- **EZAIoT**, **R9Lite** and **V8W** are brands and products of **[Rti-Tek](https://www.rti-tek.com/)**, Shenzhen, China. © 2026 Rti-Tek. All rights reserved.
- The **product photos** in [`docs/images/devices`](docs/images/devices) and the **data point list** in [Data points (DP)](#data-points-dp) are © Rti-Tek and were provided by the manufacturer. They are not covered by this project's license. Please ask Rti-Tek before using them elsewhere.
- **Tuya** is a trademark of Tuya Inc. **[Tuya Local](https://github.com/make-all/tuya-local)** is a project by make-all and contributors.
- This bridge is an independent community project and not an official Rti-Tek or Tuya product.

---

## License

The code of this project is released under the [MIT License](LICENSE). The product photos and the data point list of Rti-Tek (see above) are not covered by this license.
