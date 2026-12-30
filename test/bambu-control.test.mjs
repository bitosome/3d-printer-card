// The client of Bambu Control and the nozzle layout, against the synthetic registry and helper. No printer is contacted.
import assert from "node:assert/strict";
import { hass, cardConfig, helper, helperEntity, previewPrefix, applyScenario } from "../preview/states.js";
import { PRINTER_DEVICE } from "../preview/printer-sim.js";
import {
  answerQuestion, cancelStartCommand, fetchPlan, fetchPrints, findHelper, helperCommand, helperReason, supports,
} from "../test-build/bambu-control.js";
import { answerErrorCommand } from "../test-build/commands.js";
import { errorText } from "../test-build/error-text.js";
import { resolvePrinter } from "../test-build/model.js";
import { nozzleLayout } from "../test-build/nozzles.js";

const original = hass.states;
const scenario = (name) => { hass.states = original; applyScenario(name); return resolve(); };
const resolve = (states = hass.states, registry = hass) => resolvePrinter(states, cardConfig, registry);
const patch = (key, state, attributes) => {
  const id = helperEntity(key);
  hass.states = { ...hass.states, [id]: { ...hass.states[id], state, attributes: { ...hass.states[id].attributes, ...attributes } } };
};
let passed = 0;
const check = async (name, run) => { await run(); passed++; console.log(`PASS: ${name}`); };

await check("the helper is found by platform, key and device, whatever its entity ids are", () => {
  const { helper: found } = scenario("printing");
  assert.equal(found.state, "ready");
  assert.equal(found.deviceId, PRINTER_DEVICE);
  assert.deepEqual(found.limits, { nozzle: 350, bed: 120, chamber: 65 });
  assert.equal(found.nozzles.right.flow, "high_flow");
  assert.equal(found.error, null);
  assert.equal(found.start.state, "idle");
  const id = helperEntity("control");
  const renamed = { ...hass, entities: { ...hass.entities, "sensor.renamed": { ...hass.entities[id], entity_id: "sensor.renamed" } } };
  delete renamed.entities[id];
  assert.equal(resolve({ ...hass.states, "sensor.renamed": hass.states[id] }, renamed).helper.state, "ready");
});

await check("no helper, another printer's helper or a foreign platform mean none", () => {
  assert.equal(scenario("no-helper").helper, null);
  scenario("printing");
  assert.equal(findHelper(hass.states, undefined, PRINTER_DEVICE), null);
  assert.equal(findHelper(hass.states, hass, null), null);
  assert.equal(findHelper(hass.states, hass, "device_other"), null);
  const id = helperEntity("control");
  const foreign = { ...hass, entities: { ...hass.entities, [id]: { ...hass.entities[id], platform: "template" } } };
  assert.equal(findHelper(hass.states, foreign, PRINTER_DEVICE), null);
});

await check("a helper that cannot send says why, and offers no command", () => {
  const command = () => helperCommand(resolve(), { id: "x", label: "X", feature: "select_nozzle", service: "select_nozzle", data: { nozzle: "left" }, confirmed: () => false });
  scenario("ready");
  assert.equal(helperReason(resolve().helper), null);
  assert.equal(command().allowed(resolve()), true);
  for (const [state, reason] of [["starting", /still starting/], ["offline", /offline/], ["signing_required", /Developer LAN mode/],
    ["untested_version", /does not know this version/], ["unavailable_integration", /Bambu Lab integration/], ["unavailable", /not running/], ["something_new", /not ready/]]) {
    patch("control", state);
    assert.match(helperReason(resolve().helper), reason);
    assert.equal(command().allowed(resolve()), false, state);
  }
});

await check("only what the helper lists is offered, and a newer version counts as compatible", () => {
  scenario("ready");
  patch("control", "ready", { api_version: 2, supports: ["start_print", "teleport"] });
  const printer = resolve();
  assert.equal(supports(printer, "start_print"), true);
  assert.equal(supports(printer, "answer_error"), false);
  assert.equal(helperCommand(printer, { id: "x", label: "X", feature: "select_nozzle", service: "select_nozzle", confirmed: () => false }), null);
  assert.equal(supports(scenario("no-helper"), "start_print"), false);
});

