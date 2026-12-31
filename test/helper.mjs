// The built card with a pretend printer and a pretend Bambu Control: the overview's states, answers and starts.
import assert from "node:assert/strict";
import { Window } from "happy-dom";
const win = new Window({ url: "http://localhost/" });
for (const key of ["window", "document", "Document", "DocumentFragment", "customElements", "HTMLElement", "HTMLDialogElement", "HTMLTemplateElement", "SVGElement", "Element", "Node", "ShadowRoot", "Event", "CustomEvent", "MouseEvent", "KeyboardEvent", "CSSStyleSheet", "getComputedStyle", "location"]) {
  try { if (win[key] !== undefined) globalThis[key] = win[key]; } catch { /* read-only in Node */ }
}
globalThis.requestAnimationFrame = (callback) => setTimeout(() => callback(Date.now()), 0);

const { hass, cardConfig, controlId, helper, helperEntity, previewPrefix, applyScenario } = await import("../preview/states.js");
const { simulate, PRINTER_DEVICE } = await import("../preview/printer-sim.js");
await import("../dist/bambu-printer-card.js");

const original = hass.states;
const HOUR = 3_600_000;
const calls = [];
const reads = [];
let mode = "report";
let card;
const push = () => { card.hass = { ...hass, callService, callWS }; };
async function callService(domain, service, data, target, notifyOnError) {
  calls.push([domain, service, data]);
  assert.equal(target, undefined);
  assert.equal(notifyOnError, false, "failures are shown on the card, not twice");
  await Promise.resolve();
  if (mode === "silent") return undefined;
  const result = domain === "bambu_control" ? { response: helper.call(service, data) }
    : simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, domain, service, data);
  push();
  return result;
}
async function callWS(message) {
  reads.push(message.type);
  return helper.read(message);
}
const settle = async (rounds = 6) => { for (let i = 0; i < rounds; i++) { await card.updateComplete; await new Promise((resolve) => setTimeout(resolve, 2)); } };
const mount = async (scenario, config = {}, prepare = () => {}) => {
  card?.remove();
  hass.states = original;
  applyScenario(scenario);
  prepare();
  calls.length = 0;
  reads.length = 0;
  mode = "report";
  card = document.createElement("bambu-printer-card");
  card.setConfig({ ...cardConfig, show_camera: false, ...config });
  document.body.append(card);
  push();
  await settle(20);
};
const $ = (selector) => card.shadowRoot.querySelector(selector);
const $$ = (selector) => [...card.shadowRoot.querySelectorAll(selector)];
const words = (node) => node?.textContent?.replace(/\s+/g, " ").trim() ?? "";
const named = (label, scope = "") => $$(`${scope} button`).find((button) => (button.getAttribute("aria-label") || words(button)) === label);
const click = async (label, scope) => {
  const button = named(label, scope);
  assert.ok(button, `button "${label}" exists in ${words($(scope || "ha-card")).slice(0, 300)}`);
  assert.equal(button.disabled || button.getAttribute("aria-disabled") === "true", false, `button "${label}" is enabled`);
  button.click();
  await settle();
};
const close = async () => { $('dialog [title="Close"]').click(); await settle(); };
const title = () => $("dialog")?.getAttribute("aria-label");
const chip = () => words($(".family-chip"));
const nav = () => $$("[data-nav]").map((button) => button.getAttribute("aria-label") || words(button)).join();
/** A reading or a source of filament on the main view, as a screen reader says it. */
const spoken = (tile) => $(`${tile} button`).getAttribute("aria-label");
const set = (id, state, attributes) => helper.set(id, state, attributes);
/** Opens a long list of Details, or a print of the history. */
const unfold = async (label) => {
  $$("dialog .family-disclosure-toggle").find((toggle) => words(toggle).startsWith(label)).click();
  await settle();
};
const pass = (name) => console.log(`PASS: ${name}`);

// The last print ------------------------------------------------------------------
await mount("ready");
assert.equal(chip(), "Ready");
assert.equal(words($(".family-subtitle")), "Local connection");
assert.match(words($(".hero")), /^Last print finished (yesterday|at \d+:\d\d [AP]M) ?Phone stand ?2 h ?42 g ?blue PETG ?≈ €\s?0\.\d\d/);
assert.ok(!$(".hero.on"), "nothing runs, so nothing glows");
assert.equal(nav(), "Details,Prints,Control,Filament");
assert.match(words($(".maintenance")), /^2 maintenance reminders ?Threaded rods/);
assert.ok(!$(".notices"), "a reminder is not a problem");
assert.match(words($('[data-source="AMS 1"]')), /Drying$/);
assert.match(spoken('[data-source="AMS 1"]'), /^AMS 1: Left nozzle, .*drying, 3 h 32 min left, 32% humidity/);
await click("Print again");
assert.equal(title(), "Start print");
assert.match(words($("dialog")), /Phone stand/);
await close();
await click("Prints", "nav");
assert.equal(title(), "Prints");
assert.match(words($("dialog")), /Print history.*Cable clip x12/);
$$("dialog .print-tile").find((row) => words(row).startsWith("Bracket")).click();
await settle();
assert.equal(title(), "Start print");
assert.match(words($("dialog")), /Bracket/);
assert.deepEqual(calls, [], "looking at a print starts nothing");
pass("the idle card shows the last print, and Print again only opens the start page");

