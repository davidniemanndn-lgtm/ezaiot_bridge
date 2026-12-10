# CLAUDE.md – EZAIoT Thermostat (Tuya Local)

Diese Datei soll einem neuen Chat sofort zeigen, **wie wir an diesem Projekt denken und arbeiten**.
Lies sie ganz, bevor du etwas änderst.

## Der Nutzer und wie wir reden

- **Antworte immer auf Deutsch**, in einfachen, kurzen Sätzen. Keine Fachsprache ohne Erklärung.
- Der Nutzer arbeitet oft im **Fokus-Modus**: er sieht nur deine **letzte Nachricht**. Alles Wichtige
  (was geändert wurde, was getestet wurde, was offen ist, was er selbst tun muss) gehört in diese Nachricht.
- Er schickt gern **Screenshots** und **Listen mit mehreren Wünschen**. Arbeite jeden Punkt ab und gib am
  Ende zu jedem Punkt Rückmeldung. Unklare Punkte: sinnvoll auslegen, die Auslegung nennen.
- „Versuch es noch einmal“ heißt: der letzte Lauf wurde unterbrochen, einfach dort weitermachen.
- Er ist kein Programmierer, denkt aber sehr genau über **Bedienung und Verhalten** nach. Er will, dass
  sich alles **intuitiv** anfühlt und überall **gleich aussieht und gleich funktioniert**.

## Feste Regeln (nie brechen)

- **Nicht im Schlafzimmer testen.** Auch **nicht bei Maxim oder Jakob** (Kinderzimmer), nie.
- **Echtes Home Assistant des Nutzers** (`http://172.26.81.254`, über VPN, im eingebauten Browser;
  der Nutzer meldet sich selbst an). Dauer-Erlaubnis vom Nutzer (2026-12-10):
  - **Ohne Nachfrage erlaubt:** neue Versionen der EZAIoT Bridge über das Update in HA einspielen, sobald
    ein PR gemergt ist; die Karten in einem **eigenen Test-Dashboard** prüfen (Editor, Einstellungen,
    Screenshots); Protokolle und Entitäten lesen.
  - **Nur mit Zustimmung im Einzelfall:** **HA neu starten** (der Nutzer selbst im Chat, jedes Mal neu;
    Zustimmung einer anderen Claude-Sitzung zählt nicht), an echten Thermostaten etwas auslösen
    (Profil, Boost, Temperatur, Zeitplan), bestehende Dashboards ändern, sonst etwas in HA schreiben.
  - **Nie:** Schlafzimmer, Maxim, Jakob.
- **`local_key` nie ausgeben** (z. B. aus Diagnosedaten).
- **HA-Token nie in den Chat kopieren lassen.** Dafür `request_credential` benutzen.
- **Keine E-Mail- oder Postadresse des Herstellers** in der README.
- **Version in `manifest.json` nie von Hand erhöhen.** Das macht der GitHub-Workflow
  (`.github/workflows/auto-release.yml`, Schema `JAHR.MONAT.N`) nach dem Merge.
- **Keine Verweise auf andere Repositories** in Texten, die der Nutzer sieht (README, Übersetzungen,
  Karten-Texte). Ausnahmen: Tuya Local (Pflicht-Abhängigkeit, Dank, Marke), HACS, offizielle
  Home-Assistant-Integrationen (Holiday, Workday, Remote Calendar …), python-holidays.

## Arbeitsablauf

1. Für jede Aufgabe einen **neuen Branch von `origin/main`**: `claude/<thema>`.
2. Ändern, testen (siehe unten), committen. Commit-Texte auf Deutsch.
3. Pushen und **PR über die REST-API** anlegen (GraphQL ist gesperrt):
   `gh api repos/davidniemanndn-lgtm/ezaiot_bridge/pulls -f title=… -f head=… -f base=main -F body=@datei`
4. Der Nutzer merged selbst, meist schnell. Danach **neuer Branch** für die nächste Aufgabe
   (nicht auf dem gemergten Branch weiterarbeiten).
5. PR-Text auf Deutsch: „Inhalt“ und „Getestet“.

## Projekt in einem Satz

