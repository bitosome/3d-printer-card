// The built card against a pretend printer: every command passes through the recorder below.
import assert from "node:assert/strict";
import { Window } from "happy-dom";
const win = new Window({ url: "http://localhost/" });
for (const key of ["window", "document", "Document", "DocumentFragment", "customElements", "HTMLElement", "HTMLDialogElement", "HTMLTemplateElement", "SVGElement", "Element", "Node", "ShadowRoot", "Event", "CustomEvent", "MouseEvent", "KeyboardEvent", "CSSStyleSheet", "getComputedStyle", "location"]) {
  try { if (win[key] !== undefined) globalThis[key] = win[key]; } catch { /* read-only in Node */ }
}
globalThis.requestAnimationFrame = (callback) => setTimeout(() => callback(Date.now()), 0);
win.loadCardHelpers = async () => ({ createCardElement: async () => document.createElement("div") });

const { hass, cardConfig, controlId, previewPrefix, applyScenario } = await import("../preview/states.js");
const { simulate, PRINTER_DEVICE, AMS_DEVICES } = await import("../preview/printer-sim.js");
await import("../dist/bambu-printer-card.js");

const original = hass.states;
const calls = [];
/** "report": the printer reacts. "silent": accepted, no reaction. Error: refused. Function: custom. */
let mode = "report";
let card;
const push = () => { card.hass = { ...hass, callService, callApi: hass.callApi }; };
async function callService(domain, service, data, target, notifyOnError, returnResponse) {
  calls.push([domain, service, data]);
  assert.equal(target, undefined);
  assert.equal(notifyOnError, false, "failures are shown on the card, not twice");
  const needsResponse = ["extrude_retract", "get_filament_data"].includes(service);
  assert.equal(returnResponse, needsResponse, `${service} response flag`);
  await Promise.resolve();
  if (mode instanceof Error) throw mode;
  if (typeof mode === "function") return mode(domain, service, data);
  if (mode === "silent" && service !== "get_filament_data") return undefined;
  const result = simulate(hass, previewPrefix, controlId, domain, service, data);
  push();
  return result;
}
const settle = async () => { for (let i = 0; i < 4; i++) { await card.updateComplete; await new Promise((resolve) => setTimeout(resolve, 2)); } };
/** Without Bambu Control, as before it existed; helper.mjs covers the card with it. */
const mount = async (scenario = "printing", config = {}) => {
  card?.remove();
  hass.states = original;
  applyScenario(scenario);
  applyScenario("no-helper");
  calls.length = 0;
  mode = "report";
  card = document.createElement("bambu-printer-card");
  card.setConfig({ ...cardConfig, show_camera: false, ...config });
  document.body.append(card);
  push();
  await settle();
};
const $ = (selector) => card.shadowRoot.querySelector(selector);
const $$ = (selector) => [...card.shadowRoot.querySelectorAll(selector)];
const words = (node) => node?.textContent?.replace(/\s+/g, " ").trim() ?? "";
const named = (label, scope = "") => $$(`${scope} button`).find((button) => (button.getAttribute("aria-label") || words(button)) === label);
const click = async (label, scope) => {
  const button = named(label, scope);
  assert.ok(button, `button "${label}" exists in ${words($(scope || "ha-card")).slice(0, 200)}`);
  assert.equal(button.disabled, false, `button "${label}" is enabled`);
  button.click();
  await settle();
};
const open = async (nav) => { $(`[data-nav="${nav}"]`).click(); await settle(); };
const title = () => $("dialog")?.getAttribute("aria-label");
const pass = (name) => console.log(`PASS: ${name}`);

// Job controls --------------------------------------------------------------
await mount();
await click("Stop print");
assert.equal(title(), "Stop print?");
assert.match(words($("dialog")), /“Desk organizer” will be cancelled/);
assert.equal(card.shadowRoot.activeElement, named("Cancel", "dialog"), "Cancel has first focus");
assert.deepEqual(calls, []);
await click("Cancel", "dialog");
assert.equal($("dialog"), null);
assert.deepEqual(calls, []);
await click("Pause");
await click("Pause print", "dialog");
assert.deepEqual(calls, [["button", "press", { entity_id: controlId("button", "pause") }]]);
assert.ok(named("Resume"), "the reported pause swaps the action");
await click("Resume");
assert.deepEqual(calls.at(-1), ["button", "press", { entity_id: controlId("button", "resume") }]);
assert.ok(named("Pause"));
pass("pause and stop ask first, resume does not, and the row follows the printer");