{
  // A print has just ended. The recorder is asked a little later; until then only the printer knows it.
  const end = Date.now();
  const ended = (status) => () => {
    set(`sensor.${previewPrefix}_print_status`, status);
    set(`sensor.${previewPrefix}_task_name`, "Bracket");
    set(`sensor.${previewPrefix}_start_time`, new Date(end - HOUR).toISOString());
    set(`sensor.${previewPrefix}_end_time`, new Date(end - 30_000).toISOString());
  };
  for (const status of ["finish", "idle"]) {
    await mount("ready");
    assert.match(words($(".hero")), /Phone stand/);
    ended(status)();
    push();
    await settle();
    assert.match(words($(".hero")), /^Last print (finished|ended) at \d.*Bracket/, "never yesterday's print as the last one");
    assert.ok(!$(".hero .cost-button"), "the other print's cost is not this one's");
  }
  // Both met in one clock minute. The Bambu Lab integration rounds the start down to the minute.
  await mount("ready");
  const minute = Math.floor(end / 60_000) * 60_000 - 10 * 60_000;
  const { overview } = card.records;
  const at = (start, finish) => [{ ...overview.sessions.at(-1), start, end: finish, open: false, partialEnd: false }];
  card.records.overview = { ...overview, sessions: at(minute - HOUR, minute + 5_000) };
  const printer = (task, start) => {
    ended("finish")();
    set(`sensor.${previewPrefix}_task_name`, task);
    set(`sensor.${previewPrefix}_start_time`, new Date(start).toISOString());
    push();
  };
  printer("Bracket", minute);
  await settle();
  assert.match(words($(".hero")), /Bracket/, "not the print that ended seconds before it began");
  // A print of one minute is still the one the recorder has.
  card.records.overview = { ...overview, sessions: at(minute + 1_000, minute + 61_500) };
  printer("Phone stand", minute);
  await settle();
  assert.match(words($(".hero")), /Phone stand ?1 min/);
  pass("a print that has just ended is the last print at once");
}

{
  // Three days ago the recorder's day is over; the printer still names the print.
  const end = Date.now() - 72 * HOUR;
  await mount("ready", {}, () => {
    set(`sensor.${previewPrefix}_print_status`, "finish");
    set(`sensor.${previewPrefix}_end_time`, new Date(end).toISOString());
    set(`sensor.${previewPrefix}_start_time`, new Date(end - HOUR).toISOString());
  });
  card.records.overview = null;
  await settle();
  assert.equal(chip(), "Ready", "an old result is no news");
  assert.match(words($(".hero")), /^Last print finished on \w+day ?Phone stand ?1 h/);
  assert.ok(!$(".hero.on"));
  pass("a printer that still says finished days later is simply ready, and its last print is not forgotten");
}

await mount("failed");
// The printer reports the same after a Stop, so nothing says that something broke.
assert.equal(chip(), "Stopped");
assert.equal($(".family-chip").dataset.tone, "warning");
assert.match(words($(".hero")), /^Last print stopped (at|yesterday)/);
assert.ok($(".hero.on"));
assert.match($(".hero").getAttribute("style"), /--hero-accent:\s*var\(--family-warning\)/);
assert.ok(named("Print again"));
await click("Details", "header");
await unfold("Print job");
assert.match(words($("dialog")), /State ?Stopped/);
await close();
$(".cost-button").click();
await settle(12);
card.records.history = { ...card.records.history, sessions: [{ ...card.records.history.sessions[0], status: "failed", open: false }] };
await settle();
assert.match(words($("dialog .print-record")), /Stopped/, "the history calls it the same");
assert.equal($("dialog .print-record .family-row-disc").dataset.tone, "warning");
await close();
await mount("failed", {}, () => helper.report("0300_8001", "Something broke.", []));
assert.match(words($(".notices")), /^Print failed ?Something broke\./, "a real failure has the printer's own words");
assert.equal($(".notices .family-notice").dataset.tone, "error");
pass("a print that did not finish stays visible, and is not called a failure without a reason");

await mount("offline");
assert.equal(chip(), "Offline");
assert.match(words($(".family-subtitle")), /^Updated 3 h ago$/);
assert.match(words($(".notices")), /printer is offline/);
assert.ok(!named("Print again").classList.contains("primary"), "it only leads to the reason");
pass("an offline printer says so and how old its readings are");

// A print whose file is not saved, and a list that cannot be read.
await mount("ready", {}, () => set(`sensor.${previewPrefix}_task_name`, "Something else"));
card.records.overview = null;
await settle();
await click("Print again");
assert.equal(title(), "Prints");
assert.match(words($("dialog")), /“Something else” is not among the saved prints/);
await close();
{
  const read = helper.read;
  helper.read = async () => { throw { code: "home_assistant_error", message: "The prints folder cannot be read" }; };
  await mount("ready");
  assert.match(words($(".hero")), /Phone stand/);
  await click("Prints", "nav");
  assert.match(words($("dialog")), /The prints folder cannot be read\./);
  helper.read = read;
  await click("Try again", "dialog");
  assert.match(words($("dialog")), /Cable clip x12/);
}
pass("a print without a saved file leads to the list, and a failed list can be retried");

await mount("ready");
{
  const before = reads.length;
  $(".hero-art img").dispatchEvent(new Event("error"));
  await settle(12);
  assert.equal(reads.length, before + 1, "a dead link asks for new ones once");
  $(".hero-art img")?.dispatchEvent(new Event("error"));
  await settle(12);
  assert.equal(reads.length, before + 1);
}
pass("a picture that does not load renews the list once, not forever");

{
  // Its links live for a day at most and die with a restart of Home Assistant.
  const realNow = Date.now;
  const later = async (hours) => { Date.now = () => realNow() + hours * HOUR; push(); await settle(12); };
  const saved = () => $(".hero-art img")?.getAttribute("src").startsWith("data:") ?? false;
  const read = helper.read;
  await mount("ready");
  assert.ok(saved());
  const first = reads.length;
  await later(9);
  assert.equal(reads.length, first, "nothing to renew yet");
  helper.read = async () => { throw { code: "home_assistant_error", message: "Busy" }; };
  await later(10.5);
  assert.equal(reads.length, first + 1);
  await later(10.6);
  assert.equal(reads.length, first + 1, "a failed read is not repeated at once");
  assert.ok(saved(), "the old links still work");
  helper.read = read;
  await later(11.6);
  assert.equal(reads.length, first + 2);
  helper.read = async () => { throw { code: "home_assistant_error", message: "Busy" }; };
  await later(24);
  assert.ok(!saved(), "a dead link is not even tried: Home Assistant would report it as a failed login");
  assert.match($(".hero-art img").getAttribute("src"), /cover\.svg/, "the printer's own picture is still there");
  assert.match(words($(".hero")), /Phone stand/, "the name is still known");
  helper.read = read;
  Date.now = realNow;

  await mount("ready");
  let before = reads.length;
  card.hass = { ...hass, callService, callWS, connected: false };
  await settle();
  assert.equal(reads.length, before, "nothing is asked while the connection is gone");
  push();
  await settle(12);
  assert.equal(reads.length, before + 1, "back again, it may be another Home Assistant");
  before = reads.length;
  const control = hass.states[helperEntity("control")];
  set(helperEntity("control"), "unavailable");
  hass.states = { ...hass.states, [helperEntity("control")]: { ...control, state: "unavailable", attributes: {} } };
  helper.read = () => new Promise(() => {});
  push();
  await settle();
  assert.ok(!saved(), "without Bambu Control its links are dead");
  hass.states = { ...hass.states, [helperEntity("control")]: control };
  push();
  await settle();
  assert.equal(reads.length, before + 1);
  assert.ok(!saved(), "until the new list is there");
  helper.read = read;
}
pass("the list is renewed before its links die, and dead links are left alone");

