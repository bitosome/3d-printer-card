// The Prints and Start pages of the built card with a pretend Bambu Control. Every command and every read passes the recorders below.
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
const calls = [];
const reads = [];
/** "report": the pretend Bambu Control starts. "accept": it answers, and the test tells the rest. Else: it refuses with this text. */
let mode = "report";
/** Replaces the answer to a read. */
let answer = null;
let card;
const push = () => { card.hass = { ...hass, callService, callWS }; };
async function callService(domain, service, data) {
  calls.push([domain, service, data]);
  await Promise.resolve();
  if (mode === "accept") return { response: { start_id: "start-test" } };
  if (mode !== "report") throw { code: "service_validation_error", message: `Validation error: ${mode}` };
  const response = helper.call(service, data);
  push();
  return { response };
}
async function callWS(message) {
  reads.push(message.type.split("/")[1]);
  return structuredClone(answer ? await answer(message) : await helper.read(message));
}
const settle = async (rounds = 8) => { for (let i = 0; i < rounds; i++) { await card.updateComplete; await new Promise((resolve) => setTimeout(resolve, 2)); } };
const until = async (test, what) => {
  for (let i = 0; i < 400; i++) {
    if (test()) return;
    await new Promise((resolve) => setTimeout(resolve, 20));
    push();
    await card.updateComplete;
  }
  assert.fail(`never happened: ${what}`);
};
const mount = async (scenario, prepare = () => {}, config = {}) => {
  card?.remove();
  hass.states = original;
  applyScenario(scenario);
  prepare();
  calls.length = 0;
  reads.length = 0;
  mode = "report";
  answer = null;
  card = document.createElement("bambu-printer-card");
  card.setConfig({ ...cardConfig, show_camera: false, ...config });
  document.body.append(card);
  push();
  await settle(16);
};
const $ = (selector) => card.shadowRoot.querySelector(selector);
const $$ = (selector) => [...card.shadowRoot.querySelectorAll(selector)];
const words = (node) => node?.textContent?.replace(/\s+/g, " ").trim() ?? "";
const dialog = () => words($("dialog"));
const title = () => $("dialog")?.getAttribute("aria-label");
const named = (label, scope = "dialog") => $$(`${scope} button`).find((button) => (button.getAttribute("aria-label") || words(button)) === label);
const press = async (button) => { button.click(); await settle(); };
const click = async (label, scope) => {
  const button = named(label, scope);
  assert.ok(button, `button "${label}" exists in ${dialog().slice(0, 400)}`);
  assert.equal(button.disabled || button.getAttribute("aria-disabled") === "true", false, `button "${label}" is enabled`);
  await press(button);
};
const close = () => press($('dialog [title="Close"]'));
const set = async (key, state, attributes) => { helper.set(key.includes(".") ? key : `sensor.${previewPrefix}_${key}`, state, attributes); push(); await settle(); };
const start = async (state, attributes) => { helper.start(state, attributes); push(); await settle(); };
const pass = (name) => console.log(`PASS: ${name}`);

const tile = (name) => $$("dialog .print-tile").find((button) => words(button).startsWith(name));
const tiles = () => $$("dialog .print-tile strong").map(words);
const filter = async (label) => press($$("dialog .family-segment").find((button) => words(button) === label));
const search = async (text) => {
  const input = $("dialog input[type=search]");
  input.value = text;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await settle();
};
const openPrints = async (scenario, prepare, config) => { await mount(scenario, prepare, config); await press($('[data-nav="prints"]')); };
const openStart = async (scenario, name, prepare) => { await openPrints(scenario, prepare); await press(tile(name)); };

const tray = (ams, slot) => `sensor.${previewPrefix}_ams_${ams}_tray_${slot}`;
const choice = (id, filament = 1) => $(`dialog [data-filament="${filament}"] [data-tray="${id}"]`);
const chosen = () => $$('dialog .tray-choice[aria-pressed="true"]').map((button) => button.dataset.tray);
const box = () => $("dialog .start-ready input");
const tick = async (on = true) => { assert.equal(box().disabled, false); box().checked = on; box().dispatchEvent(new Event("change", { bubbles: true })); await settle(); };
const startButton = () => $$("dialog .family-dialog-footer button, dialog footer button").at(-1);
/** Even with the box ticked behind the page's back nothing goes out. */
const forced = async (why) => {
  card.startPanel.plateIsEmpty = true;
  card.startPanel.send();
  card.startPanel.plateIsEmpty = false;
  await settle();
  assert.deepEqual(calls, [], why);
};
const STAND = "cache/318220-Phone stand.gcode.3mf";

