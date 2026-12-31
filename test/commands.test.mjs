// Discovery and command rules as pure data. Synthetic states only; nothing is sent.
import assert from "node:assert/strict";
import { resolvePrinter } from "../test-build/model.js";
import * as c from "../test-build/commands.js";
import { hass, cardConfig, controlId, previewPrefix, applyScenario } from "../preview/states.js";
import { AMS_DEVICES, PRINTER_DEVICE, filamentCatalogue } from "../preview/printer-sim.js";

const original = hass.states;
const resolve = (states = hass.states, registry = hass, config = cardConfig) => resolvePrinter(states, config, registry);
/** Without Bambu Control: what the Bambu Lab integration does alone. heat.test.mjs and bambu-control.test.mjs have the rest. */
const scenario = (name) => { hass.states = original; applyScenario(name); applyScenario("no-helper"); return resolve(); };
const patch = (states, id, state, attributes = {}) => ({ ...states, [id]: { ...states[id], state, attributes: { ...states[id]?.attributes, ...attributes } } });
const pass = (name) => console.log(`PASS: ${name}`);

// Discovery -----------------------------------------------------------------
const printing = scenario("printing");
assert.equal(printing.deviceId, PRINTER_DEVICE);
assert.equal(printing.controls.pause.entity_id, controlId("button", "pause"));
assert.equal(printing.controls.nozzleTarget.entity_id, controlId("number", "nozzle_target_temperature"));
assert.deepEqual(printing.controls.fans.map((fan) => fan.label), ["Part cooling", "Left auxiliary", "Exhaust"]);
assert.deepEqual(printing.ams.map((unit) => unit.deviceId), AMS_DEVICES);
assert.equal(printing.ams[1].connectedNozzle.state, "right");
assert.equal(printing.external[0].deviceId, "device_external");
pass("area-prefixed entities and AMS devices are found through the registry");

{
  const without = resolve(hass.states, {});
  assert.equal(without.controls.pause?.entity_id, undefined, "an area-prefixed id is not trusted without the registry");
  assert.equal(without.ams.length, 2);
  assert.equal(without.progress.state, "42");
  assert.equal(c.controlState(without), "missing");
  pass("without a registry the card still reads exact ids and offers no commands");
}
{
  // Another printer whose id ends in the same prefix must never receive this card's commands.
  const other = `button.office_${previewPrefix}_pause`;
  const entities = { ...hass.entities };
  delete entities[controlId("button", "pause")];
  entities[other] = { device_id: "other_printer", platform: "bambu_lab", translation_key: "pause" };
  const found = resolve({ ...hass.states, [other]: { entity_id: other, state: "unknown", attributes: {} } }, { entities, devices: hass.devices });
  assert.equal(found.controls.pause?.entity_id, undefined);
  const exact = `button.${previewPrefix}_pause`;
  entities[exact] = { device_id: "other_printer", platform: "bambu_lab", translation_key: "pause" };
  const exactFound = resolve({ ...hass.states, [exact]: { entity_id: exact, state: "unknown", attributes: {} } }, { entities: { ...entities }, devices: hass.devices });
  assert.equal(exactFound.controls.pause?.entity_id, undefined, "even an exact id is refused when it belongs to another device");
  pass("commands never resolve to another printer");
}
{
  // The integration renamed these; a re-added printer gets the new ids and keeps only the integration's own name.
  const renamed = {
    door: ["binary_sensor", "enclosure_door", "door", "door_open", "on"],
    filament: ["binary_sensor", "extruder_filament_state", "extruder_filament", "extruder_filament_state", "on"],
    firmware: ["binary_sensor", "firmware_update", "firmware", "firmware_update", "off"],
    coolingFan: ["sensor", "cooling_fan_speed", "part_fan_speed", "part_fan_speed", "41"],
    auxFan: ["sensor", "aux_fan_speed", "left_aux_fan_speed", "left_aux_fan_speed", "42"],
    chamberFan: ["sensor", "chamber_fan_speed", "exhaust_fan_speed", "exhaust_fan_speed", "43"],
  };
  const states = { ...hass.states };
  const entities = { ...hass.entities };
  for (const [domain, before, after, key, state] of Object.values(renamed)) {
    for (const id of Object.keys(states)) if (id.startsWith(`${domain}.`) && id.endsWith(`${previewPrefix}_${before}`)) { delete states[id]; delete entities[id]; }
    const id = `${domain}.${previewPrefix}_${after}`;
    states[id] = { entity_id: id, state, attributes: {} };
    entities[id] = { device_id: PRINTER_DEVICE, platform: "bambu_lab", translation_key: key };
  }
  const found = resolve(states, { entities, devices: hass.devices });
  for (const [name, [domain, , after, , state]] of Object.entries(renamed)) {
    assert.equal(found[name]?.entity_id, `${domain}.${previewPrefix}_${after}`, name);
    assert.equal(found[name].state, state, name);
  }
  const old = resolve();
  for (const name of ["door", "firmware", "coolingFan"]) assert.ok(old[name], `${name} is still found under its former id`);
  pass("readings are found after the integration renames them");
}
{
  const renamed = "button.my_pause";
  const entities = { ...hass.entities, [renamed]: hass.entities[controlId("button", "pause")] };
  delete entities[controlId("button", "pause")];
  const states = { ...hass.states, [renamed]: { entity_id: renamed, state: "unknown", attributes: {} } };
  delete states[controlId("button", "pause")];
  assert.equal(resolve(states, { entities, devices: hass.devices }).controls.pause.entity_id, renamed);
  pass("a renamed command entity is found by the integration's own name");
}

