# Changelog

## 0.11.0 — 2026-12-31

- **Starts prints.** With the new, optional Bambu Control integration the card lists the prints saved in Home Assistant, with pictures, search and a material filter, and starts one of them. The Start print page shows each filament with the trays that can feed it, why the others cannot, bed levelling, flow calibration and timelapse, and what to know first. It starts only after someone has confirmed that the plate is empty.
- The start page follows the printer: when a tray or the door changes, it checks again, drops a tray that no longer fits and asks for the confirmation again. A start is sent once, shows its progress, can be cancelled until the printer has been told, and goes on when the page is closed.
- Print again on the main view opens the start page of the last print. Saved timelapses play in the card.
- **New main view.** One tile shows the print, or the last one, with its picture and buttons. Below it one grid of equal tiles, three to a row, each with its icon on the left: nozzles, bed and chamber with their targets, each AMS or external spool with its colours and humidity, then power, light and purifier, and last Prints, Control and Filament. Details is a button in the header. The 24 h power chart is in Details, and print history behind the cost, Prints and Details.
- **The pages have the same look.** Every row starts with its icon, or with the colour of the spool. Temperatures, fans, power and cost in Details, the totals in Print history, the facts of a spool, the print speeds, the trays to print from, and the lights, sounds and buttons under Fans, sound and camera are tiles of the same grid.
- Details starts with the current problems and the readings. The print job, the machine and the AMS are lists that open when you tap them. A meter that is not set in the card editor, or a sensor that the printer does not have, leaves no tile.
- **New Control and Filament pages.** Temperatures are drafts with presets and one Set. A tile per nozzle shows its trays, with Load and Unload. With Bambu Control both nozzles can be heated, the nozzle in use can be chosen, the left external spool can be unloaded, and calibrations can be run.
- With Bambu Control a printer error comes with the answers the printer accepts, such as Ignore and continue or Try again. Answers that let the printer go on, or that need someone at the printer, ask first. So does Resume while there is an error.
- While the printer reports a fire, nothing can be resumed, moved or heated from the card. Stop and turning heat off still work.
- A pause without a fault has a quiet notice with a pause icon.
- A running calibration is called so, instead of a print. An idle printer that changes filament says so. A print that did not finish is "Stopped" instead of "Failed": the printer reports a Stop and a failure alike, and a real failure has its own notice.
- Maintenance messages, such as lubrication, are one quiet row instead of a warning.
- In Details every value stands at the end of its row, also where an arrow follows. The two tariffs stand last, in halves, and the plug's total has no decimals from 100 kWh. A list stays open while the printer reports, and is closed again the next time.
- A running fan and a heating part have the same filled icon on every page, and glow in Details. Icons on phones have the size they have on the other cards.
- The large percentage is in the text colour, with a larger unit, as on the other cards; the bar and the glow carry the state's colour. A start lights the tile and the header. A finished print no longer glows; the chip says it.
- Details, Control and Filament are as wide as the card on a desktop, and the way to Print history is the first row of Prints.
- **An arrow key sends nothing.** The nozzle in use, the air path and the live view change only on a tap, Enter or Space.
- Screen readers hear materials as they are written, such as PETG, and "heating off" only when the printer reports a target and it is off. A target that cannot be read is called unavailable.
- Without Bambu Control the card offers no saved prints and works with the Bambu Lab integration as before. With `show_controls: false` saved prints can be looked at, not started.
- While the printer does not report the progress of a print, the card says Unavailable instead of 0%.
- Needs `@bitosome/ha-card-ui` 2.0.0.

## 0.10.1 — 2026-12-31

- Door, extruder filament, firmware and the part, auxiliary and exhaust fan speeds are found again after the printer is re-added or its entity IDs are recreated. Bambu Lab 3.0 gives them new IDs, so Details had no values for them and the open-door notice did not appear during a print. The former IDs still work.

## 0.10.0 — 2026-12-30

