// Heating, filament, nozzle and calibration commands with Bambu Control, as pure data. Nothing is sent.
import assert from "node:assert/strict";
import { hass, cardConfig, controlId, helperEntity, previewPrefix, applyScenario } from "../preview/states.js";
import { AMS_DEVICES, PRINTER_DEVICE } from "../preview/printer-sim.js";
import * as c from "../test-build/commands.js";
import * as h from "../test-build/heat.js";
import { resolvePrinter } from "../test-build/model.js";

const original = hass.states;
const resolve = () => resolvePrinter(hass.states, cardConfig, hass);
const scenario = (...names) => { hass.states = original; names.forEach(applyScenario); return resolve(); };
const set = (id, state, attributes = {}) => {
  hass.states = { ...hass.states, [id]: { ...hass.states[id], state: String(state), attributes: { ...hass.states[id]?.attributes, ...attributes } } };
  return resolve();
};
const sensor = (key) => `sensor.${previewPrefix}_${key}`;
const zones = (printer) => h.heaters(printer).map(({ zone }) => zone);
const row = (printer, zone) => h.heaters(printer).find((item) => item.zone === zone);
const drafts = (values) => new Map(Object.entries(values));
const pass = (name) => console.log(`PASS: ${name}`);

// What can be heated ------------------------------------------------------------
{
  const printer = scenario("printing");
  assert.deepEqual(zones(printer), ["left_nozzle", "right_nozzle", "bed", "chamber"]);
  assert.deepEqual(h.heaters(printer).map(({ max }) => max), [350, 350, 120, 65], "Bambu Control's limits");
  assert.deepEqual(zones(scenario("printing", "no-helper")), ["left_nozzle", "bed", "chamber"], "only the active nozzle");
  assert.equal(row(resolve(), "left_nozzle").max, 320);
  assert.deepEqual(zones(scenario("one-nozzle")), ["nozzle", "bed"]);
  scenario("printing");
  assert.deepEqual(zones(set(helperEntity("control"), "untested_version")), ["left_nozzle", "bed", "chamber"], "not ready: as without it");
  scenario("printing");
  const some = set(helperEntity("control"), "ready", { supports: ["bed_temperature"] });
  assert.deepEqual(h.heaters(some).map(({ zone, feature }) => [zone, feature]),
    [["left_nozzle", null], ["bed", "bed_temperature"], ["chamber", null]], "only what it lists");
  pass("each heater goes through Bambu Control when it can, else through the integration's own number");
}

// Steps and limits --------------------------------------------------------------
{
  const printer = scenario("ready");
  const [left, , bed, chamber] = h.heaters(printer);
  assert.deepEqual([h.heatStep(left, 0, 1), h.heatStep(left, 170, -1), h.heatStep(left, 222, 1), h.heatStep(left, 350, 1)], [170, 0, 225, 350]);
  assert.deepEqual([h.heatStep(bed, 0, 1), h.heatStep(bed, 60, 1), h.heatStep(bed, 40, -1)], [40, 65, 0]);
  assert.deepEqual([h.heatStep(chamber, 0, 1), h.heatStep(chamber, 40, -1)], [40, 0]);
  assert.deepEqual([20, 39.6, 80, -5].map((value) => h.heatWithin(chamber, value)), [40, 40, 65, 0], "the chamber heats from 40 °C");
  assert.equal(h.heatWithin(left, 140), 140, "a typed temperature is kept");
  pass("steps skip what heats nothing and stay within the heater's limits");
}