{
  // The same print again: the printer shows the same name as before.
  const job = (status) => simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", status);
  await mount("ready");
  const before = reads.length;
  job("running");
  push();
  await settle();
  assert.equal(reads.length, before, "the list is not read during a print");
  job("finish");
  push();
  await settle(12);
  assert.equal(reads.length, before + 1);
  push();
  await settle(12);
  assert.equal(reads.length, before + 1, "once after it");
}
pass("the list is read once after each print, also after the same one again");

{
  // The page is opened during a print that Bambu Control started. Only the list tells its plate.
  const file = "cache/318220-Phone stand.gcode.3mf";
  const read = helper.read;
  let answer = async (message) => {
    const list = await read(message);
    const stand = list.prints.find(({ path }) => path === file);
    return { ...list, prints: [...list.prints, { ...stand, plate: 2 }] };
  };
  helper.read = (message) => answer(message);
  const open = (after = 15) => mount("printing", {}, () => {
    const began = Math.floor(Date.now() / 60_000 - 20) * 60_000;
    set(`sensor.${previewPrefix}_task_name`, "318220-Phone stand");
    set(`sensor.${previewPrefix}_start_time`, new Date(began).toISOString());
    helper.start("started", { start_id: "s1", path: file, plate: 2, title: "Phone stand", task_name: "318220-Phone stand" });
    set(helperEntity("print_start"), "started", { changed_at: new Date(began + after * 1000).toISOString() });
  });
  await open();
  assert.equal(words($(".hero-task")), "Phone stand, Plate 2");
  await click("Stop print");
  assert.match(words($("dialog")), /“Phone stand, Plate 2” will be cancelled/);
  await click("Cancel", "dialog");
  push();
  await settle(12);
  assert.equal(reads.length, 1, "once");
  await open(-3600);
  assert.equal(words($(".hero-task")), "Phone stand");
  assert.equal(reads.length, 0, "the list cannot tell the plate of a print that was started elsewhere");
  answer = async () => { throw { code: "home_assistant_error", message: "Busy" }; };
  await open();
  push();
  await settle(12);
  assert.equal(words($(".hero-task")), "Phone stand");
  assert.equal(reads.length, 1, "a failed read is not repeated during the print");
  helper.read = read;
}
pass("a page opened during a print says which plate it is");

// While printing --------------------------------------------------------------------
await mount("printing");
assert.equal(chip(), "Printing");
assert.match(words($(".hero-ready")), /^Ready (tomorrow )?at /);
assert.match(words($(".hero-meta")), /^Layer 78 of 210 ?84\.2 g/);
assert.equal(spoken('[data-reading="left-nozzle"]'), "Left nozzle: 220 °C, target 220 °C. Open printer control");
assert.match(words($('[data-reading="bed"]')), /^Bed ?60 ?°C ?of 60 °C$/);
assert.equal(spoken('[data-reading="bed"]'), "Bed: 60 °C, target 60 °C. Open printer control");
assert.deepEqual($$(".job-controls button").map((button) => words(button)), ["Pause", "Stop", "Standard", "Skip objects"]);
assert.ok(!named("Print again"));
assert.deepEqual(reads, [], "the list is not read during a print");
await click("Print speed: Standard");
assert.equal(title(), "Print speed");
await click("Sport 124%", "dialog");
assert.deepEqual(calls, [["select", "select_option", { entity_id: `select.workshop_${previewPrefix}_printing_speed`, option: "sport" }]]);
await close();
assert.ok(named("Print speed: Sport"));
await click("Skip objects");
assert.equal(title(), "Skip objects");
pass("the running print has its controls in one tile, each with a page of its own");

{
  await mount("printing");
  const cover = `image.${previewPrefix}_cover_image`;
  const shown = () => $(".hero-art img")?.getAttribute("src");
  assert.equal(shown(), `/preview/cover.svg?state=${encodeURIComponent(hass.states[cover].state)}`);
  set(cover, "2026-12-30T18:00:00+00:00", { entity_picture: "/api/image_proxy/image.cover?token=abc" });
  push();
  await settle();
  assert.equal(shown(), "/api/image_proxy/image.cover?token=abc&state=2026-12-30T18%3A00%3A00%2B00%3A00", "a new picture has a new address");
  // It is replaced while the old one fails to load.
  const image = $(".hero-art img");
  image.dispatchEvent(new Event("error"));
  set(cover, "2026-12-30T18:05:00+00:00");
  push();
  await settle();
  assert.match(shown(), /18%3A05/, "the next picture gets its own try");
  assert.deepEqual(reads, [], "the saved prints have nothing to do with it");
  set(cover, "unavailable");
  push();
  await settle();
  assert.equal(shown(), undefined);
}
pass("the cover changes with the print, and shows nothing while the printer has none");

