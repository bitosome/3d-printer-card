// What the pages about saved prints show, and the command that starts one. No printer is contacted.
import assert from "node:assert/strict";
import { hass, cardConfig, helper, previewPrefix, applyScenario } from "../preview/states.js";
import { PRINTER_DEVICE } from "../preview/printer-sim.js";
import { fetchPrints } from "../test-build/bambu-control.js";
import { resolvePrinter } from "../test-build/model.js";
import {
  ALL, OTHER, TIMELAPSES, became, findPrints, findTimelapses, fittingTrays, formatGrams, hasBegun, planKey, planWarnings,
  isCalibration, plateLabel, printFilters, printNamed, runsWrong, shortProblem, startOutcome, startPrintCommand, startStep,
} from "../test-build/prints.js";

const original = hass.states;
const resolve = () => resolvePrinter(hass.states, cardConfig, hass);
const scenario = (name) => { hass.states = original; applyScenario(name); return resolve(); };
const tray = (ams, slot) => `sensor.${previewPrefix}_ams_${ams}_tray_${slot}`;
const check = async (name, run) => { await run(); console.log(`PASS: ${name}`); };
const print = (title, types, more = {}) => ({
  path: `cache/1-${title}.gcode.3mf`, plate: 1, title, plate_name: null, problem: null,
  filaments: types.map((type, index) => ({ filament: index + 1, type, color: null, grams: 5, nozzle: "left" })), ...more,
});
const labels = (list) => printFilters({ timelapses: [], skipped: 0, ...list }).map(({ label }) => label);
const titles = (list) => list.map(({ title }) => title);

await check("the filter offers what the list holds, and nothing when there is nothing to choose", () => {
  assert.deepEqual(labels({ prints: [] }), []);
  assert.deepEqual(labels({ prints: [print("A", ["PLA"])] }), []);
  assert.deepEqual(labels({ prints: [print("A", ["PLA"])], timelapses: [{ id: "x" }] }), ["All", "Timelapses"]);
  assert.deepEqual(labels({ prints: [print("A", ["PLA"]), print("B", ["PETG", "PETG"]), print("C", ["PETG"])] }), ["All", "PETG", "PLA"]);
  const many = [print("A", ["PETG"]), print("B", ["PETG", "PLA"]), print("C", ["PLA"]), print("D", ["ASA"]), print("E", ["TPU"])];
  assert.deepEqual(labels({ prints: many, timelapses: [{ id: "x" }] }), ["All", "PETG", "PLA", "Other", "Timelapses"]);
  assert.deepEqual(titles(findPrints(many, "", OTHER)), ["D", "E"]);
  assert.deepEqual(titles(findPrints(many, "", "material:PLA")), ["B", "C"]);
  assert.equal(findPrints(many, "", ALL).length, 5);
  assert.equal(printFilters({ prints: many, timelapses: [{ id: "x" }] }).at(-1).value, TIMELAPSES);
});

await check("the search knows names, plates and materials, in any order and without accents", () => {
  const prints = [print("SKÅDIS mount", ["PETG"]), print("Plant pot", ["PLA"], { plate_name: "Large lid" }), print("Mount", ["PLA"])];
  assert.deepEqual(titles(findPrints(prints, "skadis", ALL)), ["SKÅDIS mount"]);
  assert.deepEqual(titles(findPrints(prints, "  Mount  pla ", ALL)), ["Mount"]);
  assert.deepEqual(titles(findPrints(prints, "lid", ALL)), ["Plant pot"]);
  assert.deepEqual(titles(findPrints(prints, "gcode", ALL)), [], "the file's name is not shown, so it does not match");
  assert.deepEqual(titles(findPrints(prints, "mount", "material:PLA")), ["Mount"]);
  assert.deepEqual(titles(findTimelapses([{ title: "Phone stand" }, { title: "Bracket" }], "STAND")), ["Phone stand"]);
});

await check("a plate has its name, or its number where the file has several", () => {
  const first = print("Box", ["PLA"]);
  const second = print("Box", ["PLA"], { plate: 2 });
  assert.equal(plateLabel(first, [first]), "");
  assert.equal(plateLabel(second, [first, second]), "Plate 2");
  assert.equal(plateLabel({ ...second, plate_name: "Lid" }, [first, second]), "Lid");
  assert.equal(formatGrams(29.89, {}), "30 g");
  assert.equal(formatGrams(0.4, {}), "<1 g");
});