// One command, followed to the reported targets -----------------------------------
{
  const printer = scenario("ready");
  const commands = h.heatCommands(printer, drafts({ left_nozzle: 245, right_nozzle: 200, bed: 70 }));
  assert.equal(commands.length, 1, "Bambu Control carries out one command at a time");
  const [command] = commands;
  assert.deepEqual([command.domain, command.service, command.data],
    ["bambu_control", "set_temperatures", { device_id: PRINTER_DEVICE, left_nozzle: 245, right_nozzle: 200, bed: 70 }]);
  assert.equal(command.allowed(printer), true);
  set(sensor("left_nozzle_target_temperature"), 245);
  assert.equal(command.confirmed(set(sensor("bed_target_temperature"), 70)), false, "the right nozzle is still missing");
  assert.equal(command.confirmed(set(sensor("right_nozzle_target_temperature"), 200)), true);
  assert.equal(command.allowed(set(helperEntity("control"), "offline")), false);

  scenario("ready", "no-helper");
  const plain = h.heatCommands(resolve(), drafts({ left_nozzle: 245, right_nozzle: 200, bed: 70 }));
  assert.deepEqual(plain.map(({ service, data }) => [service, data]), [
    ["set_value", { entity_id: controlId("number", "nozzle_target_temperature"), value: 245 }],
    ["set_value", { entity_id: controlId("number", "bed_target_temperature"), value: 70 }],
  ], "a target for the other nozzle goes nowhere, never to this one");
  assert.equal(plain[0].allowed(set(controlId("sensor", "active_nozzle"), "right")), false);
  pass("all targets go out in one command, and count only when every one of them is reported");
}
{
  scenario("ready");
  for (const key of ["left_nozzle", "right_nozzle", "bed", "chamber"]) set(sensor(`${key}_target_temperature`), 32, { unit_of_measurement: "°F" });
  const printer = resolve();
  assert.deepEqual(h.heaters(printer).map(({ off, max }) => [off, max]), [[32, 662], [32, 662], [32, 248], [32, 149]]);
  const [command] = h.heatCommands(printer, drafts({ left_nozzle: 392, chamber: 60 }));
  assert.deepEqual(command.data, { device_id: PRINTER_DEVICE, left_nozzle: 200, chamber: 40 }, "°C, whatever Home Assistant shows");
  set(sensor("left_nozzle_target_temperature"), 392);
  assert.equal(command.confirmed(set(sensor("chamber_target_temperature"), 104)), true);
  assert.deepEqual(h.allOff(h.heaters(resolve())), drafts({ left_nozzle: 32, chamber: 32 }));
  pass("a Home Assistant in °F sends °C and understands the answer");
}

// Presets ----------------------------------------------------------------------
{
  scenario("ready");
  const printer = set(controlId("sensor", "active_nozzle"), "right");
  const [, petg, asa] = h.HEAT_PRESETS.map((preset) => Object.fromEntries(h.presetTargets(h.heaters(printer), preset)));
  assert.deepEqual(petg, { right_nozzle: 245, bed: 70, chamber: 0 }, "the nozzle in use; the other one stays as it is");
  assert.equal(asa.chamber, 60);
  pass("a preset fills in the nozzle in use, the bed and the chamber");
}

// Questions ----------------------------------------------------------------------
{
  const printer = scenario("printing");
  const ask = (values, everything) => h.heatQuestion(printer, drafts(values), everything);
  assert.equal(ask({ left_nozzle: 230, bed: 65 }), null, "more heat during a print needs no question");
  assert.equal(ask({ bed: 50 }).title, "Lower bed target?");
  assert.match(ask({ bed: 50 }).body, /A print is in progress\. Less heat can make the part come loose and ruin the print/);
  assert.equal(ask({ left_nozzle: 0 }).title, "Turn off left nozzle heating?");
  assert.equal(ask({ left_nozzle: 0 }).destructive, true);
  assert.equal(ask({ chamber: 40 }).title, "Heat the chamber to 40 °C?");
  const both = ask({ left_nozzle: 200, chamber: 45 });
  assert.equal(both.title, "Change the temperatures?");
  assert.match(both.body, /sets the left nozzle to 200 °C and chamber to 45 °C\..*stop filament from flowing.*warm chamber/);
  const all = ask(Object.fromEntries(h.allOff(h.heaters(printer))), true);
  assert.equal(all.title, "Turn all heating off?");
  assert.match(all.body, /^The left nozzle and bed cool down\. A print is in progress/);

  const calibrating = set(`sensor.${previewPrefix}_task_name`, "auto_cali_for_user_param");
  assert.match(h.heatQuestion(calibrating, drafts({ bed: 50 })).body, /A calibration is in progress\. It can fail with less heat\.$/);

  scenario("idle");
  assert.equal(h.heatQuestion(resolve(), drafts({ left_nozzle: 0, bed: 0 })), null, "no print, nothing to ruin");
  assert.ok(h.heatQuestion(resolve(), drafts({ left_nozzle: 0, bed: 0 }), true), "All off always asks");
  assert.ok(h.heatQuestion(resolve(), drafts({ chamber: 45 })));
  // Without Bambu Control only the active nozzle can be set; the other one must not be taken for off.
  scenario("idle");
  applyScenario("no-helper");
  const hot = set(`sensor.${previewPrefix}_right_nozzle_target_temperature`, "220");
  const alone = h.heatQuestion(hot, drafts({ left_nozzle: 0, bed: 0 }), true);
  assert.match(alone.body, /^The left nozzle and bed cool down\. The right nozzle stays at 220 °C\. Turn it off at the printer, or here once it is the active nozzle\.$/);
  assert.doesNotMatch(h.heatQuestion(hot, drafts({ bed: 0 })) ?.body ?? "", /stays at/, "only All off promises everything");
  pass("less heat during a print, a warm chamber and All off are questions");
}