{
  // A newer Bambu Lab integration names some sensors otherwise; its own keys for them have not changed.
  const newNames = {
    "binary_sensor.enclosure_door": ["door", "door_open"],
    "binary_sensor.firmware_update": ["firmware", "firmware_update"],
    "binary_sensor.extruder_filament_state": ["extruder_filament", "extruder_filament_state"],
    "sensor.cooling_fan_speed": ["part_fan_speed", "part_fan_speed"],
    "sensor.aux_fan_speed": ["left_aux_fan_speed", "left_aux_fan_speed"],
    "sensor.chamber_fan_speed": ["exhaust_fan_speed", "exhaust_fan_speed"],
  };
  const states = { ...hass.states };
  const entities = { ...hass.entities };
  for (const [old, [suffix, key]] of Object.entries(newNames)) {
    const [domain, name] = old.split(".");
    const id = `${domain}.workshop_${previewPrefix}_${suffix}`;
    states[id] = { ...states[`${domain}.${previewPrefix}_${name}`], entity_id: id };
    delete states[`${domain}.${previewPrefix}_${name}`];
    delete entities[`${domain}.${previewPrefix}_${name}`];
    entities[id] = { entity_id: id, device_id: PRINTER_DEVICE, platform: "bambu_lab", translation_key: key };
  }
  const { door, firmware, filament, coolingFan, auxFan, chamberFan } = resolve(states, { entities, devices: hass.devices });
  assert.deepEqual([door, firmware, filament, coolingFan, auxFan, chamberFan].map((entity) => entity?.entity_id.split(`${previewPrefix}_`)[1]),
    Object.values(newNames).map(([suffix]) => suffix));
  assert.equal(printing.door.entity_id, `binary_sensor.${previewPrefix}_enclosure_door`, "the old names are still found");
  pass("sensors that a newer Bambu Lab integration has renamed are found");
}