await check("a name finds the very file first, then one of that name, then of that title", () => {
  const named = (list, task) => printNamed(list, task)?.path ?? null;
  const file = (path, title) => print(title, ["PLA"], { path });
  const small = file("cache/111111-Box.gcode.3mf", "Box");
  const large = file("cache/222222-Box.gcode.3mf", "Box");
  const box = file("cache/333333-lid.gcode.3mf", "Box");
  assert.equal(named([large, small], "111111-Box"), small.path, "an older file of the same name");
  assert.equal(named([large, small], "Box"), large.path, "the newest without a number");
  assert.equal(named([box, small], "Box"), small.path, "a file's name counts more than another file's title");
  assert.equal(named([box], "box"), box.path);
  assert.equal(named([large], "111111-Box"), null, "that file is gone");
  assert.equal(named([file("cache/444444-A B.gcode.3mf", "A: B")], "A: B"), "cache/444444-A B.gcode.3mf");
  assert.equal(named([large], " "), null);
  assert.ok(isCalibration("auto_cali_for_user_param"));
  assert.ok(!isCalibration("Calibration cube"));
});

await check("the names of a list are read once, however many rows ask for one", () => {
  let read = 0;
  const prints = Array.from({ length: 300 }, (_, index) => {
    const path = `cache/${100_000 + index}-Part ${index}.gcode.3mf`;
    return Object.defineProperty(print(`Part ${index}`, ["PLA"]), "path", { get: () => { read++; return path; } });
  });
  for (let row = 0; row < 200; row++) assert.equal(printNamed(prints, `Part ${row}`), prints[row]);
  assert.equal(printNamed(prints, "Not here"), null);
  assert.ok(read <= 2 * prints.length, `${read} names read`);
  assert.equal(printNamed(prints.slice(5), "Part 1"), null, "another list has other names");
});

await check("a tile says only why a file never fits, in one sentence", () => {
  const problem = (code, message) => shortProblem(print("A", ["PLA"], { problem: { code, message } }));
  assert.equal(problem("nozzle_size", "Sliced for 0.6 mm nozzles. The left nozzle is 0.4 mm."), "Sliced for 0.6 mm nozzles.");
  assert.equal(problem("other_printer_model", "Sliced for another printer"), "Sliced for another printer");
  assert.equal(problem("not_ready", "The printer is offline."), "");
  assert.equal(shortProblem(print("A", ["PLA"])), "");
});

await check("a chosen tray stays while it fits, and gives way to the suggestion when it does not", () => {
  const plan = (fits) => ({ filaments: [{ filament: 1, suggested: "a", trays: [{ entity_id: "a", fits: true }, { entity_id: "b", fits }] }] });
  assert.deepEqual([...fittingTrays(plan(true), new Map())], [[1, "a"]]);
  assert.deepEqual([...fittingTrays(plan(true), new Map([[1, "b"]]))], [[1, "b"]]);
  assert.deepEqual([...fittingTrays(plan(false), new Map([[1, "b"]]))], [[1, "a"]]);
  assert.deepEqual([...fittingTrays({ filaments: [{ filament: 1, suggested: null, trays: [{ entity_id: "b", fits: false }] }] }, new Map([[1, "b"]]))], []);
});

