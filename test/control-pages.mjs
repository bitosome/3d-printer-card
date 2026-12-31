// The Control and Filament pages of the built card with a pretend Bambu Control. Every command passes the recorder below.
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
/** "report": the printer reacts. "silent": accepted, no reaction. */
let mode = "report";
let card;
const push = () => { card.hass = { ...hass, callService, callWS: helper.read }; };
async function callService(domain, service, data) {
  calls.push([domain, service, data]);
  await Promise.resolve();
  if (mode === "silent") return undefined;
  const result = domain === "bambu_control" ? { response: helper.call(service, data) }
    : simulate(hass, previewPrefix, controlId, domain, service, data);
  push();
  return result;
}
const settle = async (rounds = 6) => { for (let i = 0; i < rounds; i++) { await card.updateComplete; await new Promise((resolve) => setTimeout(resolve, 2)); } };
const mount = async (scenario, page, prepare = () => {}, config = {}) => {
  card?.remove();
  hass.states = original;
  applyScenario(scenario);
  prepare();
  calls.length = 0;
  mode = "report";
  card = document.createElement("bambu-printer-card");
  card.setConfig({ ...cardConfig, show_camera: false, ...config });
  document.body.append(card);
  push();
  await settle();
  $(`[data-nav="${page}"]`).click();
  await settle();
};
const $ = (selector) => card.shadowRoot.querySelector(selector);
const $$ = (selector) => [...card.shadowRoot.querySelectorAll(selector)];
const words = (node) => node?.textContent?.replace(/\s+/g, " ").trim() ?? "";
const dialog = () => words($("dialog"));
const title = () => $("dialog")?.getAttribute("aria-label");
const named = (label) => $$("dialog button").find((button) => (button.getAttribute("aria-label") || words(button)) === label);
const click = async (label) => {
  const button = named(label);
  assert.ok(button, `button "${label}" exists in ${dialog().slice(0, 400)}`);
  assert.equal(button.disabled || button.getAttribute("aria-disabled") === "true", false, `button "${label}" is enabled`);
  button.click();
  await settle();
};
const preset = async (index) => { $$("dialog .heat-presets button")[index].click(); await settle(); };
const tick = async (label, on = true) => {
  const box = $$("dialog .family-check").find((row) => words(row).startsWith(label)).querySelector("input");
  assert.equal(box.disabled, false, `box "${label}" is enabled`);
  box.checked = on;
  box.dispatchEvent(new Event("change", { bubbles: true }));
  await settle();
};
const set = async (id, state, attributes) => { helper.set(id, state, attributes); push(); await settle(); };
const sensor = (key) => `sensor.${previewPrefix}_${key}`;
/** As the printer does it: the number of the Bambu Lab integration reports the target of the nozzle in use. */
const nozzle = async (side) => {
  helper.set(controlId("number", "nozzle_target_temperature"), hass.states[sensor(`${side}_nozzle_target_temperature`)].state);
  await set(controlId("sensor", "active_nozzle"), side);
};
const field = (label) => $(`dialog input[aria-label^="${label} target"]`);
const temperatures = (data) => ["bambu_control", "set_temperatures", { device_id: PRINTER_DEVICE, ...data }];
const pass = (name) => console.log(`PASS: ${name}`);

// Heat -----------------------------------------------------------------------------
await mount("ready", "control");
assert.deepEqual($$("dialog .heat-row strong").map(words), ["Left nozzle", "Right nozzle", "Bed", "Chamber"]);
assert.ok(!named("Set"), "nothing to set yet");
assert.ok(!named("Turn all heating off"), "nothing is on");
await click("Increase Right nozzle target");
assert.equal(field("Right nozzle").value, "170");
await preset(1);
assert.deepEqual(["Left nozzle", "Right nozzle", "Bed"].map((label) => field(label).value), ["245", "170", "70"]);
assert.equal($$("dialog .heat-presets button")[1].getAttribute("aria-pressed"), "true");
await new Promise((resolve) => setTimeout(resolve, 60));
push();
await settle();
assert.deepEqual(calls, [], "drafts never send by themselves");
await click("Set left nozzle to 245 °C, right nozzle to 170 °C, bed to 70 °C");
assert.deepEqual(calls, [temperatures({ left_nozzle: 245, right_nozzle: 170, bed: 70 })], "one command, sent once");
assert.ok(!$("dialog .heat-set"), "reported, so no longer a draft");
assert.match(words($$("dialog .heat-row")[0]), /Now 28 °C, heating/);
pass("both nozzles, the bed and the chamber are drafts until one Set sends them together");