// Control state -------------------------------------------------------------
assert.equal(c.controlState(printing), "ready");
assert.equal(c.controlState(scenario("lan-off")), "missing");
{
  const refresh = controlId("button", "force_refresh");
  const lan = `binary_sensor.${previewPrefix}_developer_lan_mode`;
  assert.equal(c.controlState(resolve(patch(original, refresh, "unavailable"))), "offline");
  assert.equal(c.controlState(resolve(patch(patch(original, refresh, "unavailable"), lan, "off"))), "blocked");
  assert.equal(c.controlState(resolve(patch(original, lan, "off"))), "ready", "some printers accept commands without that mode");
  assert.equal(c.controlState(resolve(patch(original, `binary_sensor.${previewPrefix}_online`, "off"))), "offline");
  pass("command availability separates missing, blocked and offline");
}

// Job -----------------------------------------------------------------------
{
  const pause = c.jobCommand(printing, "pause");
  assert.deepEqual([pause.domain, pause.service, pause.data], ["button", "press", { entity_id: controlId("button", "pause") }]);
  assert.equal(pause.allowed(printing), true);
  assert.equal(pause.confirmed(printing), false);
  const paused = scenario("paused");
  assert.equal(pause.confirmed(paused), true);
  assert.equal(pause.allowed(paused), false);
  assert.equal(c.jobCommand(paused, "resume").allowed(paused), true);
  const stop = c.jobCommand(printing, "stop");
  const next = resolve(patch(original, `sensor.${previewPrefix}_task_name`, "Another part"));
  assert.equal(stop.allowed(next), false, "a confirmed Stop never applies to the next print");
  pass("job commands follow the printer's status and stay with their print");
}

{
  // Bambu Control refuses all of this itself; the Bambu Lab integration would send it.
  const errorId = `binary_sensor.${previewPrefix}_print_error`;
  const burning = (code) => resolve(patch(hass.states, errorId, "on", { code, error: "Fire detected inside the chamber." }));
  const paused = scenario("paused");
  const resume = c.jobCommand(paused, "resume");
  assert.equal(resume.allowed(burning("07FE_8003")), true, "another error can be got over at the printer");
  for (const code of ["0300_8044", "0300_C056", "0500_C059"]) assert.equal(resume.allowed(burning(code)), false, code);
  assert.equal(c.jobCommand(burning("0300_8044"), "stop").allowed(burning("0300_8044")), true, "Stop always works");
  const idle = scenario("idle");
  const unit = idle.ams[1];
  const heat = (value) => c.numberCommand("t", "Bed", "bedTarget", value, idle);
  const commands = [c.homeCommand(idle), c.moveCommand(idle, "X", 1), c.extrudeCommand(idle, "Extrude"),
    c.loadCommand(idle, unit.trays[0], "tray"), c.startDryingCommand(unit, { temperature: 45, hours: 1, rotate: false }), heat(60)];
  assert.deepEqual(commands.map((command) => command.allowed(idle)), commands.map(() => true));
  assert.deepEqual(commands.map((command) => command.allowed(burning("0300_8044"))), commands.map(() => false));
  assert.equal(heat(0).allowed(burning("0300_8044")), true, "heating can always be turned off");
  assert.equal(c.numberCommand("t", "Snapshots", "snapshotInterval", 30, idle).allowed(burning("0300_8044")), true);
  pass("while the printer reports a fire nothing that moves or heats is sent, and Stop still is");
}

// Numbers -------------------------------------------------------------------
{
  const set = c.numberCommand("t", "Bed", "bedTarget", 70, printing);
  assert.deepEqual(set.data, { entity_id: controlId("number", "bed_target_temperature"), value: 70 });
  assert.equal(set.confirmed(resolve(patch(original, controlId("number", "bed_target_temperature"), "70"))), true);
  for (const bad of [-1, 121, NaN, Infinity]) assert.equal(c.numberCommand("t", "Bed", "bedTarget", bad, printing), null);
  const nozzle = c.numberCommand("t", "Nozzle", "nozzleTarget", 200, printing);
  assert.equal(nozzle.allowed(printing), true);
  assert.equal(nozzle.allowed(resolve(patch(original, controlId("sensor", "active_nozzle"), "right"))), false);
  pass("targets stay in range and a nozzle target never moves to the other nozzle");
}
{
  const fan = printing.controls.fans[0];
  assert.equal(c.fanCommand(fan, 47).data.percentage, 50);
  assert.equal(c.fanCommand(fan, 400).data.percentage, 100);
  assert.equal(c.optionCommand("s", "Speed", "speed", "warp", printing), null);
  pass("fans send steps of ten and unknown options are refused");
}