// Filament ------------------------------------------------------------------------
{
  const printer = scenario("idle");
  const [loaded, second] = printer.ams[0].trays;
  const load = c.loadCommand(printer, second, "x");
  assert.deepEqual([load.domain, load.service, load.data], ["bambu_control", "load_filament", { device_id: PRINTER_DEVICE, tray: second.id }]);
  const unload = c.unloadCommand(printer, loaded, "x");
  assert.deepEqual([unload.service, unload.data], ["unload_filament", { device_id: PRINTER_DEVICE, nozzle: "left" }]);
  assert.equal(load.allowed(printer) && unload.allowed(printer), true);
  assert.equal(load.allowed(set(controlId("sensor", "filament_change_status"), "cutting_filament")), false);
  scenario("idle");
  // The nozzle's own filament goes back into AMS 1, so AMS 1 must not be drying.
  const drying = set(`binary_sensor.${previewPrefix}_ams_1_drying`, "on");
  assert.match(c.loadProblem(drying, drying.ams[0].trays[1]), /AMS 1 gives and takes no filament while it dries/);
  assert.match(c.unloadProblem(drying, drying.ams[0].trays[0]), /while it dries/);
  assert.equal(load.allowed(drying), false);
  assert.equal(c.loadProblem(drying, drying.ams[1].trays[0]), null, "the other AMS is free");
  pass("Bambu Control loads by tray and unloads by nozzle, never from or into a drying AMS");
}
{
  scenario("external-spools");
  const [left] = resolve().external;
  assert.equal(left.nozzle, "left");
  assert.equal(c.canLoad(resolve(), left), true);
  const printer = set(left.id, left.name, { in_extruder: true });
  const command = c.unloadCommand(printer, printer.external[0], "x");
  assert.deepEqual([command.domain, command.data], ["bambu_control", { device_id: PRINTER_DEVICE, nozzle: "left" }]);
  assert.equal(command.allowed(printer), true);
  // Without Bambu Control the same press would have reached the right nozzle.
  assert.equal(command.allowed(set(helperEntity("control"), "offline")), false);
  assert.match(c.unloadProblem(resolve(), resolve().external[0]), /would unload the right nozzle instead/);
  pass("the left external spool can be unloaded, but only by its nozzle");
}
{
  scenario("track-switch");
  const printer = set(sensor("print_status"), "finish");
  assert.match(c.loadProblem(printer, printer.ams[1].trays[0]), /does not say which nozzle/);
  assert.deepEqual(c.unloadCommand(printer, printer.ams[0].trays[0], "x").data, { device_id: PRINTER_DEVICE, nozzle: "left" });
  scenario("idle");
  const down = set(helperEntity("control"), "starting");
  assert.deepEqual(c.unloadCommand(down, down.ams[0].trays[0], "x").data, { device_id: AMS_DEVICES[0] }, "as without it");
  pass("behind a track switch filament is unloaded from the nozzle that holds it");
}

// Nozzle and calibration -------------------------------------------------------------
{
  const paused = scenario("paused");
  const command = c.selectNozzleCommand(paused, "right");
  assert.deepEqual(command.data, { device_id: PRINTER_DEVICE, nozzle: "right" });
  assert.equal(command.allowed(paused), true, "also while a print is paused");
  assert.equal(command.allowed(scenario("printing")), false);
  assert.equal(command.allowed(scenario("starting")), false);
  scenario("idle");
  assert.equal(command.confirmed(resolve()), false);
  assert.equal(command.confirmed(set(controlId("sensor", "active_nozzle"), "right")), true);
  assert.equal(c.selectNozzleCommand(scenario("no-helper"), "right"), null);
  pass("the nozzle in use changes only while nothing prints or moves");
}
{
  const idle = scenario("idle");
  assert.equal(c.calibrateCommand(idle, ["bed_leveling"], false), null, "never without the box");
  assert.equal(c.calibrateCommand(idle, [], true), null);
  const command = c.calibrateCommand(idle, ["bed_leveling", "nozzle_offset"], true);
  assert.deepEqual(command.data, { device_id: PRINTER_DEVICE, bed_leveling: true, nozzle_offset: true, plate_is_empty: true });
  assert.equal(command.allowed(idle), true);
  assert.equal(command.confirmed(idle), false);
  assert.equal(command.confirmed(scenario("printing")), true, "the printer runs it as a job");
  assert.equal(command.allowed(resolve()), false);
  const hot = c.calibrateCommand(idle, ["high_temperature_bed"], true);
  assert.equal(hot.allowed(idle), false, "filament in the left nozzle");
  assert.equal(hot.allowed(scenario("ready")), true);
  scenario("ready");
  assert.equal(command.allowed(set(helperEntity("control"), "ready", { supports: ["calibrate_bed_leveling"] })), false);
  pass("a calibration needs an idle printer, an empty plate and, when hot, empty nozzles");
}