await mount();
await click("Stop print");
hass.states = { ...hass.states, [`sensor.${previewPrefix}_task_name`]: { ...hass.states[`sensor.${previewPrefix}_task_name`], state: "Next print" } };
push(); await settle();
assert.equal(named("Stop print", "dialog").disabled, true, "the open confirmation is for the earlier print");
assert.match(words($("dialog")), /no longer applies/);
assert.deepEqual(calls, []);
pass("a stale confirmation cannot stop the next print");

await mount();
mode = new Error("Printer refused");
await click("Pause"); await click("Pause print", "dialog");
assert.match(words($(".feedback")), /Pause: Printer refused/);
assert.equal(calls.length, 1, "no automatic retry");
await click("Dismiss", ".feedback");
assert.equal($(".feedback"), null);
pass("a refused command is shown once and never retried");

{
  await mount();
  mode = "silent";
  const realTimeout = globalThis.setTimeout;
  let expire;
  globalThis.setTimeout = (callback, ms, ...rest) => ms === 45_000 ? (expire = callback, 0) : realTimeout(callback, ms, ...rest);
  await click("Pause"); await click("Pause print", "dialog");
  globalThis.setTimeout = realTimeout;
  const pause = $$(".job-controls button")[0];
  assert.equal(pause.getAttribute("aria-busy"), "true");
  assert.equal(named("Stop print").disabled, false, "nothing unanswered holds back Stop");
  assert.equal($(".feedback"), null, "an accepted call is not reported as done");
  expire(); await settle();
  assert.match(words($(".feedback")), /has not confirmed this/);
  assert.equal(calls.length, 1);
  hass.states = { ...hass.states, [cardConfig.printer_entity]: { ...hass.states[cardConfig.printer_entity], state: "pause" } };
  push(); await settle();
  assert.equal($(".feedback"), null, "a late confirmation withdraws the warning");
  assert.ok(named("Resume"));
  pass("an accepted command stays pending until the printer reports it, then says it is uncertain");
}

// Problems on the main view ----------------------------------------------------
await mount("jam");
{
  const notices = $$(".notices .family-notice");
  assert.deepEqual(notices.map((node) => node.dataset.tone), ["error"]);
  assert.match(words(notices[0]), /^Print paused ?Please pull out the filament on the spool holder of the left extruder\./);
  assert.match(words($(".maintenance")), /^1 maintenance reminder ?Threaded rods need lubrication now/);
  assert.ok(named("Resume"), "the job controls stay available");
  await click("Details", ".notices");
  assert.match(words($("dialog")), /^.{0,60}Print error ?Error ?Please pull out.*07FE_8003.*HMS messages.*Print job/, "problems come first");
}
await mount("warnings");
{
  const [first, ...others] = $$(".notices .family-notice");
  assert.equal(others.length, 0);
  assert.equal(first.dataset.tone, "warning");
  assert.match(words(first), /Nozzle camera lens is dirty/);
  assert.doesNotMatch(words(first), /more HMS/, "the reminder is counted on its own row");
  assert.match(words($(".maintenance")), /^1 maintenance reminder/);
  await click("Details", ".notices");
  assert.doesNotMatch(words($("dialog")), /Print error/);
  const links = $$("dialog a.data-row");
  assert.deepEqual(links.map((link) => link.getAttribute("href")), [
    "https://wiki.bambulab.com/en/h2/troubleshooting/hmscode/0C00_0100_0002_0017", "https://wiki.bambulab.com/en/hms/home",
  ]);
  assert.ok(links.every((link) => link.target === "_blank" && link.rel === "noopener noreferrer"));
  assert.match(words(links[1]), /^Notice ?Threaded rods.*HMS_0501_0400_0003_0002$/);
}
await mount("paused");
assert.match(words($(".notices")), /Print paused ?The printer gave no reason/);
await mount("question");
assert.equal($$(".notices .family-notice").length, 1);
assert.deepEqual(calls, [], "showing a problem never commands the printer");
pass("problems show the printer's own words, the most serious first, with help links in Details");

// Control page --------------------------------------------------------------
await mount();
await open("control");
assert.equal(title(), "Printer control");
await click("Sport 124%", "dialog");
assert.deepEqual(calls.at(-1), ["select", "select_option", { entity_id: controlId("select", "printing_speed"), option: "sport" }]);
assert.equal(named("Sport 124%", "dialog").getAttribute("aria-pressed"), "true");
await click("Increase Bed target", "dialog");
assert.equal(calls.length, 1, "stepping changes only the draft");
await click("Set bed target to 65", "dialog");
assert.deepEqual(calls.at(-1), ["number", "set_value", { entity_id: controlId("number", "bed_target_temperature"), value: 65 }]);
await click("Turn off left nozzle heating", "dialog");
assert.equal(title(), "Turn off left nozzle heating?");
assert.equal(calls.length, 2, "switching heat off during a print asks first");
await click("Turn off heating", "dialog");
assert.deepEqual(calls.at(-1)[2], { entity_id: controlId("number", "nozzle_target_temperature"), value: 0 });
assert.equal(title(), "Printer control", "confirming returns to the page");
pass("speed and temperatures send one explicit value; lowering heat mid-print asks first");