// Movement ------------------------------------------------------------------
{
  const idle = scenario("idle");
  assert.equal(c.canMove(printing), false);
  assert.equal(c.canMove(scenario("paused")), false);
  assert.equal(c.canMove(idle), true);
  assert.deepEqual(c.moveCommand(idle, "X", -10).data, { device_id: PRINTER_DEVICE, axis: "X", distance: -10 });
  assert.equal(c.moveCommand(idle, "Z", 50), null, "bed jogs are capped");
  assert.equal(c.moveCommand(idle, "X", 0), null);
  scenario("idle");
  const changing = resolve(patch(hass.states, controlId("sensor", "filament_change_status"), "cutting_filament"));
  assert.equal(c.moveCommand(idle, "X", 10).allowed(changing), false);
  assert.equal(c.canMove(scenario("question")), false, "not while the printer waits for a filament answer");
  scenario("idle");
  const nozzle = `sensor.${previewPrefix}_nozzle_temperature`;
  assert.equal(c.canExtrude(resolve(patch(hass.states, nozzle, "169"))), false);
  assert.equal(c.canExtrude(resolve(patch(hass.states, nozzle, "170"))), true);
  assert.equal(c.canExtrude(resolve(patch(hass.states, nozzle, "200", { unit_of_measurement: "°F" }))), false, "200 °F is a cold nozzle");
  assert.ok(!("force" in c.extrudeCommand(idle, "Extrude").data));
  pass("movement needs an idle printer, and extrusion a hot nozzle");
}

// Filament ------------------------------------------------------------------
{
  const idle = scenario("idle");
  const [loaded, second] = idle.ams[0].trays;
  assert.equal(loaded.loaded, true);
  assert.equal(c.canLoad(idle, loaded), false);
  assert.equal(c.canLoad(idle, second), true);
  assert.equal(c.canLoad(printing, second), false);
  assert.equal(c.loadCommand(idle, second, "x").allowed(idle), true);
  assert.equal(c.unloadCommand(idle, loaded, "x").allowed(idle), true);
  assert.equal(c.unloadCommand(idle, second, "x").allowed(idle), false);
  assert.equal(c.canLoad(idle, idle.external[0]), false, "an external spool needs its filament set first");
  assert.equal(c.canEditFilament(idle, loaded), false, "a tagged spool describes itself");
  assert.equal(c.canEditFilament(idle, second), true);
  const list = c.parseFilaments({ ...filamentCatalogue, BAD: { name: "No range", filament_type: "PLA" } });
  assert.deepEqual(list.map((item) => item.id), ["GFG99", "GFA00", "GFL99"]);
  assert.deepEqual(c.setFilamentCommand(second, list[0], "#1a2b3c", "x").data, {
    entity_id: second.id, tray_info_idx: "GFG99", tray_color: "1A2B3CFF", tray_type: "PETG", nozzle_temp_min: 220, nozzle_temp_max: 260,
  });
  assert.equal(c.setFilamentCommand(second, list[0], "red", "x"), null);
  assert.deepEqual(c.parseFilaments(null), []);
  pass("loading, unloading and filament settings follow the spool");
}