// Prints --------------------------------------------------------------------------
await openPrints("idle");
assert.equal(title(), "Prints");
assert.equal($("dialog input[type=search]").placeholder, "Search 7 prints");
assert.deepEqual($$("dialog .family-segment").map(words), ["All", "PLA", "PETG", "Other", "Timelapses"]);
assert.deepEqual(tiles(), ["Desk organizer", "Phone stand", "Cable clip x12", "Bracket", "Plant pot with a saucer and drainage", "Test cube", "Drawer label"]);
assert.match(words(tile("Desk")), /^Desk organizer ?2 h 27 min ?84 g ?PLA$/);
assert.match(words(tile("Plant pot")), /Large ?7 h 35 min ?135 g ?PETG, PLA$/);
assert.equal(tile("Plant pot").querySelectorAll(".color-dot").length, 2);
assert.match(tile("Plant pot").title, /^Plant pot with a saucer and drainage\nLarge$/);
assert.match(words(tile("Drawer label")), /^Drawer label ?PLA$/, "nothing is said about an unknown time or weight");
assert.ok(!tile("Drawer label").querySelector("img"));
assert.equal(tile("Desk").querySelector("img").getAttribute("loading"), "lazy");
await filter("PETG");
assert.deepEqual(tiles(), ["Phone stand", "Plant pot with a saucer and drainage"]);
await search("pot");
assert.deepEqual(tiles(), ["Plant pot with a saucer and drainage"]);
await search("nothing like this");
assert.deepEqual(tiles(), []);
assert.match(dialog(), /Nothing found for “nothing like this”\./);
await search("");
await filter("Other");
assert.deepEqual(tiles(), ["Bracket", "Test cube"]);
pass("saved prints can be searched and filtered, and a tile says what is known");

{
  const cube = tile("Test cube");
  assert.ok(cube.classList.contains("unfit"));
  assert.match(words(cube), /It was sliced for a high-flow left nozzle\.$/);
  assert.match(cube.title, /The left nozzle is a standard one\.$/);
  await press(cube);
  assert.equal(title(), "Start print");
  assert.match(dialog(), /This file cannot be printed here ?It was sliced for a high-flow left nozzle\. The left nozzle is a standard one\./);
  assert.ok(!/No tray/.test(dialog()), "trays do not matter to it");
  assert.ok(!$("dialog .tray-choice") && !box());
  assert.ok(startButton().disabled);
  await click("Cancel");
  assert.equal(title(), "Prints");
  assert.equal(words($('dialog .family-segment[aria-checked="true"]')), "Other", "back where one was");
  assert.deepEqual(calls, []);
  pass("a file that cannot be printed here says why, on its tile and on its page");
}

{
  await openPrints("many-prints");
  assert.equal($$("dialog .print-tile").length, 320);
  const mark = tile("Desk organizer");
  mark.querySelector("strong").textContent = "drawn once";
  await set("bed_temperature", "44");
  assert.equal(words(mark.querySelector("strong")), "drawn once", "a temperature does not redraw 320 tiles");
  await search("cube 1");
  assert.ok(tiles().length > 10 && tiles().every((name) => /^Test cube.*1/.test(name)));
  pass("hundreds of prints stay put while the printer reports");
}

{
  await openPrints("idle");
  const before = reads.length;
  const image = (name) => tile(name).querySelector("img");
  const dead = image("Desk").src;
  image("Desk").dispatchEvent(new Event("error"));
  image("Phone").dispatchEvent(new Event("error"));
  await settle();
  assert.equal(reads.length, before + 1, "one new list for all dead links");
  assert.equal(image("Desk").src, dead, "and its links are tried");
  image("Desk").dispatchEvent(new Event("error"));
  await settle();
  assert.equal(reads.length, before + 1);
  assert.ok(!image("Desk"));
  pass("dead picture links ask for a new list once");
}

{
  let give;
  await mount("idle");
  answer = () => new Promise((resolve, reject) => { give = { resolve, reject }; });
  card.library.list = null;
  await press($('[data-nav="prints"]'));
  assert.match(dialog(), /Reading saved prints…/);
  give.reject({ code: "home_assistant_error", message: "The prints folder cannot be read" });
  await settle();
  assert.match(words($("dialog .family-notice")), /The prints folder cannot be read\./);
  await click("Try again");
  give.resolve({ prints: [], timelapses: [], skipped: 2 });
  await settle();
  assert.match(dialog(), /No saved prints yet\..*2 saved files could not be read\./);
  assert.ok(!$("dialog input[type=search]"));
  await click("Print history and cost");
  assert.equal(title(), "Print history");
  pass("reading, failing, trying again and an empty list all have words, and the history is one step away");
}