{
  // Bambu Control gives the printer the file's name with its size in front.
  const task = `sensor.${previewPrefix}_task_name`;
  await mount("printing", {}, () => set(task, "512800-Desk organizer"));
  assert.equal(words($(".hero-task")), "Desk organizer", "also without the list, which is not read during a print");
  await click("Stop print");
  assert.match(words($("dialog")), /^.*“Desk organizer” will be cancelled/);
  await click("Cancel", "dialog");
  await click("Pause");
  assert.match(words($("dialog")), /“Desk organizer” will pause/);
  await click("Cancel", "dialog");
  await click("Details", "header");
  await unfold("Print job");
  assert.match(words($("dialog")), /Task ?Desk organizer/);
  await close();
  $(".cost-button").click();
  await settle(12);
  const { history } = card.records;
  card.records.history = { ...history, sessions: history.sessions.map((session) => ({ ...session, task: session.open ? "512800-Desk organizer" : "auto_cali_for_user_param" })) };
  await settle();
  const names = $$("dialog .print-record .family-control-copy strong").map(words);
  assert.deepEqual([names[0], names.at(-1)], ["Desk organizer", "Calibration"]);
  await close();
  // A short number and a date belong to the name, and without Bambu Control nothing puts a size in front.
  for (const [name, shown, helped] of [
    ["2026-Calendar", "2026-Calendar", true], ["20261230-Vase", "20261230-Vase", true], ["20269930-Vase", "Vase", true],
    ["20261230-Vase", "20261230-Vase", false], ["4567890-spool holder", "4567890-spool holder", false],
  ]) {
    await mount("printing", {}, () => {
      if (!helped) applyScenario("no-helper");
      set(task, name);
    });
    assert.equal(words($(".hero-task")), shown, `${name}, ${helped ? "with" : "without"} Bambu Control`);
    $(".cost-button").click();
    await settle(12);
    card.records.history = { ...card.records.history, sessions: card.records.history.sessions.map((session) => ({ ...session, task: name })) };
    await settle();
    assert.equal(words($("dialog .print-record .family-control-copy strong")), shown, "the history says the same");
    await close();
  }
}
pass("the size in front of a file's name is never shown");

{
  const task = `sensor.${previewPrefix}_task_name`;
  await mount("printing", {}, () => set(task, "auto_cali_for_user_param"));
  assert.equal(words($(".hero-task")), "Calibration");
  assert.doesNotMatch(words($(".hero-meta")), /Layer|g$/);
  await mount("ready", {}, () => {
    set(task, "auto_cali_for_user_param");
    set(`sensor.${previewPrefix}_print_status`, "finish");
  });
  assert.equal(chip(), "Ready", "a calibration has no result to look at");
  assert.match(words($(".hero")), /^Last print finished .*Phone stand/, "the print before it is still the last print");
  const cost = words($(".hero .cost-value"));
  const { overview } = card.records;
  const print = overview.sessions.at(-1);
  const calibration = { ...print, task: "auto_cali_for_user_param", start: print.end + 60_000, end: print.end + 31 * 60_000, open: false };
  card.records.overview = { ...overview, sessions: [...overview.sessions, calibration],
    quotes: new Map(overview.quotes).set(calibration.start, { ...overview.quotes.get(print.start), energy: 0.05, cost: 0.123 }) };
  await settle();
  assert.equal(words($(".hero .cost-value")), cost, "the main view shows the print with its own cost");
  await click("Details", "header");
  await unfold("Print job");
  assert.match(words($("dialog")), /Task ?Calibration.*Current print cost ?(Print cost)? ?≈ €\s?0\.12 ?Energy ?0\.05 ?kWh/, "Details is about the calibration");
  await close();
  card.records.overview = null;
  await settle();
  assert.match(words($(".hero")), /^Ready to print ?No active print/);
  assert.ok(!named("Print again"), "a calibration is not repeated from here");
}
{
  // Nothing is printed, although the printer says so.
  const task = `sensor.${previewPrefix}_task_name`;
  await mount("printing", {}, () => {
    set(task, "auto_cali_for_user_param");
    set(`binary_sensor.${previewPrefix}_enclosure_door`, "on");
  });
  assert.equal(chip(), "Calibrating");
  assert.match(spoken('[data-source="AMS 1"]'), /^AMS 1: Left nozzle, tray 1 loaded,/);
  assert.ok(!$(".spool-dot.active"));
  assert.doesNotMatch(`${words($("ha-card"))} ${$(".hero").getAttribute("aria-label")}`, /Printing/);
  assert.match(words($(".notices")), /^The enclosure door is open\.$/);
  assert.deepEqual($$(".job-controls button").map((button) => words(button)), ["Pause", "Stop"], "speed and objects belong to a print");
  await click("Pause");
  assert.equal(title(), "Pause calibration?");
  assert.match(words($("dialog")), /The calibration waits until you resume it\. ?Cancel ?Pause calibration$/);
  await click("Cancel", "dialog");
  await click("Stop calibration");
  assert.equal(title(), "Stop calibration?");
  assert.match(words($("dialog")), /The calibration ends unfinished\. You can start it again\. ?Cancel ?Stop calibration$/);
  await click("Cancel", "dialog");
  await click("Filament", "nav");
  assert.match(words($("dialog .spool-row.loaded")), /In the nozzle · 97% left/);
  assert.match(words($("dialog")), /Load and unload: available when the calibration is done\./);
  await close();
  await click("Stop calibration");
  mode = "silent";
  await click("Stop calibration", "dialog");
  assert.deepEqual(calls, [["button", "press", { entity_id: `button.workshop_${previewPrefix}_stop` }]]);
  await mount("paused", {}, () => set(task, "auto_cali_for_user_param"));
  assert.equal(chip(), "Paused");
  await mount("printing", {}, () => {
    set(task, "auto_cali_for_user_param");
    set(`sensor.${previewPrefix}_print_status`, "prepare");
  });
  assert.equal(chip(), "Calibrating");
  // Details speaks of it the same way. The printer never tells when it ends.
  for (const [status, state, elapsed] of [["running", "Calibrating", "50 min"], ["pause", "Paused", "50 min"], ["finish", "Finished", "Unavailable"]]) {
    await mount("printing", {}, () => {
      set(task, "auto_cali_for_user_param");
      set(`sensor.${previewPrefix}_print_status`, status);
      set(`sensor.${previewPrefix}_start_time`, new Date(Date.now() - 50 * 60_000).toISOString());
      set(`sensor.${previewPrefix}_end_time`, "unavailable");
    });
    await click("Details", "header");
    await unfold("Print job");
    assert.match(words($("dialog")), new RegExp(`State ?${state} ?Task ?Calibration.*Ends ?Unavailable ?Elapsed ?${elapsed}`));
  }
}
pass("a calibration is called so and is never the last print");