// Drying --------------------------------------------------------------------
{
  assert.equal(c.canStartDrying(printing, printing.ams[0]), false, "the AMS reports it is blocked");
  assert.equal(c.canStartDrying(printing, printing.ams[1]), true);
  const plan = c.dryingDefaults(printing.ams[1]);
  assert.deepEqual([plan.temperature, plan.hours, plan.rotate], [55, 8, false]);
  assert.deepEqual(c.startDryingCommand(printing.ams[1], { temperature: 65, hours: 12, rotate: true }).data,
    { device_id: AMS_DEVICES[1], temp: 65, duration: 12, rotate_tray: true });
  assert.equal(c.startDryingCommand(printing.ams[1], { temperature: 70, hours: 12, rotate: false }), null, "AMS 2 Pro stops at 65 °C");
  assert.equal(c.maxDryTemperature({ model: "AMS HT" }), 85);
  assert.equal(c.maxDryTemperature({ model: "AMS" }), null);
  pass("drying respects the unit's limit, its spools and its own objections");
}

// Skipping ------------------------------------------------------------------
{
  assert.equal(c.canSkip(printing), true);
  assert.equal(c.canSkip(scenario("idle")), false, "objects linger after a finished print");
  assert.equal(c.skipCommand(printing, ["101"]).data.objects, "101");
  assert.equal(c.skipCommand(printing, ["101", "102", "103"]), null, "skipping everything is Stop");
  const earlier = resolve(patch(original, `sensor.${previewPrefix}_skipped_objects`, "1", { objects: [101] }));
  assert.equal(c.skipCommand(earlier, ["102"]).data.objects, "101,102");
  assert.equal(c.skipCommand(earlier, ["102", "103"]), null);
  assert.equal(c.skipCommand(printing, ["102"]).confirmed(earlier), false);
  pass("skipping keeps one object and repeats earlier skips");
}