{
  await openPrints("idle");
  await filter("Timelapses");
  assert.deepEqual(tiles(), ["Phone stand", "Bracket"]);
  assert.equal($("dialog input[type=search]").placeholder, "Search 2 timelapses");
  assert.match(words(tile("Bracket")), /Saved .*12 MB$/);
  await press(tile("Bracket"));
  assert.equal(title(), "Bracket");
  const video = () => $("dialog video");
  assert.match(video().getAttribute("src"), /timelapse/);
  assert.ok(video().hasAttribute("controls") && video().hasAttribute("playsinline"));
  const before = reads.length;
  video().dispatchEvent(new Event("error"));
  await settle();
  assert.equal(reads.length, before + 1, "the link is renewed once");
  assert.ok(video());
  video().dispatchEvent(new Event("error"));
  await settle();
  assert.ok(!video());
  assert.match(dialog(), /The video cannot be played here\. ?Open the file/);
  assert.equal(reads.length, before + 1);
  assert.deepEqual(calls, []);
  pass("a timelapse opens its video, and a dead link is renewed once");
}

// Start ---------------------------------------------------------------------------
await openStart("idle", "Phone stand");
assert.equal(title(), "Start print");
assert.match(words($("dialog .start-summary")), /^Phone stand ?2 h, ready (tomorrow )?at .* ?42 g of filament ?Textured PEI plate, 0\.4 mm nozzle$/);
assert.match(words($('dialog [data-filament="1"]')), /^Blue PETG, 42 g ?AMS 1 feeds this nozzle\. Choose a tray\. ?Left nozzle/);
assert.deepEqual($$("dialog .tray-choice").map(words), ["PLA Tray 1 Not PETG", "PLA Tray 2 Not PETG", "PETG Tray 3 38% left", "ASA Tray 4 Not PETG"]);
assert.deepEqual(chosen(), [tray(1, 3)]);
assert.equal(choice(tray(1, 3)).getAttribute("aria-pressed"), "true");
assert.equal(choice(tray(1, 3)).querySelector("ha-icon"), null, "chosen is a tint and an outline, as on every toggle");
assert.deepEqual($$("dialog .tray-choice.chosen").map((button) => button.dataset.tray), chosen(), "in the library's look, which high contrast shows too");
assert.equal(choice(tray(1, 1)).disabled, true);
assert.match(choice(tray(1, 3)).getAttribute("aria-label"), /^AMS 1, tray 3: Blue PETG, Bambu PETG HF: 38% left$/);
assert.match(words($("dialog .start-ready")), /^Printer is ready, door and lid closed ?I checked that the plate is empty$/);
assert.equal(box().checked, false);
assert.equal(startButton().disabled, true, "not without the empty plate");
startButton().click();
card.startPanel.send();
await settle();
assert.deepEqual(calls, []);
assert.equal(reads.filter((read) => read === "plan").length, 1);
await set("bed_temperature", "44");
assert.equal(reads.filter((read) => read === "plan").length, 1);
pass("the start page shows what is needed, and sends nothing without the empty plate");