await mount("ready", "control");
await click("Increase Left nozzle target");
await nozzle("right");
assert.deepEqual([field("Left nozzle").value, field("Right nozzle").value], ["170", ""], "it stays with its nozzle");
assert.match(words($$("dialog .heat-row")[1]), /Off/);
await preset(0);
await click("Set left nozzle to 170 °C, right nozzle to 220 °C, bed to 60 °C");
assert.deepEqual(calls, [temperatures({ left_nozzle: 170, right_nozzle: 220, bed: 60 })]);
await set(helperEntity("control"), "starting");
assert.match(dialog(), /Some commands are off ?Bambu Control is still starting/);
assert.deepEqual($$("dialog .heat-row strong").map(words), ["Right nozzle", "Bed", "Chamber"], "what the Bambu Lab integration can set");
await click("Increase Right nozzle target");
await nozzle("left");
assert.equal(field("Left nozzle").value, "170", "the reported target, not the draft of the other nozzle");
pass("a draft never moves to the other nozzle");

await mount("ready", "control");
await preset(2);
await click("Set left nozzle to 260 °C, bed to 90 °C, chamber to 60 °C");
assert.equal(title(), "Change the temperatures?");
assert.match(dialog(), /left nozzle to 260 °C, bed to 90 °C and chamber to 60 °C.*stays warm until it is turned off/);
await click("Cancel");
assert.deepEqual(calls, []);
assert.equal(field("Chamber").value, "60", "the draft is still there");
await click("Set left nozzle to 260 °C, bed to 90 °C, chamber to 60 °C");
await click("Set temperatures");
assert.deepEqual(calls, [temperatures({ left_nozzle: 260, bed: 90, chamber: 60 })]);
await click("Turn all heating off");
assert.equal(title(), "Turn all heating off?");
assert.equal(calls.length, 1, "All off asks");
await click("Turn all off");
assert.deepEqual(calls.at(-1), temperatures({ left_nozzle: 0, bed: 0, chamber: 0 }));
assert.ok($$("dialog .heat-row").every((row) => /Off/.test(words(row))));
pass("a chamber of 40 °C or more and All off ask first");

await mount("printing", "control");
await click("Decrease Bed target");
await click("Set bed to 55 °C");
assert.equal(title(), "Lower bed target?");
assert.match(dialog(), /A print is in progress/);
assert.deepEqual(calls, []);
await click("Lower to 55 °C");
assert.deepEqual(calls, [temperatures({ bed: 55 })]);
await click("Increase Bed target");
await click("Set bed to 60 °C");
assert.equal(calls.length, 2, "more heat needs no question");
await click("Increase Chamber target");
await click("Set chamber to 40 °C");
await click("Heat the chamber");
assert.match(words($("dialog .feedback")), /Chamber target: This print keeps the chamber cool/, "a refusal is shown in Bambu Control's words");
assert.equal(calls.length, 3, "and never tried again");
assert.equal(field("Chamber").value, "40");
pass("less heat during a print asks, and a refusal stays next to its heater");

await mount("ready", "control");
mode = "silent";
await click("Increase Bed target");
await click("Set bed to 40 °C");
assert.equal(named("Set bed to 40 °C").getAttribute("aria-busy"), "true", "accepted is not done");
await set(sensor("bed_target_temperature"), "40");
assert.ok(!$("dialog .heat-set"));
assert.equal(calls.length, 1);
pass("a target counts once the printer reports it");

// Move ------------------------------------------------------------------------------
await mount("ready", "control");
assert.match(dialog(), /Heat the left nozzle to 170 °C or more to move filament/);
assert.equal(named("Push filament").disabled, true);
const choice = (label) => $$("dialog [role=radio]").find((node) => words(node) === label);
choice("Right").click();
await settle();
assert.deepEqual(calls, [["bambu_control", "select_nozzle", { device_id: PRINTER_DEVICE, nozzle: "right" }]]);
assert.equal(choice("Right").getAttribute("aria-checked"), "true");
await set(sensor("nozzle_temperature"), "200");
await click("Pull back");
assert.deepEqual(calls.at(-1), ["bambu_lab", "extrude_retract", { device_id: PRINTER_DEVICE, type: "Retract" }]);
choice("50 mm").click();
await settle();
assert.match(words($("dialog .jog-z")), /10 mm at most/);
await click("Move bed down 10 mm");
assert.equal(calls.at(-1)[2].distance, 10);
await mount("printing", "control");
assert.equal(choice("Right").disabled, true);
assert.match(dialog(), /Available when no print is running/);
await mount("starting", "control");
assert.match(dialog(), /Wait: a print is being started/);
assert.ok($$("dialog .jog-button").every((button) => button.disabled));
await mount("one-nozzle", "control");
assert.ok(!dialog().includes("Nozzle in use"));
pass("the nozzle in use, the jog pad and the filament buttons follow the printer's state");