await check("a warning about a tray follows the chosen tray", () => {
  const color = { code: "color_differs", message: "Tray 1 has another color." };
  const low = { code: "low_filament", message: "Tray 2 is nearly empty." };
  const door = { code: "door_open", message: "The door is open." };
  const together = { code: "low_filament", message: "Tray 1 is not enough for both." };
  const plan = {
    filaments: [{ filament: 1, suggested: "a", trays: [{ entity_id: "a", fits: true, warnings: [color] }, { entity_id: "b", fits: true, warnings: [low] }] }],
    warnings: [color, together, door],
  };
  assert.deepEqual(planWarnings(plan, new Map([[1, "a"]])), { trays: new Map([[1, [color]]]), other: [together, door] });
  assert.deepEqual(planWarnings(plan, new Map([[1, "b"]])), { trays: new Map([[1, [low]]]), other: [door] });
  // Two filaments on one tray: Bambu Control has looked at each alone, and at both together only for its own suggestion.
  const shared = (entity_id, remain) => ({ entity_id, fits: true, ams: 1, tray: 2, remain, warnings: [] });
  const two = (remain, grams) => ({
    filaments: [1, 2].map((filament) => ({ filament, grams: grams[filament - 1], suggested: `s${filament}`,
      trays: [{ entity_id: `s${filament}`, fits: true, warnings: [] }, shared("c", remain)] })),
    warnings: [],
  });
  const both = new Map([[1, "c"], [2, "c"]]);
  assert.deepEqual(planWarnings(two(8, [50, 40.4]), both).other, [{
    code: "low_filament", message: "AMS 1 tray 2 has 8% left, about 80 g if it was a 1 kg spool. These filaments need 90 g together." }]);
  assert.deepEqual(planWarnings(two(8, [40, 40]), both).other, [], "enough");
  assert.deepEqual(planWarnings(two(null, [500, 700]), both).other, [], "the tray itself says that nobody knows");
  assert.deepEqual(planWarnings(two(8, [50, null]), both).other, []);
  assert.deepEqual(planWarnings(two(8, [50, 40]), new Map([[1, "s1"], [2, "c"]])).other, []);
  const chosen = two(8, [50, 40]);
  chosen.filaments.forEach((item) => { item.suggested = "c"; });
  chosen.warnings = [together];
  assert.deepEqual(planWarnings(chosen, both).other, [together], "told once");
  const nearly = two(8, [90, 40]);
  nearly.filaments[0].trays[1].warnings = [low];
  assert.deepEqual(planWarnings(nearly, both).other, [], "already told for one of them");
  // A Bambu Control that names no warnings per tray.
  const plain = { ...plan, filaments: [{ ...plan.filaments[0], trays: [{ entity_id: "a", fits: true }, { entity_id: "b", fits: true }] }] };
  assert.deepEqual(planWarnings(plain, new Map([[1, "a"]])).other, plan.warnings);
  assert.deepEqual(planWarnings(plain, new Map([[1, "b"]])).other, [door]);
});

await check("the plan is asked for again when the printer, a tray or a door changes, and not for a temperature", () => {
  scenario("idle");
  const key = () => planKey(resolve());
  let last = key();
  const changes = (name, id, state, attributes) => {
    helper.set(id, state, attributes);
    const next = key();
    assert.notEqual(next, last, name);
    last = next;
  };
  const own = (domain, key) => `${domain}.${previewPrefix}_${key}`;
  helper.set(own("sensor", "bed_temperature"), "54");
  helper.set(own("sensor", "left_nozzle_temperature"), "120");
  assert.equal(key(), last);
  changes("door", own("binary_sensor", "enclosure_door"), "on");
  changes("another spool", tray(1, 2), "Bambu PETG HF", { type: "PETG" });
  changes("an empty tray", tray(1, 3), "?", { empty: true, type: null, color: null });
  changes("drying", own("binary_sensor", "ams_2_drying"), "on");
  changes("a print", own("sensor", "print_status"), "running");
  helper.set(own("sensor", "print_status"), "finish");
  last = key();
  changes("another print that has come and gone", own("sensor", "start_time"), "2026-12-30T10:00:00+02:00");
});

await check("the start command carries every choice, and is proven by a new start of this file", async () => {
  const printer = scenario("idle");
  const [, stand] = (await fetchPrints(hass, printer.helper)).prints;
  let allowed = false;
  const command = startPrintCommand(printer, stand, {
    trays: new Map([[1, tray(1, 3)]]), bedLeveling: "auto", flowCalibration: "off", timelapse: false, plateIsEmpty: true,
  }, () => allowed);
  assert.deepEqual([command.domain, command.service, command.data], ["bambu_control", "start_print", {
    device_id: PRINTER_DEVICE, path: stand.path, plate: 1, trays: { 1: tray(1, 3) },
    bed_leveling: "auto", flow_calibration: "off", timelapse: false, plate_is_empty: true,
  }]);
  assert.equal(command.allowed(printer), false, "the page has the last word");
  allowed = true;
  assert.equal(command.allowed(printer), true);
  assert.equal(command.confirmed(resolve()), false);
  helper.start("checking", { start_id: "s1", path: "cache/other.gcode.3mf" });
  assert.equal(command.confirmed(resolve()), false, "someone else's start");
  helper.start("checking", { start_id: "s2", path: stand.path });
  assert.equal(command.confirmed(resolve()), true, "a Bambu Control that does not tell the plate");
  helper.start("checking", { start_id: "s3", path: stand.path, plate: 2 });
  assert.equal(command.confirmed(resolve()), false, "another plate of this file");
  helper.start("checking", { start_id: "s4", path: stand.path, plate: 1 });
  assert.equal(command.confirmed(resolve()), true);
  assert.equal(startPrintCommand(scenario("no-helper"), stand, { trays: new Map() }, () => true), null);
});