{
  const [bed, flow] = $$("dialog .start-options .family-segmented");
  await press([...bed.querySelectorAll("button")].at(-1));
  await press([...flow.querySelectorAll("button")][1]);
  await press($("dialog .start-options [role=switch]"));
  await tick();
  assert.equal(startButton().disabled, false);
  mode = "accept";
  const button = startButton();
  button.focus();
  button.click();
  button.click();
  card.startPanel.send();
  await settle();
  assert.deepEqual(calls, [["bambu_control", "start_print", {
    device_id: PRINTER_DEVICE, path: STAND, plate: 1, trays: { 1: tray(1, 3) },
    bed_leveling: "off", flow_calibration: "on", timelapse: false, plate_is_empty: true,
  }]]);
  assert.equal(title(), "Starting print");
  assert.equal(words(card.shadowRoot.activeElement), "Starting print", "the button is gone, so the page's heading has the focus");
  assert.match(dialog(), /Phone stand ?Checking the printer/);
  assert.ok(!named("Cancel the start"), "there is nothing to cancel yet");
  await start("checking", { start_id: "start-test", path: STAND, title: "Phone stand", task_name: null });
  assert.ok(named("Cancel the start"));
  await start("uploading", { progress: 41 });
  assert.match(dialog(), /Sending the file, 41%/);
  assert.equal($("dialog .progress-meter").getAttribute("aria-valuenow"), "41");
  pass("a start is sent once, with every choice, and its progress is shown");

  // The phone is put away and taken out again.
  await close();
  assert.ok(!$("dialog"));
  assert.match(words($(".hero")), /^Starting a print ?Phone stand ?Sending the file, 41% ?Cancel$/);
  await press($('[data-nav="prints"]'));
  assert.match(words($("dialog .modal-content .family-navigation-row")), /^Starting Phone stand ?Sending the file, 41%$/);
  await press($("dialog .modal-content .family-navigation-row"));
  assert.equal(title(), "Starting print");
  assert.match(dialog(), /Sending the file, 41%.*You can close this/);
  await start("starting", { progress: null, task_name: "318220-Phone stand" });
  assert.ok(!named("Cancel the start"), "too late to cancel");
  assert.match(dialog(), /Waiting for the printer to begin/);
  await set("task_name", "318220-Phone stand");
  await set("print_status", "running");
  assert.ok(!$("dialog"), "back to the main view, where the print now is");
  assert.match(words($(".hero-task")), /Phone stand/);
  await start("started");
  assert.equal(calls.length, 1);
  pass("closing the page stops nothing, opening it again shows the start, and the running print closes it");
}

{
  // The whole way through the pretend Bambu Control, from the main view.
  await mount("idle");
  await click("Print again", "ha-card");
  await tick();
  await click("Start print");
  await until(() => !$("dialog"), "the page closes when the print began");
  assert.equal(words($(".family-chip")), "Printing");
  assert.deepEqual(calls.map(([, service]) => service), ["start_print"]);
  pass("Print again, one look at the plate and Start print is all it takes");
}

{
  await openStart("idle", "Phone stand");
  await tick();
  mode = "accept";
  await click("Start print");
  await start("uploading", { start_id: "start-test", path: STAND, title: "Phone stand", progress: 10 });
  await click("Cancel the start");
  assert.deepEqual(calls.at(-1), ["bambu_control", "cancel_start", { device_id: PRINTER_DEVICE, start_id: "start-test" }]);
  assert.match(dialog(), /Cancelling…/);
  const plans = reads.filter((read) => read === "plan").length;
  await start("cancelled", { progress: null });
  assert.equal(title(), "Start print");
  assert.match(dialog(), /The start was cancelled\./);
  assert.equal(reads.filter((read) => read === "plan").length, plans + 1, "a new start needs a new plan");
  assert.equal(box().checked, false);
  assert.ok(!/has changed/.test(dialog()), "the confirmation was used, not withdrawn");
  assert.ok(startButton().disabled);
  await close();
  assert.ok(!$(".notices"), "who cancelled needs no reminder");
  pass("a start can be cancelled, and starting again needs another look at the plate");
}

for (const [state, code, message, heading] of [
  ["failed", "upload_failed", "The printer closed the connection.", "“Phone stand” did not start"],
  ["unconfirmed", "not_confirmed", "The printer did not answer. Look at its screen.", "“Phone stand” may not have started"],
]) {
  await openStart("idle", "Phone stand");
  await tick();
  mode = "accept";
  await click("Start print");
  await start("starting", { start_id: "start-test", path: STAND, title: "Phone stand" });
  await start(state, { code, message });
  assert.equal(title(), "Start print");
  assert.ok(words($("dialog .family-notice")).startsWith(heading));
  assert.ok(dialog().includes(message));
  assert.equal(box().checked, false);
  assert.equal(calls.length, 1, "never sent again by itself");
  await close();
  assert.ok(words($(".notices")).includes(heading));
  await click("Dismiss", ".notices");
  assert.ok(!$(".notices"));
}
pass("a failed and an unconfirmed start stay on the page with their reason");

{
  await openStart("idle", "Phone stand");
  await tick();
  mode = "The door was opened";
  const plans = reads.filter((read) => read === "plan").length;
  await click("Start print");
  assert.equal(title(), "Start print");
  assert.match(words($("dialog .feedback")), /Start print: The door was opened\./);
  assert.equal(reads.filter((read) => read === "plan").length, plans + 1);
  assert.equal(box().checked, false);
  assert.equal(calls.length, 1);
  pass("a refusal is shown in its own words, and the plan is read again");
}