// Filament on the move ----------------------------------------------------------------
{
  const change = controlId("sensor", "filament_change_status");
  for (const [scenario, step, expected] of [
    ["ready", "heating_nozzle", "Changing filament"], ["ready", "purging_old_filament", "Changing filament"],
    ["ready", "rfid_identifying", "Busy"], ["ready", "something_new", "Busy"],
    ["ready", "filament_loaded", "Ready"], ["ready", "unavailable", "Ready"], ["printing", "changing_filament", "Printing"],
  ]) {
    await mount(scenario, {}, () => set(change, step));
    assert.equal(chip(), expected, `${scenario}, ${step}`);
  }
  await mount("ready", {}, () => {
    set(change, "heating_nozzle");
    set(`sensor.${previewPrefix}_print_status`, "finish");
    set(`sensor.${previewPrefix}_end_time`, new Date(Date.now() - 60_000).toISOString());
  });
  assert.equal(chip(), "Changing filament", "also right after a print");
  await mount("ready", {}, () => {
    set(change, "heating_nozzle");
    helper.report("0700_8003", "The filament did not come out of the extruder.", []);
  });
  assert.equal(chip(), "Check printer", "an error comes first");
}
pass("the main view says why an idle printer is busy");

// Errors ----------------------------------------------------------------------------
await mount("error");
{
  const notice = $(".notices .family-notice");
  assert.equal(notice.dataset.tone, "error");
  assert.match(words(notice), /^Print paused ?The build plate is not the one this print was sliced for\. ?Ignore and continue$/,
    "going on is the Resume below, and only that");
  // Going on asks, also when nobody has to stand at the printer.
  await click("Ignore and continue", ".notices");
  assert.equal(title(), "Ignore and continue?");
  assert.match(words($("dialog")), /not the one this print was sliced for\. The print goes on although this is not solved\./);
  await click("Cancel", "dialog");
  assert.deepEqual(calls, []);
  assert.ok($$(".notices button").every((button) => button.getAttribute("aria-haspopup") === "dialog"));

  // Resume is the printer's answer `resume`, so it asks the same.
  assert.equal(named("Resume").getAttribute("aria-haspopup"), "dialog");
  await click("Resume");
  assert.equal(title(), "Has someone checked the printer?");
  assert.match(words($("dialog")), /someone has looked at the printer/);
  assert.deepEqual(calls, [], "an error is never resumed without the question");
  helper.report("0300_8001", "Another problem.", []);
  push();
  await settle();
  assert.equal(named("Resume", "dialog").disabled, true, "the question was about the other error");
  await click("Cancel", "dialog");
  await click("Resume");
  assert.match(words($("dialog")), /^.*Another problem\. Answer only when someone has looked/);
  mode = "silent";
  await click("Resume", "dialog");
  assert.deepEqual(calls, [["button", "press", { entity_id: `button.workshop_${previewPrefix}_resume` }]]);
}
await mount("paused");
assert.equal(named("Resume").getAttribute("aria-haspopup"), null);
mode = "silent";
await click("Resume");
assert.equal(calls.length, 1, "a pause without an error resumes at once");
pass("going on after an error asks first, whichever button is pressed");

// Without that button the answer stays with the error, under the same name.
for (const missing of [["resume"], ["pause", "stop"]]) {
  await mount("error", {}, () => {
    const gone = missing.map((key) => controlId("button", key));
    hass.states = Object.fromEntries(Object.entries(hass.states).filter(([id]) => !gone.includes(id)));
  });
  assert.match(words($(".notices")), /Ignore and continue ?Resume$/, `without ${missing}`);
}
await mount("error", {}, () => set(controlId("button", "resume"), "unavailable"));
{
  mode = "silent";
  await click("Resume", ".notices");
  assert.equal(title(), "Has someone checked the printer?");
  await click("Resume", "dialog");
  assert.ok(!$("dialog"));
  assert.deepEqual(calls, [["bambu_control", "answer_error", { device_id: PRINTER_DEVICE, code: "0500_8051", action: "resume", at_printer: true }]]);
  assert.ok($$(".notices .family-notice")[0].querySelectorAll('button[aria-disabled="true"]').length === 2, "one answer at a time");
  helper.report("none", null, []);
  simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", "running");
  push();
  await settle();
  assert.ok(!$(".notices"));
  assert.equal(calls.length, 1, "nothing is sent twice");
}

// Resume and Ignore let a paused print go on. Without one the printer takes neither.
for (const status of ["finish", "failed", "idle", "running", "pause"]) {
  const job = (state) => simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", state);
  await mount("error", {}, () => {
    helper.report("0300_800B", "The cutter is stuck.",
      [{ action: "resume", at_printer: true }, { action: "ignore", at_printer: true }, { action: "dismiss", at_printer: false }]);
    job(status);
  });
  assert.deepEqual($$(".notices button").map(words), status === "pause" ? ["Ignore and continue", "Clear message"] : ["Clear message"], status);
}
await click("Ignore and continue", ".notices");
simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", "failed");
push();
await settle();
assert.equal(named("Ignore and continue", "dialog").disabled, true, "the print has ended while the question was open");
assert.deepEqual(calls, []);
pass("an error offers the printer's own answers");

await mount("error", {}, () => helper.report("0700_8003", "The filament did not come out of the extruder.", [{ action: "retry", at_printer: false }]));
{
  await click("Try again", ".notices");
  assert.match(words($("dialog")), /The printer tries the failed step again\. It can move and heat up\./);
  await click("Try again", "dialog");
  assert.deepEqual(calls, [["bambu_control", "answer_error", { device_id: PRINTER_DEVICE, code: "0700_8003", action: "retry" }]]);
  assert.match(words($(".notices .feedback")), /Try again: The printer still reports the error\./);
  assert.equal($$(".feedback").length, 1, "told once");
  // The printer moves on to its next error: what became of the answer still counts, until the next one.
  helper.report("0700_8021", "The filament is stuck.", [{ action: "retry", at_printer: true }]);
  push();
  await settle();
  assert.match(words($(".notices")), /The filament is stuck.*Try again: The printer still reports the error\./);
  mode = "silent";
  await click("Try again", ".notices");
  await click("Try again", "dialog");
  assert.ok(!$(".feedback"), "a new answer replaces the old result");
}
pass("a refused answer is told even when the error has changed");