- Space Hub look: Printer power, Air purifier and Chamber light are device tiles with an amber disc and glow while on. The words On and Off are gone; Unavailable and Updating stay. The panels and AMS tiles use the family tile face with 8px gaps and no border.
- The result of a switch is announced to screen readers. The percentage, cost panel, Stop and the second chart value are easier to read.
- Uses `@bitosome/ha-card-ui` 1.14.0.

## 0.9.1 — 2026-12-30

- **The card says what is wrong.** A jam, runout or other print error shows the printer's own text on the main view, titled "Print paused", "Print failed" or "Printer error", instead of "The printer reports a print error".
- A paused print without an error shows the reason the printer gives. When it gives none, the card says so instead of guessing.
- With several HMS messages the most serious one shows first. Minor ones, such as lubrication reminders, are neutral instead of orange. A message that repeats the print error's text is not shown twice.
- A cancelled print no longer shows as a print error.
- Missing or faulty printer storage shows on the main view while the printer is connected.
- Details starts with the current problems, now including the print error and its code. HMS messages link to Bambu Lab's help page.

## 0.9.0 — 2026-12-30

- **Printer controls.** With Developer LAN mode on, the card can now pause, resume and stop a print, change its speed and skip objects; set the active nozzle, bed and chamber targets; run fans, air path, lights, camera, prompt sound, snapshot interval and buzzer; move and home the axes; and extrude or retract filament. They are on the new Control page. Pause, Stop and the chamber light are also on the overview.
- **AMS.** Tap a tray to load, unload, read its tag or set the filament and colour of an untagged spool. Start and stop drying with the AMS unit's own temperature limit; the card says why when the AMS refuses. Each unit shows the nozzle it feeds.
- The printer's question during a filament change ("Is filament coming out of the nozzle?") appears on the card with its answers.
- Pause, Stop, skipping, lowering heat during a print, homing and the alarm sound ask first. Every command is sent once, never retried, and counts as done only when the printer reports it.
- Entities are also found through the printer's Home Assistant device, so new area-prefixed entity IDs work. Commands go only to entities of that device.
- Details adds active nozzle, both extruders' filament, storage, top cover, filament change and skipped objects where the printer reports them.
- A spool the printer cannot identify shows as "Unknown filament" instead of "Empty", so its filament can be set. A tray's colour follows the printer's latest report. With two external spools, the card names them left and right.
- New option `show_controls` (default `true`). Set it to `false` to keep the card read-only for the printer.
- An empty external spool is shown when its filament can be set.
- Needs ha-card-ui 1.12.0 and, for controls, a Bambu Lab integration with command entities (built against 3.0.2).

## 0.8.0 — 2026-11-03

- The 24 h power chart on the card and in History is now the shared chart from ha-card-ui 1.7.0, the same one the weather forecast and electricity price cards use. The card's own chart element is gone.
- Power draws as a 4px stepped line with a shadow and an area that fades downwards; current is a 2px neutral line. Recorder samples are held in 5-minute steps, and missing data stays a gap.
- The axes have five gridlines with round values. Watts are on the right and amps on the left, with the unit in each label ("300 W", "0.25 A"). Axis labels, readout and time labels use the shared Home Assistant formatters, like the weather and electricity price charts: every axis label has the step's decimals (0.25 A, never 0.3 A), and the time reads as date and time without the year. Time labels show the date and time and fit the card width. Small negative plug readings are drawn at zero, as before, so they cannot stretch the watt axis below zero.
- Scrub the chart, or focus it and use the arrow keys, Page Up/Down, Home and End: the head shows the selected time with the power and current, and a dot marks each line. Escape returns to the latest reading, and so does each refresh of the chart data. The chart follows the History button in the tab order.
- The chart panel takes the shared primary-tinted chart background. The head adds the readout next to the "Power · 24 h" button, or below it on narrow cards. Loading, error and empty states keep the chart's height (120 px on the card, 160 px in History), so the panel does not jump. The card has no chart CSS of its own; restyle it with the shared `--family-chart-*` variables.
- A sensor that never reported in the window gets no legend entry or axis labels. The legend notes "Gaps mean missing data" only when there are gaps. The loading shimmer stops under reduced motion.
- Needs ha-card-ui 1.7.0.