// The plan follows the printer -------------------------------------------------------
{
  await openStart("idle", "Plant pot");
  assert.deepEqual(chosen(), [tray(2, 3), tray(1, 1)]);
  assert.match(words($('dialog [data-filament="2"]')), /AMS 1, tray 1 has another color than the print was sliced for\./);
  await press(choice(tray(1, 2), 2));
  assert.deepEqual(chosen(), [tray(2, 3), tray(1, 2)]);
  await tick();
  assert.equal(startButton().disabled, false);

  // The spool is pulled out. Until the new plan is there, nothing can be started.
  let give;
  answer = () => new Promise((resolve) => { give = resolve; });
  helper.set(tray(1, 2), "Empty", { empty: true, type: null, color: null, name: "?" });
  push();
  await settle();
  assert.equal(startButton().getAttribute("aria-disabled"), "true");
  assert.equal(words(startButton()), "Checking…");
  assert.equal(box().disabled, true);
  await forced("the plan is being checked");
  const plan = await helper.read({ type: "bambu_control/plan", device_id: PRINTER_DEVICE, path: "cache/986110-Plant pot with a saucer and drainage.gcode.3mf", plate: 1 });
  answer = null;
  give(plan);
  await settle();
  assert.deepEqual(chosen(), [tray(2, 3), tray(1, 1)]);
  assert.match(words($('dialog [data-filament="2"]')), /Empty ?Tray 2.*The chosen tray no longer fits, so another one is selected\./);
  assert.equal(box().checked, false, "someone has to look again");
  assert.match(words($("dialog .start-ready")), /Something on the printer has changed\. Look through this page and confirm again\./);
  assert.ok(startButton().disabled);
  await tick();
  assert.ok(!/has changed/.test(words($("dialog .start-ready"))));
  mode = "accept";
  await click("Start print");
  assert.deepEqual(calls.map(([, , data]) => data.trays), [{ 1: tray(2, 3), 2: tray(1, 1) }]);
  pass("a tray that no longer fits is dropped, and the plate has to be confirmed again");
}