{
  // A choice the printer carries out at once: the arrow keys only look at the options, Space or Enter takes one.
  const live = controlId("select", "live_view_camera");
  const liveView = () => {
    hass.states = { ...hass.states, [live]: { entity_id: live, state: "chamber", attributes: { options: ["chamber", "nozzle"] } } };
    hass.entities = { ...hass.entities, [live]: { device_id: PRINTER_DEVICE, platform: "bambu_lab", translation_key: "liveview_camera" } };
  };
  for (const [name, path, from, to, sent] of [
    ["Nozzle in use", [], "Left", "Right", ["bambu_control", "select_nozzle", { device_id: PRINTER_DEVICE, nozzle: "right" }]],
    ["Air path", ["Fans, sound and camera"], "Cooling", "Heating", ["select", "select_option", { entity_id: controlId("select", "airduct_mode"), option: "heating" }]],
    ["Live view camera", ["Fans, sound and camera"], "Chamber", "Nozzle", ["select", "select_option", { entity_id: live, option: "nozzle" }]],
  ]) {
    await mount("ready", "control", liveView);
    for (const label of path) await click(label);
    const option = (label) => $$(`dialog [role=radiogroup][aria-label="${name}"] [role=radio]`).find((node) => words(node) === label);
    const focused = () => words(card.shadowRoot.activeElement);
    option(from).focus();
    for (const [key, next] of [["ArrowRight", to], ["ArrowDown", from], ["ArrowLeft", to]]) {
      card.shadowRoot.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
      await settle();
      assert.equal(focused(), next, `${name}: ${key} moves the focus`);
      assert.equal(option(from).getAttribute("aria-checked"), "true", `${name}: and chooses nothing`);
    }
    assert.deepEqual(calls, [], `${name}: an arrow key sends nothing`);
    card.shadowRoot.activeElement.click();
    await settle();
    assert.deepEqual(calls, [sent], `${name}: a press sends it once`);
  }
  // The step is only for this page, so there an arrow key chooses.
  await mount("ready", "control");
  choice("10").focus();
  choice("10").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
  await settle();
  assert.equal(choice("50 mm").getAttribute("aria-checked"), "true");
  assert.deepEqual(calls, []);
  pass("an arrow key never sends a command: Nozzle in use, Air path and Live view wait for a press");
}

// Calibrate ---------------------------------------------------------------------------
await mount("ready", "control");
await click("Calibrate");
assert.equal(title(), "Calibrate");
assert.equal(named("Start calibration").disabled, true);
assert.match(dialog(), /Choose what to calibrate/);
await tick("Bed levelling");
await tick("Nozzle offset");
assert.equal(named("Start calibration").disabled, true, "not without the plate");
assert.match(dialog(), /Look at the plate, then tick the box/);
await tick("The build plate");
await tick("The build plate", false);
assert.equal(named("Start calibration").disabled, true);
await tick("The build plate");
assert.deepEqual(calls, []);
await click("Start calibration");
assert.deepEqual(calls, [["bambu_control", "calibrate", { device_id: PRINTER_DEVICE, bed_leveling: true, nozzle_offset: true, plate_is_empty: true }]]);
assert.equal(title(), "Control");
await click("Calibrate");
assert.ok($$("dialog .family-check input").every((box) => box.disabled && !box.checked), "the next one starts from nothing");
assert.match(dialog(), /Available when the calibration is done/);
await mount("idle", "control");
await click("Calibrate");
assert.match(dialog(), /High-temperature bed ?Unload the filament from both nozzles first/);
await tick("Bed levelling");
await tick("The build plate");
helper.set(sensor("print_status"), "running");
push(); await settle();
helper.set(sensor("print_status"), "finish");
push(); await settle();
assert.ok(!$$("dialog .family-check input").at(-1).checked, "a print ran in between, so the plate is not known to be empty");
assert.deepEqual(calls.length, 0);
await mount("ready", "control", () => helper.set(helperEntity("control"), "ready", { supports: ["bed_temperature"] }));
assert.ok(!named("Calibrate"), "not offered when Bambu Control does not list it");
pass("a calibration starts only with a choice and the empty plate confirmed for this moment");

