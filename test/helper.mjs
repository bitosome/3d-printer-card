// The built card with a pretend printer and a pretend Bambu Control: the overview's states, answers and starts.
import assert from "node:assert/strict";
import { Window } from "happy-dom";
const win = new Window({ url: "http://localhost/" });
for (const key of ["window", "document", "Document", "DocumentFragment", "customElements", "HTMLElement", "HTMLDialogElement", "HTMLTemplateElement", "SVGElement", "Element", "Node", "ShadowRoot", "Event", "CustomEvent", "MouseEvent", "KeyboardEvent", "CSSStyleSheet", "getComputedStyle", "location"]) {
  try { if (win[key] !== undefined) globalThis[key] = win[key]; } catch { /* read-only in Node */ }
}
globalThis.requestAnimationFrame = (callback) => setTimeout(() => callback(Date.now()), 0);

const { hass, cardConfig, helper, helperEntity, previewPrefix, applyScenario } = await import("../preview/states.js");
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
const nav = () => $$("[data-nav]").map((button) => words(button)).join();
const set = (id, state, attributes) => helper.set(id, state, attributes);
const pass = (name) => console.log(`PASS: ${name}`);

// The last print ------------------------------------------------------------------
await mount("ready");
assert.equal(chip(), "Ready");
assert.equal(words($(".family-subtitle")), "Local connection");
assert.match(words($(".hero")), /^Last print finished (yesterday|at \d+:\d\d [AP]M) ?Phone stand ?2 h ?42 g ?blue PETG ?≈ €\s?0\.\d\d/);
assert.ok(!$(".hero.on"), "nothing runs, so nothing glows");
assert.equal(nav(), "Prints,Control,Filament,Details");
assert.match(words($(".maintenance")), /^2 maintenance reminders ?Threaded rods/);
assert.ok(!$(".notices"), "a reminder is not a problem");
assert.match(words($('[data-nozzle="left"]')), /Drying, 3 h 32 min left/);
await click("Print again");
assert.equal(title(), "Start print");
assert.match(words($("dialog")), /Phone stand/);
await close();
await click("All prints");
assert.equal(title(), "Prints");
assert.match(words($("dialog")), /Cable clip x12.*Print history/);
$$("dialog .print-tile").find((row) => words(row).startsWith("Bracket")).click();
await settle();
assert.equal(title(), "Start print");
assert.match(words($("dialog")), /Bracket/);
assert.deepEqual(calls, [], "looking at a print starts nothing");
pass("the idle card shows the last print, and Print again only opens the start page");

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
assert.equal(chip(), "Failed");
assert.match(words($(".hero")), /^Last print stopped (at|yesterday)/);
assert.ok($(".hero.on"));
assert.ok(named("Print again"));
pass("a fresh failure stays visible");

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
  await click("All prints");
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

// While printing --------------------------------------------------------------------
await mount("printing");
assert.equal(chip(), "Printing");
assert.match(words($(".hero-ready")), /^Ready (tomorrow )?at /);
assert.match(words($(".hero-meta")), /^Layer 78 of 210 ?84\.2 g/);
assert.deepEqual($$(".job-controls button").map((button) => words(button)), ["Pause", "Stop", "Standard", "Skip a part"]);
assert.ok(!named("Print again"));
assert.deepEqual(reads, [], "the list is not read during a print");
await click("Print speed: Standard");
assert.equal(title(), "Print speed");
await click("Sport 124%", "dialog");
assert.deepEqual(calls, [["select", "select_option", { entity_id: `select.workshop_${previewPrefix}_printing_speed`, option: "sport" }]]);
await close();
assert.ok(named("Print speed: Sport"));
await click("Skip a part");
assert.equal(title(), "Skip objects");
pass("the running print has its controls in one tile, each with a page of its own");

