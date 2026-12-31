# Bambu Lab Printer Card

A Home Assistant Lovelace card for Bambu Lab printers: live camera, **printer
controls**, AMS, temperatures, power and **electricity cost per print**, in the
[Space Hub](https://github.com/bitosome/space-hub-card) design language.

Built with the pinned `@bitosome/ha-card-ui` design library. One JavaScript
module, no ApexCharts, no runtime sibling imports. It works with the Bambu Lab
integration alone; the optional
[Bambu Control](https://github.com/bitosome/ha-bambu-control) integration adds saved
prints and starting them.

![Bambu Lab printer card with synthetic readings](docs/preview-home.jpg)

<sub>Synthetic preview: synthetic readings and a synthetic camera frame. No
printer was contacted.</sub>

## What you get

- **Printing now / last print** — one tile with the name, picture, progress, time left,
  layers, weight and cost of the print, and its buttons: pause or resume, stop, speed and
  skip objects. When nothing prints, it shows the last print. Tap the picture for a full
  print preview.
- **Prints and Start print** — with Bambu Control: the prints saved in Home Assistant with
  their pictures, and a page that starts one of them. See [Starting a print](#starting-a-print).
- **Printer control** — pause, resume and stop, print speed, skip objects, nozzle,
  bed and chamber targets with presets, axis moves, homing, pushing and pulling
  filament, fans and air path, lights, sounds and snapshot interval. See
  [Printer controls](#printer-controls).
- **Live camera** — the same Home Assistant camera/WebRTC elements used by the
  custom camera card, with native fullscreen and an immersive in-place fallback, a loading state, a still-image
  fallback and a live/snapshot toggle.
- **Print cost** — electricity estimate of the current or last print. Tap it for the full
  print history; Details adds the energy used and the average tariff.
- **Print history** — per-print cost and energy, total and average cost for the
  selected Recorder window, and a 24-hour power/current chart with the same
  data the old ApexCharts card showed. A tap on a record opens its start,
  end, average tariff, unpriced energy and partial-estimate reasons.
- **Temperatures and filament at a glance** — one grid of equal tiles: each nozzle, the bed
  and the chamber with temperature and target, and each AMS or external spool with its
  colours, the tray in use, humidity or drying. A temperature opens the page that sets it,
  or its entity when the card is read-only. A source of filament opens the Filament page.
- **Filament** — a tile per nozzle with the trays that feed it: colour, material,
  remaining percentage, the filament in the nozzle, unit temperature, humidity and
  drying. Load and unload from there; tap a tray to read its tag or set its filament;
  dry filament in an AMS that supports it. External spools appear when loaded, or when
  their filament can be set.
- **Notices** — print errors in the printer's own words, why a print is paused, HMS
  messages with the most serious first, missing or faulty storage, offline/unavailable
  telemetry, an open enclosure door while printing, and the printer's own question
  during a filament change ("Is filament coming out of the nozzle?") with its answers.
  Maintenance messages, such as lubrication, are one quiet row instead.
- **Navigation** — Control and Filament, and Prints with Bambu Control, are the last tiles;
  Details is the button in the header. Each opens a dialog over the overview.
- **Details** — a read-only dialog. Current problems come first; the printer's messages
  (HMS) link to Bambu Lab's help page. Temperatures, fans, power and cost are tiles, with
  the 24-hour chart below them. The print job, the machine and the AMS are lists that open
  on a tap. Readings open Home Assistant's native more-info.
- **External switches** — optional compact printer-power and air-purifier
  controls. Printer power-off always requires confirmation, with a reminder
  when a print is active or paused. Controls show Home Assistant's reported
  switch state and remain available when the printer is offline.
- **Bambu Control (optional)** — the `bambu_control` integration sends the commands that the
  Bambu Lab integration lacks. With it the card lists and starts saved prints, plays saved
  timelapses, offers the printer's own answers to an error, sets both nozzles, switches the
  nozzle in use, unloads the left external spool and runs calibrations. Without it those
  parts are not shown and everything else works the same.
- **Responsive and theme-aware** — one column on phones, the print beside the camera on
  wider cards; light and dark themes; 44px
  touch targets, keyboard focus and reduced-motion support.

Optional external switches use Home Assistant's `switch.turn_on` and
`switch.turn_off` services. Cutting printer power interrupts an active print; the
card always asks before doing so.

## Printer controls

Controls appear when the Bambu Lab integration provides command entities. On
current firmware that needs **Developer LAN mode** on the printer. Without it the
card stays a monitor and says so on the Control page. Lights work either way. Set
`show_controls: false` to keep a dashboard read-only for the printer.

| Where | What |
| --- | --- |
| Overview | Pause, Resume, Stop, speed, skip objects, chamber light, answers to the printer's filament question and, with Bambu Control, to its errors; Print again |
| Prints → Start print | With Bambu Control: start a saved print with the trays you choose |
| Control | Nozzle, bed and chamber targets with PLA, PETG and ASA presets, moves, home, push filament and pull it back and, with Bambu Control, the nozzle in use |
| Control → Fans, sound and camera | Fans, air path, lights, camera, prompt sound, snapshot interval, buzzer, refresh |
| Control → Calibrate | With Bambu Control: bed levelling, vibration, motor noise, nozzle offset, high-temperature bed |
| Filament | Load, unload, start and stop drying, with temperature, time and spool rotation |
| Filament → tray | Load, unload, read tag, set filament and colour (untagged spools) |

How a command behaves:

- **It asks first** when a mistake costs a print or moves hardware unexpectedly:
  pause, stop, skip objects, lowering a target during a print, **All off**, a chamber
  of 40 °C or more, loading, unloading, homing and the fire alarm sound. With Bambu Control,
  so do answers to a printer error that let the printer go on or need someone there, and
  Resume while there is an error. A calibration starts only after you confirm that the build
  plate is empty. Cancel has first focus. A confirmation left open stops applying when the
  print changes.
- **It is sent once.** The card never retries. Temperatures and presets only fill in
  what **Set** then sends, and a fan slider sends one value when released. The nozzle in
  use, the air path and the live view change on a tap, Enter or Space; the arrow keys only
  move between the options.
- **It is done when the printer says so.** The button stays busy until the entity
  reports the new state. If that does not happen in time, the card says that the
  printer has not confirmed it. Moves, extrusion and sounds have no reported state,
  so the card only says they were sent.
- **It is disabled when it does not apply.** Moves and extrusion need an idle
  printer, extrusion also needs a nozzle of at least 170 °C, and bed steps stop at
  10 mm. Drying is limited to the AMS unit's maximum and starts at its lowest
  temperature when a loaded spool gives no drying advice. The card shows the reason
  when the AMS refuses. At least one object always remains when skipping. Stop is
  never held back by another unanswered command. While the printer reports a fire, nothing
  can be resumed, moved or heated; Stop and turning heat off still work.

The card does not slice, upload files, or offer raw G-code, cache deletion or forced
cold extrusion. Use Bambu Studio, Bambu Handy or the integration's actions.

## Starting a print

This needs the **Bambu Control** integration (`bambu_control`), and `show_controls` must
not be `false`.

**Prints** lists what Home Assistant has kept of earlier prints, newest first, with picture,
time, weight and material. Search by name, plate or material, or narrow the list to one
material or to timelapses. Reading the list sends nothing to the printer. A file that cannot
be printed on this printer, for example because it was sliced for another nozzle, stays in the
list and says why. **Print again** on the main view opens the page of the last print; when its
file is not saved, or has several plates and nobody knows which one it was, it opens the list.

**Start print** shows, before anything is sent:

- the time, the filament needed and the build plate it was sliced for;
- each filament with the trays that can reach its nozzle. A fitting tray is already chosen.
  A tray that cannot be used says why: another material, empty, not set, or drying;
- bed levelling and flow calibration (Auto, On, Off) and whether to record a timelapse;
- what to know first, such as an open door, little filament or another colour;
- why it cannot start, when it cannot.

**Start print** is available only after you confirm that you have checked the plate: the
printer does not look. The page follows the printer. When a tray, the door or anything else
changes, it asks Bambu Control again, drops a tray that no longer fits, and asks you to
confirm again.

The start is sent once. The page then shows the file being sent, with **Cancel** until the
printer has been told, and closes when the print begins. You can close it earlier: the start
goes on in Home Assistant, and the main view shows it. A start that fails or that the printer
does not confirm is never sent again by itself; the card says what is known.

## Install

### Marketplace (HACS before Home Assistant 2026.11)

1. Open Settings > Marketplace and choose **Custom repositories** in its menu.
2. Add `https://github.com/bitosome/3d-printer-card` as a **Dashboard**. If GitHub is not
   connected yet, you are asked to connect it.
3. Download **Bambu Lab Printer Card** and reload the page.
4. The dashboard resources now list a **JavaScript module** whose address contains
   `3d-printer-card/bambu-printer-card.js`.
5. Add the **Bambu Lab Printer Card** from the card picker, then select your
   printer status entity in the visual editor.
6. To start saved prints, also install
   [Bambu Control](https://github.com/bitosome/ha-bambu-control). It needs Home Assistant
   2026.12 or newer.

### Manual

1. Download `bambu-printer-card.js` from a release, or use
   `dist/bambu-printer-card.js` from the repository.
2. Put it in `/config/www/community/3d-printer-card/bambu-printer-card.js`.
3. Add `/local/community/3d-printer-card/bambu-printer-card.js?v=1` as a dashboard
   resource of type **JavaScript module**. Raise the number after every update.
4. Reload the page and add the card.

## Prerequisites

- Home Assistant with the
  [Bambu Lab integration](https://github.com/greghesp/ha-bambulab) (the
  `bambu_lab` integration).
- The printer's **Print status** entity. The card finds the rest through its prefix
  and its Home Assistant device.
- For printer controls: Developer LAN mode on the printer, and an integration
  version with command entities and actions. Built against ha-bambulab 3.0.2.
- Optional but recommended for cost:
  - a smart-plug or meter **power** sensor in W (`sensor.*_power`), or a
    cumulative **energy** sensor in kWh as a fallback;
  - an electricity **price** sensor in currency/kWh. The
    [Real Electricity Price](https://github.com/bitosome/real-electricity-price)
    integration is a natural fit, but any price sensor with a unit such as
    `€/kWh` works.

History is read from **Home Assistant Recorder**. The default Recorder
retention is 10 days; the card can request up to 30 days, but it can only show
what Recorder still has. Past prints are reconstructed when their status,
power (or energy), and price history are available. The card does not create
a separate permanent ledger.

## Configuration

Minimal:

```yaml
type: custom:bambu-printer-card
printer_entity: sensor.<printer>_print_status
```

Full example:

```yaml
type: custom:bambu-printer-card
printer_entity: sensor.<printer>_print_status
name: H2D
power_entity: sensor.<printer>_power
energy_entity: sensor.<printer>_energy
current_entity: sensor.<printer>_current
voltage_entity: sensor.<printer>_voltage
price_entity: sensor.real_electricity_price_current_price
camera_entity: camera.<printer>_camera
printer_power_entity: switch.<printer>_smart_plug
air_purifier_entity: switch.<purifier>_smart_plug
history_days: 7
currency: EUR
show_camera: true
show_ams: true
show_controls: true
```

| Option | Required | Description |
| --- | --- | --- |
| `printer_entity` | yes | The Bambu Lab **Print status** sensor, usually `sensor.<prefix>_print_status`. |
| `entity_prefix` | no | The part before `_print_status`, if the status entity does not follow that pattern. |
| `name` | no | Display name. Falls back to `sensor.<prefix>_printer_name`, then "3D printer". |
| `power_entity` | cost | Smart-plug/meter power in W. Preferred cost basis. |
| `energy_entity` | fallback | Cumulative energy in kWh. Used when no power sensor is selected. |
| `current_entity` | no | Current in A, shown in Details and the power chart. |
| `voltage_entity` | no | Voltage in V, shown in Details. |
| `price_entity` | cost | Electricity price in currency/kWh. Its recorded history prices each interval. |
| `camera_entity` | no | Camera entity. Defaults to `camera.<prefix>_camera`. |
| `printer_power_entity` | no | External printer smart-plug switch. Power-off requires confirmation. |
| `air_purifier_entity` | no | External air-purifier smart-plug switch. Must differ from the printer switch. |
| `history_days` | no | Recorder window for print history, 1–30; default 7. |
| `currency` | no | ISO 4217 code for cost display. Derived from the price unit when possible. |
| `show_camera` | no | Default `true`. Set `false` to save camera bandwidth. |
| `show_ams` | no | Default `true`. Set `false` to hide the AMS section. |
| `show_controls` | no | Default `true`. Set `false` to remove every printer command, starting prints included. External switches stay. |

### Entity discovery

The card reads the following from `sensor.<prefix>_*`, `binary_sensor.<prefix>_*`,
`camera.<prefix>_camera` and `image.<prefix>_cover_image` when they exist:

- print status, task name, progress, stage, remaining time, start/end time,
  current/total layer, print weight/length, bed type, speed profile, print type,
  G-code file, printable objects;
- bed, bed target, chamber, chamber target, nozzle, nozzle target, left/right
  nozzle temperatures, nozzle size, tool module;
- cooling, auxiliary, chamber and heatbreak fan speeds;
- HMS errors, print error, online, enclosure door, extruder filament sensor,
  firmware update, developer LAN mode;
- Wi-Fi signal, IP address, MQTT mode, SD-card status, total usage, chamber and
  heatbed lights;
- AMS units: `sensor.<prefix>_ams_<n>_tray_<n>`, unit temperature/humidity,
  remaining drying time, `binary_sensor.<prefix>_ams_<n>_active` and `_drying`;
- external spools: `sensor.<prefix>_externalspool*_external_spool`;
- the active tray: `sensor.<prefix>_active_tray`.

Newer Home Assistant versions put the area in front of new entity IDs, for example
`button.garage_<prefix>_pause`. The card finds those, and renamed command entities,
through the printer's device in the entity registry. A command entity is used only
when it belongs to the same device as the status sensor, so a second printer never
receives this card's commands.

Entity names come from the Bambu Lab integration. If your integration version
uses a different prefix, set `entity_prefix` explicitly. Missing entities are
omitted instead of replaced with fake readings.

## Expanded camera

The printer and Camera Card reuse the same `@bitosome/ha-card-ui` media helpers.
Expand uses confirmed native fullscreen where available, with a safe-area-aware
edge-to-edge in-place view on iOS or when fullscreen is rejected. There is no
modal header or second player: the existing feed expands just like Camera Card.
Use the fullscreen-exit control or Escape to return. Pinch to zoom up to 5×, pan
while zoomed, and tap the magnification button to reset. Controls stay stationary;
closing returns to the same card button and resets the view. The full image fits
inside the expanded area until you zoom. Live/snapshot selection remains available.

Only one live player is mounted. Stream-element loading is bounded and offers a
retry after failure; opening a camera never sends a printer or PTZ command.

## Electricity cost

Print cost is an **estimate**, not a billing-meter guarantee.

1. A print session starts when the Bambu **Print status** moves to `prepare` or
   `running`, survives `pause` and short integration reconnects, and ends at
   `finish`, `failed` or `idle`. A long offline/unavailable period ends the
   record as partial.
2. Power is integrated over the recorded smart-plug samples (sample-and-hold,
   W → kWh). Each interval uses the electricity price recorded at that time, so
   a price change mid-print is handled without repricing earlier energy.
3. Missing power is **not** filled with stale data. A powered interval longer
   than an hour, an unavailable reading, a cumulative-counter reset or a long
   telemetry gap marks the record partial.
4. Missing prices produce **unpriced energy** rather than a zero-cost print.
   Negative tariffs are valid and can produce a negative estimate.
5. The live estimate is seeded from Recorder when the card loads, then updated
   from Home Assistant state changes. It re-seeds after five minutes, when the
   tab becomes visible, and whenever the card has to recover from a background
   gap. When a print ends, the completed record is recomputed from Recorder
   and an open History dialog refreshes automatically. Older snapshots cannot
   override a newer completed estimate. If sensors change while Recorder is
   loading, the unrecorded tail remains provisional until the next reconciliation.
6. Cumulative plug energy is the fallback when power history is absent. Each
   observed meter delta is allocated uniformly between its two readings to
   estimate the part inside the print and split tariff changes. It never
   extrapolates past the last reading. Missing boundary readings, counter
   resets, unavailable data or intervals over six hours make the estimate
   partial; sparse meter updates cannot reveal the exact timing of consumption.

The tariff sensor is used as recorded. If that sensor already includes fees and
VAT, the card adds nothing; if it does not, neither does the card. Electricity
cost does not include filament, depreciation or failed-print material.

The history list is built from the same Recorder data. A session that started
before the Recorder window is marked partial. The chart always shows the last
24 hours; the summary and session list use the configured `history_days` window.
Recorder samples are held in 5-minute steps, and missing data stays a gap. Scrub
the chart, or focus it and use the arrow keys, Page Up/Down, Home and End, to read
the power and current at any time in the head; Escape returns to the latest reading.
To restyle the chart, set the shared `--family-chart-*` variables (`-background`, `-grid`, `-text`, `-now`, `-shadow`, `-series-1`, `-series-2`, `-radius`) on the card, e.g. with card-mod; the card adds no chart CSS of its own.

## Design and interaction

The card composes the shared `@bitosome/ha-card-ui` tokens, family surfaces,
tile grid, notices, state chips, loading/empty/error states, pending
indicators, glow helpers, native dialog flow and the shared time-series chart
(the same chart as the weather and electricity price cards). It follows the same
rules as the other bitosome cards:

- small tiles all have one shape, with the icon in a disc on the left, and share one grid,
  three to a row; a disc is filled only while its thing is on, hot or at work, and looks
  the same on every page;
- a list row on a page starts with its icon, or with the colour of the spool;
- main readings stay on the card, and the pages open over it in the shared dialog flow;
- a telemetry update never resets focus, scroll or an open list or history record;
- the activation glow lies under the tiles, never over a neighbour;
- controls are buttons with visible focus and at least a 44px tap target;
- an AMS or external spool opens the Filament page, and the model preview opens a
  full image dialog;
- the card is contained by `overflow: clip`, so its glow cannot paint over
  neighbouring dashboard cards.

**Prints** (with Bambu Control), **Control**, **Filament** and **Details** close with X or
Escape, and the focus returns to the button that opened them. Opening them never replaces
the overview or remounts its live camera.

![Control page](docs/preview-control.jpg)

![Filament page](docs/preview-ams.jpg)

![Print history dialog](docs/preview-history.jpg)

The details dialog keeps the main card quiet: fans, meters, machine data, AMS summaries
and the printer's messages are there.

![Printer details dialog](docs/preview-details.jpg)

Saved prints, and the page that starts one:

![Saved prints](docs/preview-prints.jpg)

![Start print page](docs/preview-start.jpg)

## Privacy and safety

- The card reads `GET history/period/...` and calls Home Assistant actions
  (`button`, `number`, `select`, `fan`, `light`, `switch`, `bambu_lab` and
  `bambu_control`) only when
  you press a control. It does not create helpers, use a browser ledger or contact
  any cloud service. Help links open `wiki.bambulab.com` only when you tap them.
- The camera and image URLs are Home Assistant's authenticated proxy URLs.
- Commands go through the Bambu Lab integration in Home Assistant, never from the
  browser to the printer. Anyone who can open the dashboard can use the controls;
  set `show_controls: false` on shared or wall-mounted dashboards. Saved prints can
  then still be looked at, not started.
- Pictures and timelapses of saved prints come from Home Assistant through links that
  expire. The card stores none of them and asks for new ones in time.
- Developer LAN mode lets every device on the network that knows the access code
  control the printer. Keep the printer on a network you trust.
- The repository's preview uses fictional readings, a fictional serial number,
  a documentation IP address and a synthetic camera frame.

## Limitations

- The integration sets the target of the **active** nozzle only. Without Bambu Control
  the card does the same on dual-nozzle printers.
- On dual-nozzle printers the integration unloads any external spool as the right one.
  Without Bambu Control the card therefore does not offer Unload for the left external
  spool; use the printer's screen.
- With Bambu Control, trays behind a filament track switch cannot be loaded from the
  card: the printer does not say which nozzle they would feed.
- The card starts only what Home Assistant has saved, and only on the printer it was
  sliced for. Whether the build plate is empty is for you to check.
- Starting a print was built and tested with a simulated printer only.
- Lights, most fans and print speed are updated by the integration as soon as Home
  Assistant accepts the command, so for those "done" means accepted, not measured.
- Controls were built against ha-bambulab 3.0.2 and tested with a simulated
  printer. Which controls exist depends on the printer model and firmware.
- Built against the entity naming and attributes of the Bambu Lab integration.
  Different integration versions or AMS variants may omit some entities; the
  card hides what it cannot find.
- The live camera depends on the integration's stream support and Home
  Assistant's stream/WebRTC stack. A still image is shown when a stream is not
  available.
- Cost accuracy follows Recorder sampling and the smart plug's measurement. The
  card skips long gaps instead of guessing.
- The cost boundary is the Bambu print status: cooldown or standby after
  `finish` is not part of that print's record.
- `history_days` is limited by Recorder retention; the card cannot recover data
  that Recorder has purged.

## Development

```sh
npm ci
npm run check          # typecheck, build, model tests, smoke tests
python3 -m http.server 8788
# open http://127.0.0.1:8788/preview/
```

The preview uses synthetic Home Assistant state, synthetic history and a simulated
printer that reacts to commands; it does not contact a printer. Add
`?scenario=` with `ready`, `idle`, `paused`, `error`, `failed`, `offline`, `starting`,
`start-failed`, `wrong-trays`, `question`, `jam`, `warnings`, `lan-off`, `no-helper`, `one-nozzle`,
`external-spools`, `track-switch` or `many-prints` for other states, and
`&click=Prints|Phone stand` to open pages by the names of their buttons.
`npm run build` emits the single
`dist/bambu-printer-card.js` bundle committed for HACS releases.

The shared library is pinned to
`@bitosome/ha-card-ui@1.14.0` and bundled into the card. The card has no runtime
dependency on a sibling repository.

## License

MIT © Artjom Kuznetsov. See [LICENSE](LICENSE).