await check("a command names the printer and waits for its own proof", () => {
  scenario("ready");
  const command = helperCommand(resolve(), {
    id: "temperature.bed", label: "Bed", feature: "bed_temperature", service: "set_temperatures", data: { bed: 60 },
    allowed: () => false, confirmed: () => true,
  });
  assert.equal(command.domain, "bambu_control");
  assert.deepEqual(command.data, { device_id: PRINTER_DEVICE, bed: 60 });
  assert.equal(command.allowed(resolve()), false, "the card's own condition counts too");
});

await check("answers belong to the error they were given to", () => {
  const printer = scenario("error");
  assert.deepEqual(printer.helper.error, {
    code: "0500_8051", message: "The build plate is not the one this print was sliced for.",
    answers: [{ action: "ignore", atPrinter: false }, { action: "resume", atPrinter: true }],
  });
  const [ignore, resume] = printer.helper.error.answers.map((answer) => answerErrorCommand(printer, answer));
  assert.deepEqual(ignore.data, { device_id: PRINTER_DEVICE, code: "0500_8051", action: "ignore" });
  assert.deepEqual(resume.data, { device_id: PRINTER_DEVICE, code: "0500_8051", action: "resume", at_printer: true });
  assert.equal(ignore.allowed(printer), true);
  assert.equal(ignore.confirmed(printer), false);
  const ended = { ...printer, printer: { ...printer.printer, state: "failed" } };
  assert.deepEqual([ignore, resume].map((command) => command.allowed(ended)), [false, false], "no paused print is there to go on");
  patch("printer_error", "0300_8001", { message: null, actions: [{ action: "ignore", at_printer: true }] });
  assert.equal(ignore.allowed(resolve()), false, "the next error needs its own answer");
  patch("printer_error", "none", { actions: [] });
  assert.equal(ignore.confirmed(resolve()), true);
  assert.equal(answerErrorCommand(resolve(), { action: "ignore", atPrinter: true }), null);
});

await check("everything but clearing a message asks first", () => {
  const error = { code: "0500_8051", message: "The plate is wrong.", answers: [] };
  const asks = (action, atPrinter) => answerQuestion(error, { action, atPrinter })?.title ?? null;
  for (const action of ["ignore", "resume", "retry", "done", "dismiss"]) {
    assert.equal(asks(action, true), "Has someone checked the printer?");
  }
  assert.deepEqual(["ignore", "resume", "retry", "done", "dismiss"].map((action) => asks(action, false)),
    ["Ignore and continue?", "Resume?", "Try again?", null, null]);
  assert.match(answerQuestion({ ...error, message: "" }, { action: "retry", atPrinter: false }).body, /^The printer reports error 0500_8051\. /);
});

await check("unknown answers are left out, and an unclear one asks for a look at the printer", () => {
  scenario("error");
  patch("printer_error", "0500_8051", { actions: [{ action: "explode", at_printer: false }, { action: "retry" }, null] });
  assert.deepEqual(resolve().helper.error.answers, [{ action: "retry", atPrinter: true }]);
  patch("printer_error", "unavailable");
  assert.equal(resolve().helper.error, null);
});

await check("a start can be cancelled until the printer hears of it", () => {
  const printer = scenario("starting");
  assert.equal(printer.helper.start.progress, 62);
  const cancel = cancelStartCommand(printer);
  assert.deepEqual(cancel.data, { device_id: PRINTER_DEVICE, start_id: "start-demo" });
  patch("control", "offline");
  assert.equal(cancel.allowed(resolve()), true, "cancelling needs no ready printer");
  assert.equal(cancel.confirmed(resolve()), false);
  patch("print_start", "starting", { progress: null });
  assert.equal(cancel.allowed(resolve()), false);
  assert.equal(cancelStartCommand(resolve()), null);
  patch("print_start", "cancelled");
  assert.equal(cancel.confirmed(resolve()), true);
});