{
  await openStart("idle", "Phone stand");
  const answers = [];
  answer = (message) => new Promise((resolve) => { answers.push(async () => resolve(await helper.read(message))); });
  await set(`binary_sensor.${previewPrefix}_enclosure_door`, "on");
  const open = { ...hass.states };
  await set(`binary_sensor.${previewPrefix}_enclosure_door`, "off");
  assert.equal(answers.length, 2);
  await answers[1]();
  await settle();
  assert.match(dialog(), /door and lid closed/);
  const states = hass.states;
  hass.states = open;
  await answers[0]();
  hass.states = states;
  await settle();
  assert.ok(!/door is open/.test(dialog()), "a late answer about an older state is ignored");
  answer = null;
  await tick();
  await set(`binary_sensor.${previewPrefix}_enclosure_door`, "on");
  assert.match(words($("dialog .start-ready")), /^Printer is ready ?The printer's door is open\. Close it first\. ?I checked/);
  assert.equal(box().checked, false);
  await tick();
  assert.equal(startButton().disabled, false, "a warning does not stop a start");
  // The phone slept while someone else printed: the plan is the same, the plate may not be.
  await set("start_time", "2026-12-30T10:00:00+02:00");
  assert.match(words($("dialog .start-ready")), /Something on the printer has changed/);
  assert.equal(box().checked, false);
  assert.ok(startButton().disabled);
  await tick();
  await set("print_status", "running");
  assert.match(dialog(), /It cannot start now ?A print is running\./);
  assert.ok(!box());
  assert.ok(startButton().disabled);
  await forced("the plan is blocked");
  assert.equal(title(), "Start print", "another print is not this start");
  pass("the plan follows the door and the printer, and a blocked plan starts nothing");
}

{
  await openStart("ready", "Phone stand");
  assert.match(dialog(), /It cannot start now ?AMS 1 is drying, and this print needs its PETG\./);
  assert.match(words($('dialog [data-filament="1"]')), /No tray fits\..*PETG ?Tray 3 ?Drying/);
  assert.ok(!$("dialog .start-options"));

  await openStart("idle", "Phone stand");
  answer = async () => { throw { code: "file_missing", message: "This file is no longer in Home Assistant." }; };
  await set("print_status", "failed");
  assert.match(dialog(), /This file is no longer in Home Assistant\./);
  assert.ok(startButton().disabled);
  answer = null;
  await click("Try again");
  assert.ok(!/no longer in Home Assistant/.test(dialog()));
  await tick();
  assert.equal(startButton().disabled, false);
  assert.deepEqual(calls, []);
  pass("a block and a plan that cannot be read say why, and both can be got over");
}

await openStart("track-switch", "Phone stand", () => helper.set(`sensor.${previewPrefix}_print_status`, "finish"));
assert.match(words($('dialog [data-filament="1"]')), /AMS 1 and AMS 2 feed this nozzle\. Choose a tray\. ?Left nozzle ?AMS 1 ?PLA ?Tray 1/);
assert.equal($$("dialog .tray-choice").length, 8);
assert.deepEqual($$("dialog .source-title").map(words), ["AMS 1", "AMS 2"]);
await press(choice(tray(2, 3)));
assert.deepEqual(chosen(), [tray(2, 3)]);
assert.match(words($('dialog [data-filament="1"]')), /AMS 2, tray 3 has another color than the print was sliced for\./);
await openStart("external-spools", "Phone stand");
assert.match(words($('dialog [data-filament="1"]')), /The external spool feeds this nozzle\. Choose a tray\. ?Left nozzle ?PETG ?External/);
assert.match(words($('dialog [data-filament="1"]')), /does not know how much is left in the left external spool/);
pass("trays of several sources are grouped, and an external spool is a choice of its own");

// Print again and the main view --------------------------------------------------------
await mount("idle", () => helper.set(`sensor.${previewPrefix}_task_name`, "Something else"));
card.records.overview = null;
await settle();
await click("Print again", "ha-card");
assert.equal(title(), "Prints");
assert.match(dialog(), /“Something else” is not among the saved prints\. Choose another one\./);
await close();
await click("Prints", "nav");
assert.ok(!/not among the saved prints/.test(dialog()));
pass("Print again leads to the list when the file is not there");

await mount("wrong-trays");
assert.match(words($(".notices")), /^Check “Desk organizer” now ?The printer uses other trays than you chose\. Stop the print and check the trays\. ?Dismiss$/);
await click("Dismiss", ".notices");
assert.ok(!$(".notices"));
await mount("wrong-trays");
await set("start_time", new Date(Date.now() + 60_000).toISOString());
assert.ok(!$(".notices"), "the next print, started at the printer, has nothing to do with it");
pass("wrong trays are told while the print still runs");

// A file with several plates -----------------------------------------------------------
{
  const lid = "data:image/svg+xml,lid";
  const both = async (message) => {
    const result = structuredClone(await helper.read({ ...message, plate: 1 }));
    if (message.type.endsWith("/plan")) {
      return { ...result, print: { ...result.print, plate: message.plate, plate_name: message.plate === 2 ? "Lid" : null } };
    }
    const { prints } = result;
    prints.splice(prints.findIndex(({ path }) => path === STAND) + 1, 0,
      { ...prints.find(({ path }) => path === STAND), plate: 2, plate_name: "Lid", picture: lid });
    return result;
  };
  await mount("idle");
  answer = both;
  await press($('[data-nav="prints"]'));
  await press($$("dialog .print-tile").find((button) => /Phone stand ?Lid/.test(words(button))));
  assert.match(words($("dialog .start-summary")), /^Phone stand ?Lid ?2 h/, "the last look before the start says which plate");
  await click("Cancel");
  await press($$("dialog .print-tile").find((button) => /Phone stand ?Plate 1/.test(words(button))));
  assert.match(words($("dialog .start-summary")), /^Phone stand ?Plate 1 ?2 h/);
  await tick();
  // The other plate is started from another phone.
  await start("uploading", { start_id: "s9", path: STAND, plate: 2, title: "Phone stand", progress: 5 });
  assert.equal(title(), "Start print", "this page is about plate 1");
  assert.match(dialog(), /Another print is being started/);
  await close();
  assert.equal($(".hero-art img").getAttribute("src"), lid);
  assert.equal(words($(".hero-task")), "Phone stand, Lid");
  await press($(".hero-art"));
  assert.equal($("dialog img").getAttribute("src"), lid);
  assert.equal(words($("dialog .preview-dialog > .family-hint")), "Phone stand, Lid");
  await close();
  await press($('[data-nav="prints"]'));
  assert.match(words($("dialog .modal-content .family-navigation-row")), /^Starting Phone stand, Lid/);
  await press($("dialog .modal-content .family-navigation-row"));
  assert.equal(title(), "Starting print");
  assert.match(words($("dialog .start-summary")), /^Phone stand ?Lid/);
  assert.equal($("dialog .print-art img").getAttribute("src"), lid);
  pass("a start is about one plate of its file");

  // Afterwards the printer tells only the name, which all plates share.
  /** `after`: how long after the shown print began this start was over, in seconds. */
  const again = async (plate, { state = "started", after = 20, ...more } = {}) => {
    await mount("idle", () => {
      const began = new Date(Math.floor((Date.now() - 2 * 3_600_000) / 60_000) * 60_000);
      helper.set(`sensor.${previewPrefix}_task_name`, "318220-Phone stand");
      helper.set(`sensor.${previewPrefix}_start_time`, began.toISOString());
      helper.start(state, { start_id: "s9", path: STAND, plate, title: "Phone stand", task_name: "318220-Phone stand", ...more });
      helper.set(helperEntity("print_start"), state, { changed_at: new Date(+began + after * 1000).toISOString() });
    });
    answer = both;
    // The list is read again after a lost connection.
    card.hass = { ...card.hass, connected: false };
    await settle();
    card.hass = { ...card.hass, connected: true };
    await settle();
    card.records.overview = null;
    push();
    await settle();
    const name = words($(".hero-task"));
    const facts = words($(".hero-facts"));
    await click("Print again", "ha-card");
    return { name, facts };
  };
  for (const more of [{}, { after: 90 }, { after: 100, state: "unconfirmed", code: "not_confirmed" }, { state: "failed", code: "wrong_trays" }]) {
    const { name, facts } = await again(2, more);
    assert.equal(name, "Phone stand, Lid", JSON.stringify(more));
    assert.match(facts, /blue PETG/);
    assert.equal(title(), "Start print");
    assert.equal($("dialog .print-art img").getAttribute("src"), lid);
  }
  for (const [plate, more, why] of [
    [null, {}, "Bambu Control does not tell the plate"],
    [2, { after: -5 * 3600 }, "the print was started at the printer, hours after the last start from here"],
    [2, { after: 3 * 3600 }, "the start came after the print"],
    [2, { after: -20 }, "another plate was started at the printer soon after the card's own"],
    [2, { state: "failed", code: "printer_refused" }, "the start became no print"],
    [2, { state: "cancelled" }, "the start was cancelled"],
  ]) {
    const { name, facts } = await again(plate, more);
    assert.equal(name, "Phone stand", why);
    assert.doesNotMatch(facts, /PETG/, why);
    assert.equal(title(), "Prints", "nobody knows which plate it was, so someone has to choose");
    assert.match(dialog(), /“Phone stand” has several plates\. Choose one\./);
  }
  pass("Print again never guesses the plate");
}

{
  // Files saved one plate at a time, and one file with two plates. The history names each print it knows.
  const tidy = (size, plate_name, plate = 1, path = `cache/${size}-Desk tidy_${plate_name}.gcode.3mf`) => ({
    path, title: "Desk tidy", plate_name, plate, saved_at: new Date().toISOString(), size, seconds: 3600, grams: 20,
    filaments: [{ filament: 1, type: "PLA", color: "#C12E1F", grams: 20, nozzle: "left" }],
    plate_type: null, plate_type_name: null, objects: 1, picture: null, problem: null,
  });
  const box = (plate) => ({ ...tidy(300300, null, plate, "cache/300300-Box.gcode.3mf"), title: "Box" });
  await mount("idle", () => helper.set(`sensor.${previewPrefix}_task_name`, "Desk tidy_Lid"));
  answer = async () => ({ prints: [tidy(100100, "Tray"), tidy(200200, "Lid"), box(1), box(2)], timelapses: [], skipped: 0 });
  await card.library.load();
  await settle();
  await click("Details", "header");
  $$("dialog .family-disclosure-toggle").find((toggle) => words(toggle).startsWith("Print job")).click();
  await settle();
  assert.match(dialog(), /Task ?Desk tidy, Lid/);
  await click("Print historyTime and electricity cost of each print");
  const began = Date.now() - 2 * 3_600_000;
  const session = (task, start, end = start + 3_600_000) => ({ task, start, end, status: "finished", open: false, partialStart: false, partialEnd: false });
  await start("started", { start_id: "s9", path: "cache/300300-Box.gcode.3mf", plate: 2, title: "Box", task_name: "300300-Box" });
  helper.set(helperEntity("print_start"), "started", { changed_at: new Date(began + 25_000).toISOString() });
  push();
  card.records.history = { ...card.records.history, sessions: [
    session("Desk tidy_Tray", began - 90 * 3_600_000), session("Desk tidy_Lid", began - 60 * 3_600_000),
    session("300300-Box", began - 30 * 3_600_000), session("300300-Box", began - 95_000, began - 50_000), session("300300-Box", began),
  ] };
  await settle();
  assert.deepEqual($$("dialog .print-record .family-control-copy strong").map(words), ["Box, Plate 2", "Box", "Box", "Desk tidy, Lid", "Desk tidy, Tray"],
    "only the print that began with the start has its plate, not the wrong one stopped just before");
  await close();
  simulate(hass, previewPrefix, controlId, "scenario", "running");
  push();
  await settle();
  await click("Stop print", "ha-card");
  assert.match(dialog(), /“Desk tidy, Lid” will be cancelled/);
  pass("history, Details and the questions say which plate it was, where that is known");
}

{
  // An update has begun and ended. Of all the sensors only Bambu Control's own shows it.
  let updating = true;
  await mount("idle");
  answer = async (message) => {
    const result = structuredClone(await helper.read(message));
    return updating && message.type.endsWith("/plan")
      ? { ...result, blocked: [{ code: "printer_busy", message: "The printer is installing an update. Wait until it is done." }] }
      : result;
  };
  await set(helperEntity("control"), "ready", { blocked: ["printer_busy"] });
  await press($('[data-nav="prints"]'));
  await press(tile("Phone stand"));
  assert.match(dialog(), /It cannot start now ?The printer is installing an update\./);
  const plans = () => reads.filter((read) => read === "plan").length;
  push();
  await settle();
  assert.equal(plans(), 1, "nothing to ask again");
  updating = false;
  await set(helperEntity("control"), "ready", { blocked: [] });
  assert.equal(plans(), 2);
  assert.ok(!/installing/.test(dialog()));
  answer = null;
  pass("a page that waits for the printer looks again once Bambu Control names no block any more");
}

{
  // A refusal belongs to the page it was given on.
  await openStart("idle", "Phone stand");
  await tick();
  mode = "The door was opened";
  await click("Start print");
  assert.match(dialog(), /The door was opened/);
  await close();
  await press($('[data-nav="prints"]'));
  await press(tile("Bracket"));
  assert.doesNotMatch(dialog(), /The door was opened/);
  assert.ok(!$("dialog .feedback"));
  pass("the page of another print starts without the old refusal");
}

// Without permission to start, or without Bambu Control ----------------------------------
await openPrints("idle", () => {}, { show_controls: false });
assert.ok(!/sliced for a high-flow/.test(dialog()));
await press(tile("Phone stand"));
assert.equal(title(), "Saved print");
assert.match(dialog(), /Phone stand ?2 h ?42 g of filament.*Blue PETG, 42 g ?Left nozzle$/);
assert.ok(!named("Start print") && !box() && !$("dialog .tray-choice"));
assert.deepEqual(reads.filter((read) => read === "plan"), []);
card.startPanel.send();
await settle();
assert.deepEqual(calls, []);
await openPrints("idle", () => helper.set(helperEntity("control"), "ready", { supports: ["load_filament"] }));
await press(tile("Phone stand"));
assert.equal(title(), "Saved print");
pass("a card without controls, or a Bambu Control that cannot start, only shows the prints");

await openPrints("idle", () => helper.set(helperEntity("control"), "untested_version"));
assert.match(dialog(), /No print can start now ?Bambu Control does not know this version of the Bambu Lab integration yet/);
await press(tile("Phone stand"));
assert.match(dialog(), /It cannot start now/);
assert.ok(startButton().disabled);
assert.deepEqual(calls, []);
await openStart("lan-off", "Phone stand");
assert.match(dialog(), /It cannot start now ?Turn on Developer LAN mode on the printer\./);
assert.ok(startButton().disabled);
pass("a Bambu Control that is not ready says why, once");

await mount("no-helper");
assert.ok(!$('[data-nav="prints"]') && !named("Print again", "ha-card"));
assert.deepEqual([reads, calls], [[], []]);
pass("without Bambu Control there are no saved prints and nothing is asked");

card.remove();
await win.happyDOM.close();
process.exit(0);