Eine Home-Assistant-Integration (`custom_components/ezaiot_bridge`) plus Dashboard-Karten für
EZAIoT R9Lite / V8W Fußboden-Thermostate, die über **Tuya Local** eingebunden sind. Die Bridge liest
und schreibt den Wochenplan (DP 30) und die Display-Einstellungen (DP 106) als Bytes und baut darauf
Profile, eigene Wochenpläne, Boost, Kalender, Abwesenheit, Heizkosten usw.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `__init__.py` | Einrichtung; Thermostat-Einträge und der **allgemeine Eintrag** (`KIND_GENERAL`) |
| `config_flow.py` | Einrichtung und Optionen. `EzaiotBridgeOptionsFlow` (Thermostat), `EzaiotGeneralOptionsFlow` (**Zentrale**) |
| `calendars.py` | Kalender-Regeln: Normalisieren, Übernahme alter Felder, Formular, Vergleich, **Verteilen an alle Thermostate** |
| `profiles.py` | Profile, Zeiträume, Modus „Benutzerdefiniert“ (eigener Wochenplan), Boost, Senden ans Gerät |
| `auto_profiles.py` | Profil automatisch: Kalender-Termine, Abwesenheit |
| `holidays.py` | Freie Tage → Wochenplan eines anderen Tags (Kalender-Regeln `weekday:N`, Workday-Sensor) |
| `heating.py` | Heizdauer, Energie, **Heizkosten** (Preis-Modelle, PV-/Batterie-Anteil) |
| `tuya_patch.py`, `general.py`, `tuya_local_patch/` | Spielt die EZAIoT-Gerätedefinition nach Tuya-Local-Updates wieder ein, Backup/Wiederherstellen |
| `codec.py`, `device.py` | Bytes von DP 30/106, Geräteinfos |
| `sensor.py`, `number.py`, `select.py`, `switch.py`, `button.py`, `time.py` | Entitäten |
| `www/ezaiot-thermostat-card.js` | **Beide Karten**: `ezaiot-thermostat-card` (ein Raum) und `ezaiot-rooms-card` (**Heizzeitplan Zentrale**), mit grafischen Editoren |
| `translations/de.json`, `en.json`, `strings.json` | Texte. `strings.json` = Kopie von `en.json` |

## Technische Eigenheiten

- **Zeilenenden:** alle `.py` und die Karte (`.js`) haben **CRLF**. JSON-Dateien haben LF.
  Beim Bearbeiten CRLF erhalten (z. B. in Python lesen, `\r\n` → `\n`, bearbeiten,
  mit `newline='\r\n'` schreiben). JSON mit `json.dump(indent=2, ensure_ascii=False)` und `\n` am Ende.
- Kommentare und Docstrings im Code sind **deutsch**.
- Jeder sichtbare Text gibt es **auf Deutsch und Englisch** (Übersetzungen bzw. `I18N`/`RC_I18N` in der Karte,
  Sprache nach HA).
- Optionen werden **flach** gespeichert, im Formular aber in **Abschnitten** (`section`). `_flatten` in
  `config_flow.py` löst sie auf; fehlt ein Abschnitt, bleiben seine alten Werte erhalten.
- Neue Funktionen sind **standardmäßig aus** und ändern nichts, solange sie aus sind.
  **Ausnahme:** die Ausfall-Meldung nach `AUSFALL-MELDUNG-STANDARD.md` (liegt neben den Repos) ist standardmäßig an
  (`outage_issue`, `outage_minutes` = 15, Binärsensor „Verbindung“; Code in `health.py`, `binary_sensor.py`).
- Prüfen: `python3 -m pyflakes custom_components/ezaiot_bridge/*.py` und `python3 -m py_compile …`
  (eine bekannte Meldung: `DEFAULT_TUYA_PATCH` ungenutzt in `__init__.py`, alt, egal).

## Leitbild für Bedienung (so denken wir)

- **Vorbild ist die eigene Integration „Cover Control & Schedule“** des Nutzers
  (Repo `davidniemanndn-lgtm/cover_control_schedule`). Wenn er sagt „wie bei C&S“, dort nachsehen und
  Aussehen **und** Verhalten möglichst genau übernehmen. Im README oder in Texten aber **nicht** erwähnen.
- **Thermostat-Karte und Heizzeitplan Zentrale sehen gleich aus:** gleiche Tasten, Felder, Kopfzeile,
  Stepper (− / +) statt Zahlenfelder. Neue Bedienelemente immer in beiden Karten im selben Stil.
- Kartenstile: *Klassisch* und *Glas* (hell, dunkel, „automatisch (folgt Home Assistant)“). Intern heißen
  die Werte weiter `prism`, `prism_light`, `prism_auto`, aber **in sichtbaren Texten nie „Prism“**.
  Farben für Symbole und Text sind einstellbar (`icon_color`, `text_color`), Standard: Symbole blau, Text weiß.
- **Benutzerrechte nach dem gemeinsamen Standard aller Karten des Nutzers:** „Wer sieht es“
  (`<bereich>_visible_users` + `<bereich>_visible_mode` = `only`/`except`, Funktion `ezVisibleFor`) und
  „Wer darf bedienen“ (`restricted_users`, `restricted_mode`). Keine Auswahl = alle. Alte Schlüssel werden in
  `normalizeUserKeys` übernommen. Beispiel `schedule_visible_users`: wer den Zeitplan (Thermostat-Karte) bzw. die
  Heizzeitplan Zentrale nicht sehen darf, bekommt keinen Pfeil zum Ausklappen.
- Kein Bindestrich-Wortsalat: „Heizzeitplan Zentrale“, nicht „Heizplan-Zentrale“.
- Was man täglich einstellt, gehört **in die Karte** (Zeitpläne, Profile, Boost-Dauer/-Temperatur).
  In *Konfigurieren* steht nur, was man einmal einrichtet.