// Errors ----------------------------------------------------------------------------
await mount("error");
{
  const notice = $(".notices .family-notice");
  assert.equal(notice.dataset.tone, "error");
  assert.match(words(notice), /^Print paused ?The build plate is not the one this print was sliced for\. ?Ignore and continue ?Continue print$/);
  // Going on asks, also when nobody has to stand at the printer.
  await click("Ignore and continue", ".notices");
  assert.equal(title(), "Ignore and continue?");
  assert.match(words($("dialog")), /not the one this print was sliced for\. The print goes on although this is not solved\./);
  await click("Cancel", "dialog");
  await click("Continue print", ".notices");
  assert.equal(title(), "Has someone checked the printer?");
  assert.match(words($("dialog")), /someone has looked at the printer/);
  await click("Cancel", "dialog");
  assert.deepEqual(calls, []);
  assert.ok($$(".notices button").every((button) => button.getAttribute("aria-haspopup") === "dialog"));

  // The tile's own Resume does the same as the answer above it, so it asks the same.
  assert.equal(named("Resume").getAttribute("aria-haspopup"), "dialog");
  await click("Resume");
  assert.equal(title(), "Has someone checked the printer?");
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

await mount("error");
{
  mode = "silent";
  await click("Continue print", ".notices");
  await click("Continue print", "dialog");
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

await mount("error", {}, () => helper.report("0C00_0001", null, []));
assert.match(words($(".notices")), /reports error 0C00_0001\. Check the printer display.*Details/);
pass("an error without text or answers still shows its code");

await mount("error", { show_controls: false });
assert.match(words($(".notices")), /build plate is not the one.*Details$/);
assert.ok(!named("Ignore and continue"));
assert.ok(!$(".job-controls"));
await mount("ready", { show_controls: false });
assert.ok(!named("Print again"));
assert.ok(named("All prints"));
assert.equal(nav(), "Prints,Filament,Details");
pass("a card without controls only shows");

// Starting ----------------------------------------------------------------------------
await mount("starting");
assert.equal(chip(), "Starting");
assert.match(words($(".hero")), /^Starting a print ?Cable clip x12 ?Sending the file, 62% ?Cancel$/);
assert.equal($(".hero .progress-meter").getAttribute("aria-valuenow"), "62");
assert.ok(!$(".hero.on"), "nothing in the printer moves yet");
assert.ok(!$(".job-controls"));
await click("Cancel the start");
assert.deepEqual(calls, [["bambu_control", "cancel_start", { device_id: PRINTER_DEVICE, start_id: "start-demo" }]]);
assert.equal(chip(), "Ready");
assert.match(words($(".hero")), /^Last print/);

await mount("starting");
helper.start("starting", { progress: null });
push();
await settle();
assert.match(words($(".hero")), /Waiting for the printer to begin$/);
assert.ok(!named("Cancel the start"), "the printer has been told");
set(`sensor.${previewPrefix}_task_name`, "Cable clip x12");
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

// Without Bambu Control ---------------------------------------------------------------
await mount("no-helper");
assert.equal(nav(), "Control,Filament,Details");
assert.deepEqual($$(".job-controls button").map((button) => words(button)), ["Pause", "Stop", "Standard", "Skip a part"]);
assert.deepEqual(reads, []);
await mount("jam", {}, () => applyScenario("no-helper"));
assert.match(words($(".notices")), /Please pull out the filament.*Details$/);
pass("without Bambu Control the card works as before");

// Other printers ----------------------------------------------------------------------
await mount("one-nozzle");
assert.equal($$("[data-nozzle]").length, 1);
assert.match(words($("[data-nozzle]")), /^Nozzle ?28°C ?Heating off ?AMS 1/);
await mount("external-spools");
assert.match(words($('[data-nozzle="left"]')), /External spool ?blue Generic PETG\. ?PETG$/);
assert.match(words($('[data-nozzle="right"]')), /ASA · 64%$/);
await mount("track-switch");
assert.match(words($('[data-nozzle="left"]')), /From AMS 1, tray 1$/);
assert.match(words($('[data-nozzle="right"]')), /Nothing loaded$/);
assert.equal($$(".nozzle:not([data-nozzle])").length, 2);
pass("one nozzle, external spools and a track switch all have their place");

card.remove();
await win.happyDOM.close();