{
  const slider = $$('dialog input[type="range"]')[0];
  const before = calls.length;
  slider.value = "30"; slider.dispatchEvent(new Event("input", { bubbles: true })); await settle();
  assert.equal(calls.length, before, "dragging sends nothing");
  slider.dispatchEvent(new Event("change", { bubbles: true })); await settle();
  assert.deepEqual(calls.at(-1), ["fan", "set_percentage", { entity_id: controlId("fan", "part_fan"), percentage: 30 }]);
  assert.equal(calls.length, before + 1);
  await click("Heating", "dialog");
  assert.deepEqual(calls.at(-1), ["select", "select_option", { entity_id: controlId("select", "airduct_mode"), option: "heating" }]);
  await click("Prompt sound", "dialog");
  assert.deepEqual(calls.at(-1), ["switch", "turn_on", { entity_id: controlId("switch", "prompt_sound") }]);
  await click("Fire alarm sound", "dialog");
  assert.notEqual(calls.at(-1)[2].entity_id, controlId("button", "buzzer_fire_alarm"));
  await click("Play alarm", "dialog");
  assert.deepEqual(calls.at(-1), ["button", "press", { entity_id: controlId("button", "buzzer_fire_alarm") }]);
  assert.match(words($("dialog .feedback")), /sent to the printer/);
  pass("fans, air path, sounds and the buzzer send one command each");
}

assert.ok($$("dialog .jog-button").every((button) => button.disabled), "no movement during a print");
assert.equal(named("Extrude 10 mm of filament", "dialog").disabled, true);
await mount("idle");
await open("control");
await click("Move left 10 mm", "dialog");
assert.deepEqual(calls.at(-1), ["bambu_lab", "move_axis", { device_id: PRINTER_DEVICE, axis: "X", distance: -10 }]);
await click("50 mm", "dialog");
await click("Move forward 50 mm", "dialog");
assert.deepEqual(calls.at(-1)[2], { device_id: PRINTER_DEVICE, axis: "Y", distance: -50 });
await click("Move bed up 10 mm", "dialog");
assert.deepEqual(calls.at(-1)[2], { device_id: PRINTER_DEVICE, axis: "Z", distance: -10 });
const beforeHome = calls.length;
await click("Home all axes", "dialog");
assert.match(words($("dialog")), /Take any finished print off the plate/);
assert.equal(calls.length, beforeHome);
await click("Home", "dialog");
assert.deepEqual(calls.at(-1)[2], { device_id: PRINTER_DEVICE, axis: "Home" });
mode = () => ({ response: { Success: false, Error: "Nozzle temperature too low" } });
await click("Extrude 10 mm of filament", "dialog");
assert.deepEqual(calls.at(-1), ["bambu_lab", "extrude_retract", { device_id: PRINTER_DEVICE, type: "Extrude" }]);
assert.match(words($("dialog .feedback")), /Extrude 10 mm: Nozzle temperature too low/, "a refusal inside a successful response is an error");
pass("movement works only when idle, bed steps are capped, and Home asks first");

// Skip objects --------------------------------------------------------------
await mount();
await open("control");
await click("Choose objects to skip", "dialog");
const boxes = () => $$('dialog input[type="checkbox"]');
boxes()[0].checked = true; boxes()[0].dispatchEvent(new Event("change", { bubbles: true })); await settle();
boxes()[1].checked = true; boxes()[1].dispatchEvent(new Event("change", { bubbles: true })); await settle();
assert.equal(boxes()[2].disabled, true, "the last object cannot be chosen");
await click("Skip 2 objects", "dialog");
assert.match(words($("dialog")), /DeskOrganizer\.stl, Drawer\.stl will stay unfinished/);
assert.deepEqual(calls, []);
await click("Skip objects", "dialog");
assert.deepEqual(calls, [["bambu_lab", "skip_objects", { device_id: PRINTER_DEVICE, objects: "101,102" }]]);
assert.equal(title(), "Printer control");
assert.equal(named("Choose objects to skip", "dialog"), undefined, "one object left: nothing more to skip");
pass("skipping names the objects, asks, and always leaves one");