{
  // What became of an answer, or of a Pause, is about that print. The next one has its own start.
  const job = (status) => simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", status);
  await mount("error");
  const { call } = helper;
  helper.call = () => { throw { code: "home_assistant_error", message: "The print has ended. It did not go on" }; };
  await click("Ignore and continue", ".notices");
  await click("Ignore and continue", "dialog");
  helper.call = call;
  helper.report("none", null, []);
  job("failed");
  push();
  await settle();
  assert.match(words($(".notices .feedback")), /It did not go on/, "it stays after the print");
  // The status can come before the new start, and both prints can begin in the same minute.
  job("running");
  push();
  await settle();
  assert.ok(!$(".notices .feedback"), "the next print has nothing to do with it");

  // The page is opened after a print, so it has seen none run.
  await mount("ready", {}, () => helper.report("0500_4002", "The file is gone.", [{ action: "dismiss", at_printer: false }]));
  helper.call = () => { throw { code: "home_assistant_error", message: "The printer did not confirm it" }; };
  await click("Clear message", ".notices");
  helper.call = call;
  helper.report("none", null, []);
  push();
  await settle();
  assert.match(words($(".notices .feedback")), /did not confirm it/);
  job("running");
  push();
  await settle();
  assert.ok(!$(".notices .feedback"));

  await mount("printing");
  await click("Pause");
  card.hass = { ...hass, callWS, callService: async () => { throw { code: "home_assistant_error", message: "No connection" }; } };
  await click("Pause print", "dialog");
  assert.match(words($(".hero .feedback")), /Pause: No connection/);
  for (const [key, state] of [["start_time", "unavailable"], ["print_status", "unavailable"], ["print_status", "running"]]) {
    set(`sensor.${previewPrefix}_${key}`, state);
    push();
    await settle();
  }
  assert.ok($(".hero .feedback"), "a lost connection is no other print");
  set(`sensor.${previewPrefix}_start_time`, new Date().toISOString());
  push();
  await settle();
  assert.ok(!$(".hero .feedback"));

  // The answer to the filament question too.
  await mount("printing", {}, () => {
    job("pause");
    set(controlId("button", "filament_loaded"), "unknown");
    set(controlId("button", "retry_loading_filament"), "unknown");
  });
  card.hass = { ...hass, callWS, callService: async () => { throw { code: "home_assistant_error", message: "No connection" }; } };
  await click("No, retry", ".notices");
  assert.match(words($(".hero .feedback")), /No connection/);
  job("failed");
  push();
  await settle();
  job("running");
  push();
  await settle();
  assert.ok(!$(".hero .feedback"));
}
pass("the result of a command does not stay into the next print");

await mount("error", {}, () => helper.report("0701_8004", "The AMS motor is overloaded.", [{ action: "dismiss", at_printer: false }]));
mode = "silent";
await click("Clear message", ".notices");
assert.deepEqual(calls.map(([, service, data]) => [service, data.action]), [["answer_error", "dismiss"]], "clearing a message moves nothing, so it does not ask");

await mount("error");
{
  // The error changes while the question is open: the answer must not reach the new one.
  await click("Ignore and continue", ".notices");
  helper.report("0300_8001", "Another problem.", [{ action: "ignore", at_printer: true }]);
  push();
  await settle();
  const confirm = named("Ignore and continue", "dialog");
  if (confirm && !confirm.disabled) await click("Ignore and continue", "dialog");
  assert.deepEqual(calls, []);
  pass("an answer never reaches a different error");
}

{
  // Bambu Control offers no answer to a fire. Its own error sensor is silent while it is not ready.
  const burn = (state, control = "ready") => {
    set(helperEntity("control"), control);
    if (control === "ready") helper.report("0300_8044", "Fire detected inside the chamber.", []);
    else set(helperEntity("printer_error"), "unavailable");
    set(`binary_sensor.${previewPrefix}_print_error`, "on", { code: "0300_8044", error: "Fire detected inside the chamber." });
    simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", state);
  };
  for (const control of ["ready", "offline"]) {
    await mount("paused", {}, () => burn("pause", control));
    assert.match(words($(".notices")), /^Print paused ?Fire detected inside the chamber\. Go to the printer and look at it\. ?Details$/);
    assert.equal(named("Resume").disabled, true, `a fire is not resumed, with Bambu Control ${control}`);
    assert.equal(named("Stop print").disabled, false);
    await click("Control", "nav");
    assert.match(words($("dialog")), /The printer reports a fire\. Go to the printer and look at it\./);
    assert.ok($$("dialog .jog-button").every((button) => button.disabled));
    assert.equal(named("Turn all heating off", "dialog").disabled, false);
    await click("Increase Bed target", "dialog");
    assert.equal(named("Set bed to 65 °C", "dialog").disabled, true, "a warmer bed waits too");
    await close();
  }
  // The question was open when the fire was reported.
  await mount("error");
  await click("Resume");
  burn("pause");
  helper.report("0500_8051", "The build plate is not the one this print was sliced for.", [{ action: "resume", at_printer: true }]);
  push();
  await settle();
  assert.equal(named("Resume", "dialog").disabled, true);
  // A recent result does not hide it, and nothing says that the print failed because of it.
  for (const state of ["finish", "failed", "idle"]) {
    await mount("ready", {}, () => burn(state));
    assert.deepEqual([chip(), $(".family-chip").dataset.tone], ["Check printer", "error"], state);
    assert.match(words($(".notices")), /^Printer error ?Fire detected inside the chamber\./, state);
  }
  await mount("offline", {}, () => set(`binary_sensor.${previewPrefix}_print_error`, "on", { code: "0701_8004", error: "The AMS motor is overloaded." }));
  assert.equal(chip(), "Offline");
  await mount("ready", {}, () => burn("idle"));
  await click("Filament", "nav");
  assert.match(words($("dialog")), /Load and unload: the printer reports a fire\. Go to the printer and look at it\./);
  assert.ok($$("dialog button").filter((button) => /^(Load|Dry)$/.test(words(button))).every((button) => button.disabled));
  await mount("idle");
  await click("Filament", "nav");
  await click("Dry filament in AMS 2", "dialog");
  assert.equal(named("Start drying", "dialog").disabled, false);
  burn("idle");
  push();
  await settle();
  assert.equal(named("Start drying", "dialog").disabled, true);
  assert.match(words($("dialog")), /The printer reports a fire/);
  assert.deepEqual(calls, []);
}
pass("while the printer reports a fire only Stop and turning heat off are offered");