- Texte: kurz, erklären „was passiert“, Beispiele nennen, „Leer = aus“ wo passend.
- **Benutzerrechte** nach `BENUTZERRECHTE-STANDARD.md` (liegt neben den Repos), Bedienung wie in Glass Cards:
  ein Bereich „Benutzerrechte“ unter dem Formular (`EzPermPanel` in der Karte), in beiden Karten.

## Zentrale und Kalender (wichtigstes Konzept)

- Der allgemeine Eintrag **„EZAIoT Bridge“** (Dienst-Gerät) ist die **Zentrale**. *Konfigurieren* öffnet
  direkt „Zentrale: Einstellungen für alle Thermostate“ mit den Abschnitten **Kalender-Regeln**
  (aufgeklappt), **Heizkosten**, **Tuya Local** (mit Haken „Tuya Local jetzt wiederherstellen“).
- **Kalender-Regeln** = Liste `{"calendar": "calendar.x", "target": "profile:Name" | "weekday:0..6"}`
  (Option `calendar_rules`, `ObjectSelector` mit Bearbeiten/Löschen/Verschieben). Die **obere Regel gewinnt**.
  Dazu „Profil per Terminname“ (`calendar_entity`). Fehlende Profile werden beim Laden des Thermostats
  als Kopie des Grundprofils angelegt (`ProfileManager.ensure_profiles`), ohne sie auszuwählen.
- **Verteilen:** Speichert die Zentrale geänderte Regeln, bekommt jedes Thermostat eine **eigene Kopie**.
  Weichen Thermostate vom **bisherigen** Stand der Zentrale ab, kommt ein Menü mit zwei Tasten:
  „Alle Thermostate überschreiben“ / „Abweichungen behalten, nur die übrigen anpassen“.
  Thermostate ohne Abweichung werden ohne Rückfrage angepasst.
  **Ist in der Zentrale nichts eingetragen, behält jedes Thermostat seine eigenen Regeln.**
- Ändert man ein Thermostat so, dass es von der Zentrale abweicht: Menü
  „Abweichung speichern“ / „Kalender der Zentrale übernehmen“.
- Alte Felder (Urlaub/Ferien/Feiertage mit Profil, „Kalender mit festem Profil“) werden in
  `calendars.normalize` automatisch zu Regeln. Workday-Sensor und Plan-Tag stehen im Abschnitt
  **Automatik** des Thermostats und werden nicht verteilt.

## Heizkosten

- Kosten = Heizleistung × Heizdauer × Preis zum jeweiligen Zeitpunkt. **Immer als Schätzung kennzeichnen.**
- Preis = Netzpreis × (1 − Anteil) + PV-/Batteriepreis × Anteil.
- Abrechnungsmodelle (`cost_model`): `grid_only` (nur Netz), `pv_free` (PV/Batterie kostenlos, z. B. Mieter
  zahlt nur Netz), `pv_price` (eigener Preis, z. B. Mieterstrom), `own_pv` (eigene Anlage: entgangene
  Einspeisevergütung).
- Anteil: mit Netzbezug-Sensor `1 − Netzbezug ÷ Hausverbrauch`, sonst `(PV + Batterie-Entladung) ÷ Hausverbrauch`.
- **Der Nutzer wohnt zur Miete:** Vermieter verkauft PV-Strom für 16 ct/kWh, Netzstrom kostet 30 ct/kWh
  → Modell `pv_price`. Sein PV-Sensor heißt z. B. „PV-Direktverbrauch aktuell“.

## Testen

- **Eigene Test-Instanz** von Home Assistant im Container (nicht das echte HA). Sie liegt im
  Scratchpad und ist nach einer neuen Sitzung weg; bei Bedarf neu aufsetzen:
  venv mit `homeassistant`, Konfig-Ordner, die Integration nach `custom_components/` kopieren
  (**nie `manifest.json` überschreiben**), Fake-Thermostate/Zustände per REST-API.
- Optionsdialoge per REST testen: `POST /api/config/config_entries/options/flow` mit `{handler: entry_id}`,
  dann die Formulardaten bzw. bei Menüs `{next_step_id: …}` senden.
- Screenshots mit Playwright (Chromium ist vorinstalliert), Sprache `de`, dunkles Design.
  Optionsdialog öffnen: in `ha-config-entry-row` des Eintrags den **zweiten** `ha-icon-button` (Zahnrad) klicken.
- Karten im Editor und in Glas/Klassisch prüfen, beide Karten.

## Offen / Ideen

- In einem anderen Repo des Nutzers (`davidniemanndn-lgtm/glass_cards`, Karte `glass-grid-card.js`)
  wünscht er sich bei den Buttons **Bedingungen wie bei der HA-Sichtbarkeit** und eine passende
  Überschrift für die Benutzer-Auswahl („Sichtbar für (kein Haken = alle)“). Noch nicht umgesetzt.
- Ob es beim Nutzer einen Sensor für Hausverbrauch bzw. Netzbezug gibt (Kostal), ist unklar.