// AMS -----------------------------------------------------------------------
await mount("idle");
await open("ams");
$$("dialog .tray")[1].click(); await settle();
assert.equal(title(), "AMS 1 tray 2");
await click("Set filament", "dialog");
assert.deepEqual(calls.at(-1), ["bambu_lab", "get_filament_data", { device_id: PRINTER_DEVICE }]);
const select = $("dialog select");
assert.ok(select, words($("dialog")));
select.value = "GFG99"; select.dispatchEvent(new Event("change", { bubbles: true })); await settle();
named("Back", "dialog").click(); await settle();
assert.match(words($("dialog")), /Discard the filament changes/);
await click("Keep editing", "dialog");
await click("Save", "dialog");
assert.equal(calls.at(-1)[1], "set_filament");
assert.equal(calls.at(-1)[2].tray_info_idx, "GFG99");
assert.equal(title(), "AMS 1 tray 2");
await click("Load", "dialog");
assert.deepEqual(calls.at(-1), ["bambu_lab", "load_filament", { entity_id: `sensor.${previewPrefix}_ams_1_tray_2` }]);
assert.equal(named("Load", "dialog").disabled, true, "the change now runs on the printer");
assert.match(words($("dialog")), /Wait for the filament change: heating nozzle/);
pass("a tray loads and an untagged spool gets its filament set");

await mount("idle");
await open("ams");
$$("dialog .tray")[0].click(); await settle();
assert.equal(named("Set filament", "dialog"), undefined, "a tagged spool describes itself");
await click("Unload", "dialog");
assert.deepEqual(calls.at(-1), ["bambu_lab", "unload_filament", { device_id: AMS_DEVICES[0] }]);
await mount("idle");
await open("ams");
await click("Dry filament in AMS 2", "dialog");
assert.equal(title(), "Dry filament · AMS 2");
await click("Increase Drying temperature", "dialog");
assert.match(words($("dialog")), /Hotter than advised/);
await click("Decrease Drying temperature", "dialog");
await click("Turn spools while drying", "dialog");
await click("Start drying", "dialog");
assert.deepEqual(calls, [["bambu_lab", "start_filament_drying", { device_id: AMS_DEVICES[1], temp: 55, duration: 8, rotate_tray: true }]]);
await click("Stop drying AMS 2", "dialog");
assert.deepEqual(calls.at(-1), ["bambu_lab", "stop_filament_drying", { device_id: AMS_DEVICES[1] }]);
await mount();
await open("ams");
await click("Dry filament in AMS 1", "dialog");
assert.match(words($("dialog")), /a print or another task is running/);
assert.equal(named("Start drying", "dialog").disabled, true);
pass("unload and drying target the right AMS, and a blocked AMS says why");

// Printer question, read-only modes -----------------------------------------
await mount("question");
assert.match(words($(".notices")), /Is filament coming out of the nozzle/);
await click("Yes, it is out", ".notices");
assert.deepEqual(calls, [["button", "press", { entity_id: controlId("button", "filament_loaded") }]]);
assert.doesNotMatch(words($(".notices")), /coming out/);
await mount("lan-off");
assert.equal($(".job-controls"), null);
await open("control");
assert.match(words($("dialog")), /Turn on Developer LAN mode/);
assert.equal($("dialog .jog"), null);
assert.ok(named("Chamber light", "dialog"), "lights work without that mode");
await mount("printing", { show_controls: false });
assert.equal($('[data-nav="control"]'), null);
assert.equal($(".job-controls"), null);
let info;
card.addEventListener("hass-more-info", (event) => { info = event.detail.entityId; });
await open("ams");
assert.equal(named("Dry filament in AMS 2", "dialog"), undefined);
$$("dialog .tray")[0].click(); await settle();
assert.equal(info, `sensor.${previewPrefix}_ams_1_tray_1`);
assert.deepEqual(calls, []);
pass("without commands the card explains itself, and show_controls: false keeps it read-only");

// Review findings -----------------------------------------------------------
const set = async (id, state, attributes = {}) => {
  hass.states = { ...hass.states, [id]: { ...hass.states[id], state, attributes: { ...hass.states[id].attributes, ...attributes } } };
  push(); await settle();
};
await mount();
await open("control");
await click("Turn off left nozzle heating", "dialog");
await click("Cancel", "dialog");
const nozzleField = () => $('dialog input[aria-label^="Left nozzle target"], dialog input[aria-label^="Right nozzle target"]');
assert.equal(nozzleField().value, "220", "cancelling leaves the field alone");
await click("Increase Left nozzle target", "dialog");
assert.equal(nozzleField().value, "225");
await set(controlId("sensor", "active_nozzle"), "right");
assert.equal(nozzleField().value, "220", "a draft for one nozzle never becomes the other's");
assert.deepEqual(calls, []);
pass("temperature drafts follow what the user confirmed and the nozzle they meant");