// Review findings -----------------------------------------------------------
{
  // Two external spools: the integration unloads both as the right one (ams_id 255).
  scenario("idle");
  const base = `sensor.${previewPrefix}_externalspool`;
  const spool = { empty: false, name: "Generic TPU", type: "TPU", in_extruder: true, active: false, nozzle_temp_min: 200, nozzle_temp_max: 250, filament_id: "GFU99" };
  const states = { ...hass.states };
  for (const id of [`${base}_external_spool`, `${base}2_external_spool`]) states[id] = { entity_id: id, state: "Generic TPU", attributes: spool };
  const entities = { ...hass.entities, [`${base}2_external_spool`]: { device_id: "device_external2", platform: "bambu_lab", translation_key: "external_spool" } };
  const devices = { ...hass.devices, device_external2: { ...hass.devices.device_external } };
  const dual = resolve(states, { entities, devices });
  assert.deepEqual(dual.external.map((item) => [item.label, item.nozzle]), [["Left external spool", "left"], ["Right external spool", "right"]]);
  assert.equal(c.canUnload(dual, dual.external[0]), false);
  assert.equal(c.unloadCommand(dual, dual.external[0], "x").allowed(dual), false);
  assert.equal(c.canUnload(dual, dual.external[1]), true);
  // The right spool's entity can be disabled or renamed; the left one must still be known as left.
  const alone = { ...hass.states, [`${base}_external_spool`]: states[`${base}_external_spool`] };
  const blocked = (printer, why) => {
    assert.equal(printer.external.length, 1);
    assert.equal(printer.external[0].label, "Left external spool", why);
    assert.equal(c.canUnload(printer, printer.external[0]), false, why);
  };
  blocked(resolve(alone), "every sign present");
  const without = (match) => Object.fromEntries(Object.entries(alone).filter(([id]) => !match.test(id)));
  const signs = /active_nozzle|(left|right)_nozzle|(left|right)_extruder|connected_nozzle/;
  blocked(resolve(without(signs)), "the model alone");
  const otherModel = { ...hass.devices, [PRINTER_DEVICE]: { ...hass.devices[PRINTER_DEVICE], model: "Future" } };
  blocked(resolve(without(/active_nozzle/), { entities: hass.entities, devices: otherModel }), "other nozzle entities");
  const single = { ...hass.devices, [PRINTER_DEVICE]: { ...hass.devices[PRINTER_DEVICE], model: "P1S" } };
  const p1s = resolve(without(signs), { entities: hass.entities, devices: single });
  assert.deepEqual([p1s.external[0].label, p1s.external[0].nozzle], ["External spool", null]);
  assert.equal(c.canUnload(p1s, p1s.external[0]), true, "one nozzle: the only external spool can be unloaded");
  const x1e = { ...hass.devices, [PRINTER_DEVICE]: { ...hass.devices[PRINTER_DEVICE], model: "X1E" } };
  const old = resolve(without(signs), { entities: hass.entities, devices: x1e });
  assert.equal(c.canUnload(old, old.external[0]), false, "the integration refuses this model");
  pass("the left external spool is never unloaded through the right one");
}
{
  scenario("idle");
  const id = `sensor.${previewPrefix}_externalspool_external_spool`;
  const filament = { empty: false, name: "PLA", type: "PLA", nozzle_temp_min: 190, nozzle_temp_max: 230, filament_id: "GFL99" };
  const waiting = resolve(patch(hass.states, id, "PLA", { ...filament, active: true, in_extruder: false }));
  assert.equal(waiting.external[0].loaded, false, "active only names the source");
  assert.equal(c.canLoad(waiting, waiting.external[0]), true);
  const older = resolve(patch(hass.states, id, "PLA", { ...filament, active: true, in_extruder: undefined }));
  assert.equal(older.external[0].loaded, true, "without a sensor reading, active is all there is");
  pass("a spool counts as loaded only when filament is in the extruder");
}
{
  scenario("idle");
  const id = `sensor.${previewPrefix}_ams_1_tray_2`;
  const blank = { name: "?", type: "?", empty: false, unknown: true, nozzle_temp_min: 0, nozzle_temp_max: 0, filament_id: "", color: "#00000000", cols: [], dry_temp: 0, dry_time: 0 };
  const states = patch(hass.states, id, "?", blank);
  const printer = resolve(states);
  const tray = printer.ams[0].trays[1];
  assert.deepEqual([tray.empty, tray.unknown, tray.name, tray.type, tray.nozzleMin], [false, true, "Unknown filament", "", null]);
  assert.equal(c.canLoad(printer, tray), false, "never load at zero degrees");
  assert.equal(c.canEditFilament(printer, tray), true);
  assert.equal(resolve(patch(states, id, "?", { empty: true })).ams[0].trays[1].empty, true);
  const plan = c.dryingDefaults({ ...printer.ams[0], model: "AMS 2 Pro" });
  assert.equal(plan.temperature, 45, "an unknown spool sets no advice, so start at the lowest");
  assert.deepEqual(plan.unadvised.map((item) => item.slot), [2]);
  pass("an unidentified spool can be described, not loaded, and keeps drying cool");
}
{
  scenario("idle");
  const id = `sensor.${previewPrefix}_ams_1_tray_2`;
  const before = resolve();
  const choice = c.parseFilaments(filamentCatalogue)[0];
  const set = c.setFilamentCommand(before.ams[0].trays[1], choice, "#1a2b3c", "x");
  const after = resolve(patch(hass.states, id, "PETG", { filament_id: choice.id, color: "#1A2B3CFF", cols: ["#F0E0D0FF"] }));
  assert.equal(set.confirmed(after), true, "stale cols do not hide the new colour");
  assert.deepEqual(after.ams[0].trays[1].colors, ["#1a2b3c"]);
  pass("the reported colour wins over an older colour list");
}
{
  scenario("printing");
  const f = (id, state, max) => (states) => patch(states, id, state, { unit_of_measurement: "°F", min: 32, max });
  const nozzle = controlId("number", "nozzle_target_temperature");
  const at = (state) => resolve(f(nozzle, state, 608)(hass.states));
  assert.equal(c.numberCommand("t", "Nozzle", "nozzleTarget", 395, at("428")).confirmed(at("395.6")), true);
  assert.equal(c.numberCommand("t", "Nozzle", "nozzleTarget", 395, at("428")).confirmed(at("397.4")), false);
  assert.equal(c.heatingOff(at("32").controls.nozzleTarget, 32), true);
  assert.equal(c.heatingOff(at("428").controls.nozzleTarget, 428), false);
  pass("Fahrenheit targets confirm, and 32 °F is off");
}
{
  // Entities vanishing right after a command are not an answer.
  const gone = resolve(patch(hass.states, `binary_sensor.${previewPrefix}_online`, "off"));
  const printer = scenario("idle");
  const tray = printer.ams[0].trays[0];
  const offline = resolve(patch(patch(hass.states, `binary_sensor.${previewPrefix}_online`, "off"), tray.id, "unavailable", { in_extruder: undefined, active: undefined }));
  assert.equal(c.unloadCommand(printer, tray, "x").confirmed(offline), false);
  const lost = resolve(patch(hass.states, tray.id, "unavailable", { in_extruder: undefined, active: undefined }));
  assert.equal(c.unloadCommand(printer, tray, "x").confirmed(lost), false);
  assert.equal(c.stopDryingCommand(printer.ams[0]).confirmed(gone), false);
  assert.equal(c.filamentAnswerCommand(scenario("question"), "done").confirmed(gone), false);
  pass("a lost connection never confirms a command");
}
{
  const running = scenario("printing");
  const again = resolve(patch(hass.states, `sensor.${previewPrefix}_start_time`, "2030-01-01T00:00:00+00:00"));
  assert.equal(c.skipCommand(running, ["101"]).allowed(running), true);
  assert.equal(c.skipCommand(running, ["101"]).allowed(again), false);
  pass("a skip confirmed for one run never applies to a reprint of the same file");
}
{
  // An older install can still have the exhaust fan under its former id.
  scenario("printing");
  const exhaust = controlId("fan", "exhaust_fan");
  const old = `fan.${previewPrefix}_chamber_fan`;
  const states = { ...hass.states, [old]: { ...hass.states[exhaust], entity_id: old } };
  const entities = { ...hass.entities, [old]: hass.entities[exhaust] };
  delete states[exhaust];
  delete entities[exhaust];
  const found = resolve(states, { entities, devices: hass.devices });
  assert.deepEqual(found.controls.fans.filter((fan) => fan.entity.entity_id === old).map((fan) => fan.label), ["Exhaust"]);
  const second = `${old}_2`;
  states[second] = { ...hass.states[old], entity_id: second, state: "on", attributes: { percentage: 40 } };
  const both = resolve(states, { entities: { ...entities, [second]: { ...entities[old], translation_key: "chamber_fan" } }, devices: hass.devices });
  assert.deepEqual(both.controls.fans.slice(-2).map((fan) => [fan.label, fan.entity.entity_id]), [["Exhaust", old], ["Chamber", second]]);
  pass("one fan is never listed under two names, and a real chamber fan is kept");
}

{
  const left = scenario("printing");
  const target = c.numberCommand("t", "Left nozzle", "nozzleTarget", 215, left);
  const side = controlId("sensor", "active_nozzle");
  const nozzle = controlId("number", "nozzle_target_temperature");
  assert.equal(target.confirmed(resolve(patch(hass.states, nozzle, "215"))), true);
  assert.equal(target.confirmed(resolve(patch(patch(hass.states, nozzle, "215"), side, "right"))), false, "that is the other nozzle's target");
  const idle = scenario("idle");
  const [first, second] = idle.ams[0].trays;
  const busy = resolve(patch(hass.states, controlId("sensor", "filament_change_status"), "cutting_filament"));
  for (const command of [c.loadCommand(idle, second, "x"), c.unloadCommand(idle, first, "x")]) {
    assert.equal(command.confirmed(busy), true);
    assert.equal(command.confirmedLate(busy), false, "much later, activity can be about something else");
  }
  assert.equal(c.loadCommand(idle, first, "x").confirmedLate(idle), true);
  assert.equal(c.unloadCommand(idle, second, "x").confirmedLate(idle), true);
  pass("a confirmation is about the same nozzle and the same spool");
}