## 0.7.0 — 2026-11-03

- Bundle shared UI 1.6.0 for the camera overlay and progress bar. The printer camera now uses Camera Card's viewer 1:1: the same top-right row of 44px rounded buttons, 8px from the edges and 8px apart, in the minimised card and in fullscreen.
- The fullscreen button turns blue with an exit icon while fullscreen and collapses the stream on the next press, including desktop browsers where Home Assistant's nested shadow DOM hid the fullscreen state.
- Camera buttons name what they do next ("Show snapshot", "Show live stream", "Enter fullscreen", "Exit fullscreen"). The Live / Snapshot pill is gone, like in Camera Card; the zoom reset and loading/unavailable messages use the shared style.
- The stream frame is black and the live player fills it the way Camera Card does; snapshots fill the tile and fit the screen in fullscreen.
- The print progress bar uses the shared level meter (the same bar as battery charge and fan speed) in the printer's status colour.

## 0.6.0 — 2026-11-03

- Update the shared UI library to v1.4.0. Status colours (hero, glow, AMS, history records) now follow the Home Assistant theme's success, warning and error colours, so they match the shared chips and notices.
- Show a spinner on the printer power and air purifier buttons while a change is pending instead of fading them like Unavailable; the History Refresh button does the same and now uses a refresh icon.
- Give the printer power-off confirmation two equal buttons and focus Cancel first.
- Show the external spool's remaining filament as a percentage, like AMS trays; an unknown reading is hidden and a real 0% is kept.
- Use the shared chips for AMS Active, Drying and section counts, and the shared metric tiles for History totals.
- Show History and power-chart loading, empty and error states in the shared style, with one Try again action. History records show an expand chevron.
- Missing values in Details and History say "Unavailable" (or "Not configured" for cost without sensors) instead of "—". Durations read "1 h 5 min" everywhere.
- Raise 10px AMS and History labels to 11px and keep the progress percentage at least 38px on narrow cards. The chart's current line is now neutral rather than warning orange.

## 0.5.1 — 2026-11-03

- Keep the printer power and air purifier buttons above the hero glow. The glow extends below the hero tile and was painting over them while printing, paused, finished or failed.

## 0.5.0 — 2026-11-02

- Show when a running print will be ready next to the remaining time, e.g. "Ready 14:35" or "Ready tomorrow 02:10"; later days show the weekday or date.
- Prefer the Bambu Lab integration's native end-time sensor; otherwise count the remaining time from Home Assistant's last sensor update. The ready time follows new readings.
- Format the ready time and its day with Home Assistant's time-zone, language and 12/24-hour preferences.
- Hide the ready time while preparing, paused or idle, and when the estimate is unknown, unavailable or stale. The remaining time now reads "… left" instead of "ETA …".

## 0.4.1 — 2026-10-28

- Open AMS from the bottom menu and summary tiles in the shared modal; retain the overview, camera player and dashboard height.
- Restore focus to the actual launcher on X/Escape; remove page-switch scrolling.

## 0.4.0 — 2026-10-28

- Expand the existing camera feed in place using the same shared immersive fullscreen controller as Camera Card; remove the media modal and preserve one player, pinch/pan and safe-area controls.
- Add optional printer-power and external air-purifier controls with explicit On/Off state; printer power-off always requires confirmation.
- Keep switches usable when printer telemetry is missing, bound pending commands and surface service or state-confirmation failures without automatic retries.
- Add visual editor selectors and regression coverage for confirmation, configuration races, fullscreen teardown and unavailable entities.

## 0.3.0 — 2026-10-28