{
  await mount();
  await open("control");
  mode = "silent";
  const realTimeout = globalThis.setTimeout;
  let expire;
  globalThis.setTimeout = (callback, ms, ...rest) => ms === 20_000 ? (expire = callback, 0) : realTimeout(callback, ms, ...rest);
  const slider = () => $$('dialog input[type="range"]')[0];
  slider().value = "30"; slider().dispatchEvent(new Event("change", { bubbles: true })); await settle();
  globalThis.setTimeout = realTimeout;
  assert.equal(slider().value, "30", "the chosen speed shows while it is on its way");
  assert.equal(slider().disabled, false, "the slider keeps keyboard focus");
  expire(); await settle();
  assert.equal(slider().value, "80", "then the fan's real speed");
  // A drag away and back fires only input events, never change.
  const drag = async (value) => { slider().value = value; slider().dispatchEvent(new Event("input", { bubbles: true })); await settle(); };
  const fan = controlId("fan", "part_fan");
  await drag("30"); await drag("80");
  await set(fan, "on", { percentage: 20 });
  assert.equal(slider().value, "20");
  await drag("50");
  slider().dispatchEvent(new Event("pointerup", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 130)); await settle();
  assert.equal(slider().value, "20", "released without a change");
  assert.equal(calls.length, 1);
  pass("a fan slider never keeps a speed the fan does not have");
}

{
  await mount("idle");
  const nozzle = controlId("number", "nozzle_target_temperature");
  await set(nozzle, "428", { unit_of_measurement: "°F", min: 32, max: 608 });
  await open("control");
  const type = async (value) => { nozzleField().value = value; nozzleField().dispatchEvent(new Event("input", { bubbles: true })); push(); await settle(); };
  for (const [typed, shown] of [["3", "3"], ["39", "39"], ["392", "392"]]) { await type(typed); assert.equal(nozzleField().value, shown); }
  await type("427");
  assert.equal(nozzleField().value, "427", "one degree away is still a change");
  await type("395");
  mode = async (domain, service, data) => { await set(data.entity_id, "395.6"); };
  await click("Set left nozzle target to 395", "dialog");
  assert.equal(calls.at(-1)[2].value, 395);
  assert.equal(nozzleField().value, "396");
  assert.equal(named("Set left nozzle target to 396", "dialog").disabled, true, "sent and reported: no longer a draft");
  await type("900");
  mode = "silent";
  await click("Set left nozzle target to 900", "dialog");
  assert.equal(calls.at(-1)[2].value, 608, "an entry beyond the range is limited when sent");
  pass("Fahrenheit targets can be typed, set and confirmed");
}

await mount("idle");
await set(`sensor.${previewPrefix}_ams_1_tray_2`, "?", { name: "?", type: "?", empty: false, unknown: true, nozzle_temp_min: 0, nozzle_temp_max: 0, filament_id: "" });
await open("ams");
$$("dialog .tray")[1].click(); await settle();
assert.match(words($("dialog")), /Unknown filament/);
assert.match(words($("dialog")), /Set the filament first/);
assert.equal(named("Load", "dialog").disabled, true);
assert.equal(named("Set filament", "dialog").disabled, false);
pass("an unidentified spool offers Set filament");

await mount("idle");
mode = "silent";
await open("ams");
$$("dialog .tray")[1].click(); await settle();
await click("Load", "dialog");
assert.equal(named("Loading…", "dialog").getAttribute("aria-busy"), "true");
named("Back", "dialog").click(); await settle();
$$("dialog .tray")[2].click(); await settle();
assert.equal(named("Loading…", "dialog"), undefined, "the other tray is not loading");
assert.equal(named("Load", "dialog").disabled, true);
pass("only the spool being changed shows progress");

await mount("lan-off");
await open("ams");
assert.doesNotMatch(words($("dialog")), /Tap a tray to load/);
$$("dialog .tray")[1].click(); await settle();
assert.match(words($("dialog")), /Turn on Developer LAN mode/);
const registry = hass.entities;
hass.entities = undefined;
await mount();
await open("control");
assert.match(words($("dialog")), /not linked to a printer device/);
assert.doesNotMatch(words($("dialog")), /Developer LAN mode/);
hass.entities = registry;
pass("missing commands name the real reason");
card.remove();
process.exit(0);