await check("each step of a start and each end has its words", () => {
  const start = (state, more = {}) => ({ state, id: "s", path: "p", title: "Box", taskName: "", progress: null, code: "", message: "", changedAt: null, ...more });
  assert.deepEqual(startStep(start("checking"), {}), { text: "Checking the printer", value: 0 });
  assert.deepEqual(startStep(start("uploading", { progress: 62 }), {}), { text: "Sending the file, 62%", value: 62 });
  assert.deepEqual(startStep(start("starting"), {}), { text: "Waiting for the printer to begin", value: 100 });
  assert.equal(startOutcome(start("started")), null);
  assert.equal(startOutcome(start("cancelled")), null);
  assert.deepEqual(startOutcome(start("cancelled", { message: "Home Assistant stopped it." })), { title: "“Box” did not start", message: "Home Assistant stopped it.", tone: "warning" });
  assert.equal(startOutcome(start("failed")).title, "“Box” did not start");
  assert.equal(startOutcome(start("unconfirmed")).title, "“Box” may not have started");
  assert.equal(startOutcome(start("failed", { code: "wrong_trays", message: "Stop the print." })).title, "Check “Box” now");
  assert.ok(runsWrong(start("unconfirmed", { code: "trays_unknown" })));
  assert.ok(!runsWrong(start("failed", { code: "upload_failed" })));
});

await check("a start became the print that ran when Bambu Control told how it went", () => {
  const told = Date.parse("2026-12-30T10:00:40Z");
  const was = (state, begun, ended, code = "") => became({ state, code, taskName: "1-Box", changedAt: told }, "1-Box", told + begun * 1000,
    ended === undefined ? undefined : ended === null ? null : told + ended * 1000);
  for (const [state, code] of [["started"], ["failed", "wrong_trays"], ["unconfirmed", "trays_unknown"]]) {
    for (const begun of [-100, -40, -2]) assert.ok(was(state, begun, null, code), `${state}, began ${-begun} s before`);
    for (const begun of [20, 30, 70]) assert.ok(!was(state, begun, null, code), `${state}: it ran already, so this one is another plate`);
    assert.ok(!was(state, -240, null, code));
  }
  // Here the printer may still begin.
  for (const state of ["starting", "unconfirmed"]) {
    assert.ok(was(state, 30));
    assert.ok(!was(state, 70));
  }
  assert.ok(was("started", -10, 40));
  assert.ok(!was("started", -105, -60), "it had ended by then: the print before");
  assert.ok(!was("cancelled", -10) && !was("failed", -10, null, "upload_failed"));
  assert.ok(!became({ state: "started", taskName: "1-Box", changedAt: told }, "2-Box", told));
  assert.ok(!became({ state: "started", taskName: "1-Box", changedAt: told }, "1-Box", null));
});

await check("a print has begun when the start says so, or the printer does while it is being started", () => {
  const begun = (name, state, more) => { scenario(name); helper.start(state, { start_id: "s", path: "p", ...more }); return hasBegun(resolve()); };
  assert.equal(begun("idle", "uploading"), false);
  assert.equal(begun("idle", "starting"), false);
  assert.equal(begun("printing", "starting"), true);
  assert.equal(begun("idle", "started"), true);
  assert.equal(begun("idle", "unconfirmed"), false);
  assert.equal(begun("printing", "failed", { code: "wrong_trays" }), true);
  assert.equal(begun("printing", "failed", { code: "upload_failed" }), false);
});