// The keyboard ----------------------------------------------------------------------------
{
  const focused = () => card.shadowRoot.activeElement;
  await mount("ready", "control");
  await click("Increase Bed target");
  const button = named("Set bed to 40 °C");
  button.focus();
  mode = "silent";
  button.click();
  await settle();
  assert.equal(focused(), button, "the pending button keeps the focus");
  assert.equal(button.disabled, false);
  assert.equal(button.getAttribute("aria-disabled"), "true");
  button.click();
  await settle();
  assert.equal(calls.length, 1, "and takes no second press");
  helper.set(sensor("bed_target_temperature"), "40");
  push();
  await settle();
  assert.ok(!named("Set bed to 40 °C"));
  assert.equal(focused()?.id, "heat-heading", "the button is gone, so the keyboard goes on from its section");
  await mount("printing", "control");
  $$(".job-controls button").find((item) => item.getAttribute("aria-label") === "Print speed: Standard").click();
  await settle();
  const sport = $$("dialog button").find((item) => words(item).startsWith("Sport"));
  sport.focus();
  mode = "silent";
  sport.click();
  await settle();
  assert.equal(focused(), sport);
  assert.equal(sport.getAttribute("aria-busy"), "true");
  assert.equal($$("dialog button").find((item) => words(item).startsWith("Standard")).disabled, true, "one speed at a time");
  pass("a command keeps the keyboard where it is");
}

// Filament ----------------------------------------------------------------------------
const feed = (key) => $(`dialog [data-feed="${key}"]`);
await mount("ready", "ams");
assert.equal(title(), "Filament");
assert.match(words(feed("left")), /^Left nozzle ?From AMS 1 · 45 °C · 32% humidity ?Nothing loaded ?AMS 1 gives and takes no filament while it dries\. ?Red PLA ?97% left ?Load/);
assert.match(words(feed("left")), /Drying ?45 °C, 3 h 32 min left ?Stop drying/);
assert.match(words(feed("right")), /^Right nozzle ?From AMS 2 · 24 °C · 26% humidity ?Nothing loaded/);
assert.match(words(feed("right")), /Not drying ?Cannot dry: there is not enough power ?Dry$/, "the AMS says why, the card does not guess");
assert.equal(named("Load AMS 1 tray 1").disabled, true);
assert.equal(named("Dry filament in AMS 2").disabled, true);
await click("Load AMS 2 tray 3");
assert.equal(title(), "Load Orange PETG?");
assert.match(dialog(), /The right nozzle heats up, and the filament from AMS 2 tray 3 goes in\. It takes a few minutes\./);
assert.deepEqual(calls, [], "loading asks");
await click("Load");
assert.deepEqual(calls, [["bambu_control", "load_filament", { device_id: PRINTER_DEVICE, tray: sensor("ams_2_tray_3") }]]);
assert.equal(title(), "Filament");
assert.match(dialog(), /Load and unload: wait for the filament change: heating nozzle/);
assert.equal(named("Load AMS 2 tray 1").disabled, true);
await click("Stop drying AMS 1");
assert.equal(calls.at(-1)[1], "stop_filament_drying");
pass("each nozzle shows its own AMS, loading asks, and what is refused has its reason");