await mount("error", {}, () => helper.report("0C00_0001", null, []));
assert.match(words($(".notices")), /reports error 0C00_0001\. Check the printer display.*Details/);
pass("an error without text or answers still shows its code");

await mount("error", { show_controls: false });
assert.match(words($(".notices")), /build plate is not the one.*Details$/);
assert.ok(!named("Ignore and continue"));
assert.ok(!$(".job-controls"));
await mount("ready", { show_controls: false });
assert.ok(!named("Print again"));
assert.ok(named("Prints", "nav"));
assert.equal(nav(), "Details,Prints,Filament");
pass("a card without controls only shows");

// Starting ----------------------------------------------------------------------------
await mount("starting");
assert.equal(chip(), "Starting");
assert.match(words($(".hero")), /^Starting a print ?Cable clip x12 ?Sending the file, 62% ?Cancel$/);
assert.equal($(".hero .progress-meter").getAttribute("aria-valuenow"), "62");
assert.ok($(".hero.on") && $(".family-brand.on"), "a start at work lights the tile and the header alike");
assert.ok(!$(".job-controls"));
await click("Cancel the start");
assert.deepEqual(calls, [["bambu_control", "cancel_start", { device_id: PRINTER_DEVICE, start_id: "start-demo" }]]);
assert.equal(chip(), "Ready");
assert.match(words($(".hero")), /^Last print/);

await mount("starting");
helper.start("starting", { progress: null, task_name: "204512-Cable clip x12" });
push();
await settle();
assert.match(words($(".hero")), /Waiting for the printer to begin$/);
assert.ok(!named("Cancel the start"), "the printer has been told");
set(`sensor.${previewPrefix}_task_name`, "204512-Cable clip x12");
simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", "running");
helper.start("started");
push();
await settle();
assert.equal(chip(), "Printing");
assert.equal(words($(".hero-task")), "Cable clip x12");
pass("a start shows its steps, can be cancelled in time, and becomes the running print");

await mount("start-failed");
assert.match(words($(".notices")), /^“Cable clip x12” did not start ?The printer closed the connection/);
assert.match(words($(".hero")), /^Last print/);
await click("Dismiss", ".notices");
assert.ok(!$(".notices"));
helper.start("unconfirmed", { start_id: "start-two", message: null });
push();
await settle();
assert.match(words($(".notices")), /may not have started ?The printer has not confirmed it\. Look at the printer/);
simulate(hass, previewPrefix, (kind, suffix) => `${kind}.workshop_${previewPrefix}_${suffix}`, "scenario", "running");
push();
await settle();
assert.ok(!$(".notices"), "a running print answers the question");
pass("a failed start is told once, and an unconfirmed one is not called a failure");

{
  // What became of a start is news until the next print. `changed`, `began` and `ended`: minutes ago.
  const at = (minutes) => new Date(Date.now() - minutes * 60_000).toISOString();
  const told = (state, changed, { began, ended, status = "finish", ...more }) => mount("ready", {}, () => {
    helper.start(state, { start_id: "s1", path: "cache/204512-Cable clip x12.gcode.3mf", plate: 1, title: "Cable clip x12", task_name: "204512-Cable clip x12", ...more });
    set(helperEntity("print_start"), state, { changed_at: at(changed) });
    set(`sensor.${previewPrefix}_task_name`, "204512-Cable clip x12");
    set(`sensor.${previewPrefix}_print_status`, status);
    set(`sensor.${previewPrefix}_start_time`, at(began));
    set(`sensor.${previewPrefix}_end_time`, at(ended));
  });
  await told("unconfirmed", 42, { began: 43, ended: 1 });
  assert.match(words($(".hero")), /^Last print finished .*Cable clip x12/);
  assert.ok(!$(".notices"), "it was printed after all");
  await told("unconfirmed", 42, { began: 300, ended: 200 });
  assert.match(words($(".notices")), /may not have started/, "nothing was printed since");
  await told("unconfirmed", 42, { began: 44, ended: 43, status: "failed" });
  assert.match(words($(".notices")), /may not have started/, "the same file was stopped just before");
  await told("failed", 42, { began: 300, ended: 200, message: "The file could not be sent." });
  assert.match(words($(".notices")), /did not start/);
  await told("failed", 42, { began: 30, ended: 1, message: "The file could not be sent." });
  assert.ok(!$(".notices"), "another print has come and gone");
  // It began and failed at once: the start and the print end together.
  await told("failed", 42, { began: 43, ended: 41.99, status: "failed", message: "The printer stopped it." });
  assert.match(words($(".notices")), /did not start ?The printer stopped it\./);
}
pass("an old start is no news once a print has come after it");

// Without Bambu Control ---------------------------------------------------------------
await mount("no-helper");
assert.equal(nav(), "Details,Control,Filament");
assert.deepEqual($$(".job-controls button").map((button) => words(button)), ["Pause", "Stop", "Standard", "Skip objects"]);
assert.deepEqual(reads, []);
await mount("jam", {}, () => applyScenario("no-helper"));
assert.match(words($(".notices")), /Please pull out the filament.*Details$/);
pass("without Bambu Control the card works as before");