- Reuse Camera Card’s zoom, gesture, stream bootstrap and fullscreen behaviour through the pinned shared UI library v1.1.0.
- Add pinch zoom, bounded pan and zoom reset to expanded live and snapshot views; retain stationary controls and one active player.
- Use a safe-area-aware media dialog when native fullscreen is unavailable or rejected; preserve X/Escape and opener focus.
- Bound stream-element loading, offer retry, and ignore late fullscreen/loading responses after teardown or configuration changes.

## 0.2.3 — 2026-10-28

- Keep completed electricity estimates current when History was opened during the print; choose the newest matching recorded estimate and refresh visible History after completion.
- Ignore pending pre-completion responses so they cannot restore an unfinished history snapshot.
- Correct live tariff-transition and history-seeding timing without repricing earlier consumption.
- Add regression checks for cache freshness, completion refreshes and live accounting; clarify Recorder reconstruction and retention.

## 0.2.2 — 2026-10-28

- Align headers, state chips, metric labels and telemetry with the pinned shared UI library; retain temperature targets and keep previews accessible on narrow cards.
- Fix the preview expand icon, WebRTC sizing, touch hover states and editor accessibility. Details dialogs fit their content.
- Add the shared camera dialog fallback when native fullscreen is unavailable or rejected; include an explicit fullscreen exit and avoid duplicate streams.
- Recover interrupted Recorder requests after reconnect or a temporarily missing printer; ignore obsolete results and retain history disclosure identity.
- Correct stale-power and cumulative-energy cost estimates, mark incomplete coverage, and keep normalized tariff units accurate.
- Honor Home Assistant number, clock and time-zone preferences; chart summaries report observed readings rather than padded axis limits.
- Extend offline regression coverage for accounting, reconnects, stale responses, camera dialogs and accessibility.

## 0.2.0 — 2026-10-27

- Added the shared bottom navigation: **Overview**, **AMS**, **History** and
  **Details**, matching the heat pump card. Overview and AMS are inline pages;
  History and Details open the common modal flow.
- Metric and telemetry tiles now open Home Assistant's native entity more-info
  instead of the full details dialog. The chamber temperature tile, for example,
  opens the chamber sensor.
- The overview now shows a compact AMS summary (active tray, colours, loaded
  count); the dedicated AMS page keeps the full unit/tray view.
- The print cover image is now a button that opens a full print-preview dialog.
- The camera tile reuses the camera-card live-stream bootstrap: standard
  `ha-camera-stream`/`ha-web-rtc-player` elements, a loading state and a
  live/snapshot toggle.
- Removed the duplicate header History/Details icons; the bottom navigation and
  the cost/chart shortcuts are the navigation.
- Updated preview and documentation screenshots.

## 0.1.1 — 2026-10-27

- The camera tile can now switch between the live stream and the camera
  snapshot. Live remains the default; the snapshot is useful when the printer
  RTSP stream or Home Assistant's stream worker is unstable.
- Nothing is sent to the printer; switching only changes what the card renders.

## 0.1.0 — 2026-10-27

- Initial release of the Bambu Lab printer card.
- Live printer status, task, progress, ETA, layers, filament use, cover image
  and a live camera stream (with still-image fallback).
- Automatic AMS discovery: multiple units, tray colours, material, remaining
  filament, active tray, unit temperature/humidity and drying state. External
  spools are shown when loaded.
- Metrics for bed, nozzle, chamber and smart-plug power, plus current, voltage,
  electricity price and print energy.
- Per-print electricity cost estimated from recorded printer power and the
  recorded electricity price, including live session cost and a print-history
  dialog with totals, a 24-hour power/current chart and per-print records.
- Recorder-based history; no backend integration, browser ledger, service call
  or printer command.
- HMS, print error, offline/unavailable and open-door notices.
- Read-only details dialog with print job, temperatures, fans, power, machine,
  AMS and HMS data, and native Home Assistant more-info links.
- Visual editor, responsive layout, light/dark themes, keyboard focus, 44px
  touch targets and reduced-motion support.
- Built with the pinned `@bitosome/ha-card-ui` design tokens and components.