await check("prints and plans are read, and a refusal is one plain sentence", async () => {
  const printer = scenario("failed"); // In "ready" the AMS with the PETG is drying.
  const { prints, timelapses } = await fetchPrints(hass, printer.helper);
  assert.ok(prints.length > 3 && timelapses.length);
  const plan = await fetchPlan(hass, printer.helper, prints[1]);
  assert.equal(plan.filaments[0].suggested, `sensor.${previewPrefix}_ams_1_tray_3`);
  assert.deepEqual(plan.blocked, []);
  await assert.rejects(fetchPlan(hass, printer.helper, { path: "cache/gone.3mf", plate: 1 }), { message: "This print is no longer saved in Home Assistant." });
  await assert.rejects(fetchPrints({ ...hass, callWS: async () => { throw { code: "unknown_command", message: "Unknown command." }; } }, printer.helper), /not running/);
  await assert.rejects(fetchPrints({ ...hass, callWS: undefined }, printer.helper), /not running/);
  assert.equal(errorText({ code: "service_validation_error", message: "Validation error: The printer is offline" }), "The printer is offline.");
  assert.equal(errorText(new Error("Printer refused")), "Printer refused.");
  assert.equal(errorText({ code: "unauthorized", message: "Unauthorized" }), "Your Home Assistant user may not do this.");
  assert.equal(errorText({}), "The request could not be completed.");
});

await check("the simulated start goes through every step, and refuses what the contract refuses", async () => {
  scenario("failed");
  const call = (service, data) => helper.call(service, { device_id: PRINTER_DEVICE, ...data });
  const { prints } = await fetchPrints(hass, resolve().helper);
  const start = { path: prints[1].path, plate: 1, trays: { 1: `sensor.${previewPrefix}_ams_1_tray_3` } };
  assert.throws(() => call("start_print", start), { code: "service_validation_error" });
  assert.throws(() => call("start_print", { ...start, plate_is_empty: true, trays: { 1: `sensor.${previewPrefix}_ams_1_tray_1` } }), { message: /Choose a tray with PETG/ });
  const { start_id: id } = call("start_print", { ...start, plate_is_empty: true });
  assert.equal(resolve().helper.start.state, "checking");
  assert.throws(() => call("start_print", { ...start, plate_is_empty: true }), { message: /being started/ });
  call("cancel_start", { start_id: id });
  assert.equal(resolve().helper.start.state, "cancelled");
});

const names = ({ nozzles, units, spools }) => ({
  nozzles: nozzles.map((nozzle) => [nozzle.label, ...nozzle.units.map((unit) => unit.label), ...nozzle.spools.map((spool) => spool.label)]),
  shared: [...units.map((unit) => unit.label), ...spools.map((spool) => spool.label)],
});
const loaded = ({ loaded: item }) => item && ("unit" in item ? `${item.unit.label}/${item.tray.slot}` : item.spool.label);

await check("each nozzle gets the AMS and spool that feed it", () => {
  const layout = nozzleLayout(scenario("printing"));
  assert.deepEqual(names(layout).nozzles.map((item) => item.slice(0, 2)), [["Left nozzle", "AMS 1"], ["Right nozzle", "AMS 2"]]);
  assert.deepEqual(names(layout).shared, []);
  assert.deepEqual(layout.nozzles.map((nozzle) => [nozzle.heated, nozzle.selected]), [[true, true], [false, false]]);
  assert.equal(loaded(layout.nozzles[0]), "AMS 1/1");
  assert.equal(layout.nozzles[1].loaded, null, "the printer says there is none");
});

await check("one nozzle, no AMS, a track switch and an unknown nozzle each keep every source", () => {
  assert.deepEqual(names(nozzleLayout(scenario("one-nozzle"))).nozzles.map((item) => item.slice(0, 2)), [["Nozzle", "AMS 1"]]);
  assert.deepEqual(names(nozzleLayout(scenario("external-spools"))).nozzles,
    [["Left nozzle", "Left external spool"], ["Right nozzle", "Right external spool"]]);
  const switched = nozzleLayout(scenario("track-switch"));
  assert.deepEqual(names(switched).shared, ["AMS 1", "AMS 2"], "it reaches both nozzles, so it belongs to neither");
  assert.equal(loaded(switched.nozzles[0]), "AMS 1/1", "the nozzle still says where its filament comes from");
  const offline = nozzleLayout(scenario("offline"));
  assert.deepEqual(names(offline).shared.slice(0, 2), ["AMS 1", "AMS 2"]);
  assert.equal(offline.nozzles[0].loaded, undefined, "nothing is claimed about a silent printer");
});

console.log(`\n${passed} Bambu Control checks passed.`);