await mount("idle", "ams");
const loaded = $$("dialog .spool-row.loaded");
assert.equal(loaded.length, 1);
assert.match(words(loaded[0]), /^Red PLA ?In the nozzle · 97% left ?Unload$/);
await click("Load AMS 1 tray 3");
assert.match(dialog(), /Red PLA from AMS 1 tray 1 comes out first/);
await click("Cancel");
await click("Unload AMS 1 tray 1");
assert.equal(title(), "Unload the left nozzle?");
assert.match(dialog(), /Red PLA goes back to AMS 1 tray 1/);
await click("Unload");
assert.deepEqual(calls, [["bambu_control", "unload_filament", { device_id: PRINTER_DEVICE, nozzle: "left" }]]);
// The right nozzle's own filament is unloaded from the right one.
await mount("idle", "ams", () => {
  helper.set(controlId("sensor", "right_extruder_tray"), "Bambu PLA Basic", { ams_index: 1, tray_index: 1 });
  helper.set(sensor("ams_2_tray_2"), "Bambu PLA Basic", { in_extruder: true });
});
await click("Unload AMS 2 tray 2");
await click("Unload");
assert.deepEqual(calls, [["bambu_control", "unload_filament", { device_id: PRINTER_DEVICE, nozzle: "right" }]]);
pass("the loaded filament is marked and goes out of the nozzle it is in");

await mount("external-spools", "ams");
assert.match(words(feed("left")), /^Left nozzle ?Nothing loaded ?Blue PETG ?External spool · Amount unknown ?Load$/);
assert.match(words(feed("right")), /Black ASA ?External spool · 64% left ?Load$/);
await click("Load Left external spool");
assert.match(dialog(), /The left nozzle heats up, and the filament from the left external spool goes in\. It takes a few minutes\. Someone has to be at the printer and feed it in/);
await click("Load");
assert.deepEqual(calls[0][2], { device_id: PRINTER_DEVICE, tray: sensor("externalspool_external_spool") });
await mount("external-spools", "ams", () => helper.set(sensor("externalspool_external_spool"), "Generic PETG", { in_extruder: true }));
await click("Unload Left external spool");
assert.match(dialog(), /Someone has to be at the printer and pull it out/);
await click("Unload");
assert.equal(calls[0][2].nozzle, "left");
pass("an external spool says that someone has to feed it or pull it out");

await mount("track-switch", "ams", () => helper.set(sensor("print_status"), "finish"));
assert.deepEqual($$("dialog .feed h3").map(words), ["Left nozzle", "Right nozzle", "AMS 1 · Track switch", "AMS 2 · Track switch"]);
assert.match(words(feed("left")), /Loaded from AMS 1, tray 1/);
assert.match(words(feed("ams-2")), /does not say which nozzle this feeds/);
assert.equal(named("Load AMS 2 tray 1").disabled, true);
assert.equal(named("Unload AMS 1 tray 1").disabled, false);
await mount("ready", "ams", () => helper.set(controlId("sensor", "ams_2_connected_nozzle"), "unavailable"));
assert.deepEqual($$("dialog .feed h3").map(words), ["Left nozzle", "Right nozzle", "AMS 2"]);
assert.match(words(feed("ams-2")), /^AMS 2 ?Nozzle unknown/);
await mount("one-nozzle", "ams");
assert.deepEqual($$("dialog .feed h3").map(words), ["Nozzle"]);
await mount("question", "ams");
assert.match(dialog(), /Is filament coming out of the nozzle/);
await mount("ready", "ams", () => {}, { show_controls: false });
assert.ok(!$$("dialog button").some((button) => /Load|Unload|Dry$|Stop drying/.test(words(button))));
assert.match(words(feed("left")), /45 °C, 3 h 32 min left$/);
assert.deepEqual(calls, [], "showing filament commands nothing");
pass("a track switch, an unknown nozzle, one nozzle and a card without controls all have their tiles");

// What loading does to the filament that is in the nozzle now, and what 0% means.
const page = async (scenario, name, prepare) => {
  await mount(scenario, "ams", prepare);
  $$("dialog .spool-open").find((button) => button.getAttribute("aria-label").startsWith(name)).click();
  await settle();
};
await page("idle", "AMS 1 tray 2");
assert.match(dialog(), /Loading heats the nozzle and swaps out the filament that is in it now\. It takes a few minutes\./);
await page("idle", "AMS 2 tray 1");
assert.match(dialog(), /Loading heats the nozzle\. It takes a few minutes\./, "nothing is in the right nozzle");
await mount("idle", "ams");
assert.doesNotMatch(dialog(), /empty tray/);
await mount("idle", "ams", () => helper.set(sensor("ams_2_tray_1"), hass.states[sensor("ams_2_tray_1")].state, { remain: 0, remain_enabled: true }));
assert.match(dialog(), /The AMS estimates how much is left\. 0% does not mean that the tray is empty\./);
pass("loading says what happens to the filament in the nozzle, and 0% is not empty");

card.remove();
await win.happyDOM.close();
process.exit(0);