// What is said, and how ------------------------------------------------------------------
{
  // "Off" is an answer of the printer. A target it does not tell, or does not have, is none.
  const target = `sensor.${previewPrefix}_chamber_target_temperature`;
  const without = () => { hass.states = Object.fromEntries(Object.entries(hass.states).filter(([id]) => id !== target)); };
  for (const [prepare, main, details] of [
    [() => {}, ", heating off", ", heating off"],
    [() => set(target, "unavailable"), ", target unavailable", ", target unavailable"],
    [() => set(target, "unknown"), ", target unavailable", ", target unavailable"],
    [without, "", ""],
    [() => set(target, "32", { unit_of_measurement: "°F" }), ", heating off", ", heating off"],
    [() => set(target, "50"), ", target 50 °C", ", target 50 °C"],
  ]) {
    await mount("ready", {}, prepare);
    assert.equal(spoken('[data-reading="chamber"]'), `Chamber: 26 °C${main}. Open printer control`);
    await click("Details", "header");
    const tile = $$("dialog .family-device-face").find((item) => item.getAttribute("aria-label")?.startsWith("Chamber: 26"));
    assert.equal(tile.getAttribute("aria-label"), `Chamber: 26 °C${details}. Open entity details`);
    assert.equal(tile.classList.contains("on"), main.includes("50"));
  }
  pass("heating is only called off when the printer says so");

  // Many printers lack a sensor: said quietly, with what else is known.
  await mount("ready", {}, () => {
    set(`sensor.${previewPrefix}_chamber_temperature`, "unavailable");
    set(target, "50");
  });
  await click("Details", "header");
  const tile = $$("dialog .family-device-face").find((item) => words(item).startsWith("Chamber"));
  assert.equal(words(tile), "Chamber Unavailable · target 50 °C");
  assert.ok(!tile.querySelector(".unavailable") && !tile.classList.contains("on"), "no alarm");

  for (const stage of ["printing", "paused_user", "paused_user_gcode"]) {
    await mount("paused", {}, () => set(`sensor.${previewPrefix}_current_stage`, stage));
    const [notice] = $$(".notices .family-notice");
    assert.match(words(notice), /^Print paused/);
    assert.deepEqual([notice.dataset.tone, notice.querySelector(".family-notice-icon")?.icon], ["neutral", "mdi:pause"], stage);
  }
  pass("a pause without a fault has its own quiet icon");
}

{
  // A folded list stays as it was left while the printer reports, and is folded again next time.
  await mount("printing");
  await click("Details", "header");
  await unfold("Machine");
  const toggle = $$("dialog .family-disclosure-toggle").find((item) => words(item).startsWith("Machine"));
  toggle.focus();
  set(`sensor.${previewPrefix}_wi_fi_signal`, "-61");
  push();
  await settle();
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  assert.match(words($("dialog")), /Wi-Fi signal ?-61/, "what it shows is current");
  assert.equal(card.shadowRoot.activeElement, toggle, "the keyboard stays on it");
  toggle.click();
  await settle();
  assert.deepEqual([toggle.getAttribute("aria-expanded"), card.shadowRoot.activeElement === toggle], ["false", true]);
  toggle.click();
  await settle();
  // A row can go with its sensor. The keyboard then goes on from its list.
  const cover = named("Top cover: Closed. Open entity details", "dialog");
  cover.focus();
  set(controlId("binary_sensor", "top_cover"), "unavailable");
  push();
  await settle();
  assert.ok(!cover.isConnected);
  assert.equal(card.shadowRoot.activeElement, toggle);
  assert.equal(toggle.tabIndex, 0, "and it can still be reached with Tab");
  await close();
  await click("Details", "header");
  assert.ok($$("dialog .family-disclosure-toggle").every((item) => item.getAttribute("aria-expanded") === "false"));
  await close();

  $(".cost-button").click();
  await settle(12);
  const [first, second] = $$("dialog .print-record .family-disclosure-toggle");
  second.click();
  await settle();
  const started = card.records.history.sessions.map(({ start }) => start).sort((a, b) => b - a);
  const later = { ...card.records.history.sessions[0], task: "Later", start: started[0] + 60_000, end: started[0] + 120_000, open: false };
  card.records.history = { ...card.records.history, sessions: [...card.records.history.sessions, later] };
  await settle();
  assert.deepEqual($$("dialog .print-record .family-disclosure-toggle").map((item) => item.getAttribute("aria-expanded")).slice(0, 3), ["false", "false", "true"],
    "the open print stays open when another one comes before it");
  assert.ok(first.isConnected && second.isConnected);
  await close();
  pass("folded lists keep their state and the keyboard while the printer reports");
}

// Other printers ----------------------------------------------------------------------
await mount("one-nozzle");
const tiles = (kind) => $$(`[data-${kind}]`).map((tile) => tile.getAttribute(`data-${kind}`)).join();
assert.equal(tiles("reading"), "nozzle,bed");
assert.equal(spoken('[data-reading="nozzle"]'), "Nozzle: 28 °C, heating off. Open printer control");
assert.equal(tiles("source"), "AMS 1");
await mount("external-spools");
assert.equal(tiles("source"), "External L,External R");
assert.match(words($('[data-source="External L"]')), /PETG$/);
assert.match(spoken('[data-source="External L"]'), /^External L: external spool, Left nozzle, blue, PETG\. Open filament$/, "a material keeps its capitals");
assert.match(spoken('[data-source="External R"]'), /, black, ASA · 64%\. Open filament$/);
assert.match(words($('[data-source="External R"]')), /ASA · 64%$/);
await mount("track-switch");
assert.equal(tiles("reading"), "left-nozzle,right-nozzle,bed,chamber");
assert.match(spoken('[data-source="AMS 1"]'), /^AMS 1: Track switch, printing from tray 1,/);
assert.match(spoken('[data-source="AMS 2"]'), /^AMS 2: Track switch,/);
await click("Filament", "nav");
assert.match(words($('.feed[data-feed="left"]')), /Loaded from AMS 1, tray 1/);
assert.match(words($('.feed[data-feed="right"]')), /Nothing loaded$/);
await close();
pass("one nozzle, external spools and a track switch all have their place");

card.remove();
await win.happyDOM.close();
