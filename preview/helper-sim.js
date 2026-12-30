// Synthetic Bambu Control: sensors, actions and reads as its docs/contract.md describes them.
// Print names are made up and the pictures are drawn here. No Home Assistant or printer is contacted.

import { PRINTER_DEVICE } from "./printer-sim.js";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

const FEATURES = [
  "start_print", "nozzle_temperature", "bed_temperature", "chamber_temperature", "select_nozzle", "load_filament",
  "unload_filament", "answer_error", "calibrate_bed_leveling", "calibrate_vibration", "calibrate_motor_noise",
  "calibrate_nozzle_offset", "calibrate_high_temperature_bed",
];

/** Entity ids follow the printer's name; the card finds them through the registry only. */
export const helperId = (prefix, key) => `sensor.workshop_${prefix}_bambu_control_${key}`;

const IDLE_START = { start_id: null, path: null, plate: null, title: null, task_name: null, progress: null, code: null, message: null, changed_at: null };

export function helperEntities(prefix, entity) {
  const states = {};
  const entities = {};
  const add = (key, state, attributes) => {
    const id = helperId(prefix, key);
    states[id] = entity(id, state, attributes);
    entities[id] = { entity_id: id, device_id: PRINTER_DEVICE, platform: "bambu_control", translation_key: key };
  };
  add("control", "ready", {
    api_version: 1, version: "0.1.0", bambu_lab_version: "3.0.2", supports: FEATURES,
    limits: { nozzle: 350, bed: 120, chamber: 65 },
    nozzles: { left: { diameter: 0.4, flow: "standard" }, right: { diameter: 0.4, flow: "high_flow" } },
  });
  add("print_start", "idle", IDLE_START);
  add("printer_error", "none", { message: null, actions: [] });
  return { states, entities };
}

// Saved prints ------------------------------------------------------------------

/** The name the printer gets for a file, and shows as its task. */
export const taskOf = (path) => path.replace(/^.*\//, "").replace(/\.gcode\.3mf$/, "");

/** A box seen from a corner; the slicer's pictures look alike: the model alone, no background. */
function box(x, y, width, depth, height, color) {
  const at = (a, b, c) => `${(60 + (x + a - y - b) * 0.866).toFixed(1)},${(78 + (x + a + y + b) * 0.5 - c).toFixed(1)}`;
  const face = (points, shade) => `<polygon points="${points.join(" ")}" fill="${color}"/><polygon points="${points.join(" ")}" fill="${shade}"/>`;
  return face([at(0, depth, 0), at(width, depth, 0), at(width, depth, height), at(0, depth, height)], "rgba(0,0,0,.28)") +
    face([at(width, 0, 0), at(width, depth, 0), at(width, depth, height), at(width, 0, height)], "rgba(0,0,0,.45)") +
    face([at(0, 0, height), at(width, 0, height), at(width, depth, height), at(0, depth, height)], "rgba(255,255,255,.12)");
}

const drawing = (...boxes) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${boxes.join("")}</svg>`)}`;

const saved = (path, title, hoursAgo, seconds, filaments, picture, more = {}) => ({
  path: `cache/${path}.gcode.3mf`, title, plate_name: null, plate: 1,
  saved_at: new Date(Date.now() - hoursAgo * HOUR).toISOString(), size: Number(path.split("-")[0]),
  seconds, grams: filaments.reduce((sum, item) => sum + item.grams, 0),
  filaments: filaments.map((item, index) => ({ filament: index + 1, nozzle: "left", ...item })),
  plate_type: "textured_plate", plate_type_name: "Textured PEI plate", objects: 1, picture, problem: null, ...more,
});

const RED = "#C12E1F";
const BLUE = "#1E88E5";
const BLACK = "#242424";
const WHITE = "#F4F4F4";

const PRINTS = [
  saved("512800-Desk organizer", "Desk organizer", 1.1, 8820, [{ type: "PLA", color: RED, grams: 84.2 }],
    drawing(box(-32, -24, 64, 48, 10, RED), box(-32, -24, 20, 48, 34, RED), box(-8, -24, 40, 16, 24, RED)), { objects: 3 }),
  saved("318220-Phone stand", "Phone stand", 21, 7200, [{ type: "PETG", color: BLUE, grams: 41.6 }],
    drawing(box(-24, -26, 48, 52, 7, BLUE), box(-24, -26, 48, 9, 46, BLUE), box(-24, 18, 48, 6, 14, BLUE))),
  saved("204512-Cable clip x12", "Cable clip x12", 46, 2460, [{ type: "PLA", color: WHITE, grams: 9.4, nozzle: "right" }],
    drawing(...[-32, -15, 2, 19].flatMap((x) => [-22, -5, 12].map((y) => box(x, y, 10, 10, 7, "#D8DCE4")))), { objects: 12 }),
  saved("143990-Bracket", "Bracket", 74, 9000, [{ type: "ASA", color: BLACK, grams: 63 }],
    drawing(box(-34, -26, 68, 52, 7, BLACK), box(-34, -26, 68, 7, 40, BLACK), box(-6, -20, 8, 34, 22, BLACK))),
  saved("986110-Plant pot with a saucer and drainage", "Plant pot with a saucer and drainage", 101, 27_300, [
    { type: "PETG", color: "#E8A317", grams: 128.5, nozzle: "right" }, { type: "PLA", color: WHITE, grams: 6.1 },
  ], drawing(box(-38, -38, 76, 76, 5, "#D8DCE4"), box(-26, -26, 52, 52, 44, "#E8A317")), { plate_name: "Large" }),
  saved("77120-Test cube", "Test cube", 240, 1500, [{ type: "PA-CF", color: BLACK, grams: 11 }],
    drawing(box(-20, -20, 40, 40, 40, BLACK)),
    { problem: { code: "nozzle_flow", message: "It was sliced for a high-flow left nozzle. The left nozzle is a standard one." } }),
  saved("40960-Drawer label", "Drawer label", 260, null, [{ type: "PLA", color: "#7A5C43", grams: 2 }], null, { grams: null }),
];

/** As many prints as someone has after a few years. */
const manyPrints = (count) => Array.from({ length: count }, (_, index) => {
  const print = PRINTS[index % PRINTS.length];
  return index < PRINTS.length ? print : {
    ...print, path: print.path.replace("cache/", `cache/${index}-`), title: `${print.title} ${index}`,
    saved_at: new Date(Date.parse(print.saved_at) - index * DAY).toISOString(),
  };
});

const TIMELAPSES = [
  { id: "timelapse-2", title: "Phone stand", saved_at: PRINTS[1].saved_at, size: 9_400_000, picture: PRINTS[1].picture, url: "/preview/timelapse.webm" },
  { id: "timelapse-1", title: "Bracket", saved_at: PRINTS[3].saved_at, size: 12_100_000, picture: PRINTS[3].picture, url: "/preview/timelapse.webm" },
];

// Reads and actions -------------------------------------------------------------

/** What `hass.callWS` and `hass.callService` reject with. */
const refused = (message) => ({ code: "service_validation_error", message: `Validation error: ${message}` });
const failed = (message) => ({ code: "home_assistant_error", message });

const NOT_READY = {
  starting: "Home Assistant is still starting", offline: "The printer is offline",
  signing_required: "Turn on Developer LAN mode on the printer",
};

/** `job(status)` moves the pretend printer; `changed()` tells the page; `pace` is one step of a start. */
export function createHelper({ hass, prefix, control, job, changed, pace = 700 }) {
  const id = (key) => helperId(prefix, key);
  const state = (entityId) => hass.states[entityId]?.state;
  const own = (domain, suffix) => `${domain}.${prefix}_${suffix}`;
  const set = (entityId, value, attributes) => {
    const old = hass.states[entityId];
    if (!old) return;
    hass.states = { ...hass.states, [entityId]: { ...old, state: String(value), attributes: { ...old.attributes, ...attributes }, last_updated: new Date().toISOString() } };
  };
  const busy = () => ["running", "pause", "prepare"].includes(state(own("sensor", "print_status")));
  const starting = () => ["checking", "uploading", "starting"].includes(state(id("print_start")));
  const start = (value, attributes = {}) => {
    set(id("print_start"), value, { ...attributes, changed_at: new Date().toISOString() });
    changed();
  };
  let prints = PRINTS;
  const report = (code, message, actions) => set(id("printer_error"), code, { message, actions });
  let timer;

  const requireReady = () => {
    const value = state(id("control"));
    if (value !== "ready") throw refused(NOT_READY[value] ?? "Bambu Control is not ready");
  };
  const requireIdle = () => {
    requireReady();
    if (busy()) throw refused("A print is running");
    if (starting()) throw refused("Another print is being started");
  };

  const requireStill = () => {
    if (!["idle", "filament_loaded"].includes(state(control("sensor", "filament_change_status")))) throw refused("Filament is moving");
  };
  const requireDry = (ams) => {
    if (ams && state(own("binary_sensor", `ams_${ams}_drying`)) === "on") throw refused(`AMS ${ams} is drying`);
  };
  /** The number entities of bambu_lab follow the nozzle in use, the bed and the chamber. */
  const target = (zone, value) => {
    set(own("sensor", `${zone}_target_temperature`), value);
    const active = zone === `${state(control("sensor", "active_nozzle"))}_nozzle`;
    if (active) set(own("sensor", "nozzle_target_temperature"), value);
    if (active || !zone.endsWith("nozzle")) set(control("number", `${active ? "nozzle" : zone}_target_temperature`), value);
  };
  /** Which AMS and tray an entity is, and the only nozzle it feeds. */
  const source = (entityId) => {
    const ams = new RegExp(`^sensor\\.${prefix}_ams_(\\d)_tray_(\\d)$`).exec(entityId);
    if (!ams) return { side: /_externalspool2_/.test(entityId) ? "right" : "left", ams: null, slot: 1 };
    const reached = hass.states[control("sensor", `ams_${ams[1]}_connected_nozzle`)];
    return { side: reached?.attributes.track_switch ? null : reached?.state, ams: Number(ams[1]), slot: Number(ams[2]) };
  };
  const loadedIn = (side) => {
    const extruder = hass.states[control("sensor", `${side}_extruder_tray`)];
    if (!extruder || extruder.state === "none") return null;
    const { ams_index: ams, tray_index: slot } = extruder.attributes;
    return ams < 128 ? { id: `sensor.${prefix}_ams_${ams + 1}_tray_${slot + 1}`, ams: ams + 1 }
      : { id: `sensor.${prefix}_externalspool${side === "right" ? "2" : ""}_external_spool`, ams: null };
  };
  /** Filament moves for a while, then sits where it belongs. */
  const change = (done) => {
    const status = control("sensor", "filament_change_status");
    set(status, "heating_nozzle");
    const { states } = hass;
    setTimeout(() => {
      // Another scenario was chosen in the meantime.
      if (state(status) !== "heating_nozzle" || states[status] !== hass.states[status]) return;
      done();
      set(status, "idle");
      changed();
    }, pace * 4);
  };

  function trays(nozzle, filament) {
    return Object.values(hass.states).flatMap((entity) => {
      const ams = new RegExp(`^sensor\\.${prefix}_ams_(\\d)_tray_(\\d)$`).exec(entity.entity_id);
      const spool = new RegExp(`^sensor\\.${prefix}_externalspool(2?)_external_spool$`).exec(entity.entity_id);
      if (!ams && !spool) return [];
      const reached = ams ? hass.states[control("sensor", `ams_${ams[1]}_connected_nozzle`)] : undefined;
      const side = ams ? (reached?.attributes.track_switch ? nozzle : reached?.state) : spool[1] ? "right" : "left";
      if (side && nozzle && side !== nozzle) return [];
      const { empty, type, name, color, remain, remain_enabled: weighed } = entity.attributes;
      const drying = ams && state(own("binary_sensor", `ams_${ams[1]}_drying`)) === "on";
      const reason = empty ? "empty" : !type ? "unknown_material" : type !== filament.type ? "material" : drying ? "drying" : null;
      const place = ams ? `AMS ${ams[1]}, tray ${ams[2]}` : `The ${side} external spool`;
      const warnings = [];
      if (reason === null) {
        if (color?.toUpperCase() !== filament.color.toUpperCase()) {
          warnings.push({ code: "color_differs", message: `${place} has another color than the print was sliced for.` });
        }
        const needs = ` This print needs ${Math.round(filament.grams)} g.`;
        if (!weighed) warnings.push({ code: "amount_unknown", message: `The printer does not know how much is left in ${place.replace(/^The /, "the ")}.${needs}` });
        else if (remain * 10 < filament.grams) warnings.push({ code: "low_filament", message: `${place} has ${remain}% left.${needs}` });
      }
      return [{
        entity_id: entity.entity_id, ams: ams ? Number(ams[1]) : null, tray: ams ? Number(ams[2]) : null,
        external: spool ? side : null, type: type ?? null, name: empty ? null : name, color: color ?? null,
        remain: weighed ? remain : null, fits: reason === null, reason, warnings,
      }];
    });
  }

  function plan(path, plate) {
    const print = prints.find((item) => item.path === path && item.plate === plate);
    if (!print) throw { code: "file_missing", message: "This print is no longer saved in Home Assistant." };
    const blocked = [];
    const warnings = [];
    const status = state(id("control"));
    if (status !== "ready") blocked.push({ code: "not_ready", message: `${NOT_READY[status] ?? "Bambu Control is not ready"}.` });
    if (busy()) blocked.push({ code: "printer_busy", message: "A print is running." });
    if (starting()) blocked.push({ code: "start_in_progress", message: "Another print is being started." });
    if (state(id("printer_error")) !== "none") blocked.push({ code: "printer_error", message: "The printer reports an error. Clear it first." });
    if (print.problem) blocked.push(print.problem);
    const filaments = print.filaments.map((filament) => {
      const options = trays(filament.nozzle, filament);
      const fitting = options.filter((tray) => tray.fits);
      const same = fitting.find((tray) => tray.color?.toUpperCase() === filament.color.toUpperCase());
      const chosen = same ?? fitting[0];
      const waiting = options.find((tray) => tray.reason === "drying");
      if (chosen) warnings.push(...chosen.warnings);
      else if (waiting) blocked.push({ code: "no_tray", message: `AMS ${waiting.ams} is drying, and this print needs its ${filament.type}. Wait or stop the drying.` });
      else blocked.push({ code: "no_tray", message: `No tray for the ${filament.nozzle} nozzle holds ${filament.type}.` });
      return { ...filament, suggested: chosen?.entity_id ?? null, trays: options };
    });
    if (state(own("binary_sensor", "enclosure_door")) === "on") warnings.push({ code: "door_open", message: "The printer's door is open. Close it first." });
    // A printer that cannot be asked: what kept it busy, or was missing, no longer counts.
    const silent = status === "ready" ? null : blocked[0];
    return { print, filaments, blocked: silent ? [silent, ...(print.problem ? [print.problem] : [])] : blocked, warnings };
  }

  /** The start as the card sees it: checking, uploading with progress, starting, started. */
  function begin(data) {
    const print = prints.find((item) => item.path === data.path && item.plate === data.plate);
    const startId = `start-${Date.now()}`;
    const task = taskOf(print.path);
    const steps = [
      () => start("uploading", { progress: 0 }),
      ...[34, 71, 100].map((progress) => () => start("uploading", { progress })),
      () => start("starting", { progress: null, task_name: task }),
      () => {
        set(own("sensor", "task_name"), task);
        set(own("sensor", "print_progress"), 0);
        set(own("sensor", "start_time"), new Date(Math.floor(Date.now() / 60_000) * 60_000).toISOString());
        set(own("sensor", "end_time"), new Date(Date.now() + (print.seconds ?? 3600) * 1000).toISOString());
        job("running");
        start("started");
      },
    ];
    start("checking", { ...IDLE_START, start_id: startId, path: print.path, plate: print.plate, title: print.title });
    const next = () => {
      steps.shift()?.();
      if (steps.length) timer = setTimeout(next, pace);
    };
    timer = setTimeout(next, pace);
    return { start_id: startId };
  }

  const actions = {
    start_print(data) {
      if (data.plate_is_empty !== true) throw refused("Check that the build plate is empty");
      const { blocked, filaments } = plan(data.path, data.plate);
      if (blocked.length) throw refused(blocked[0].message.replace(/\.$/, ""));
      for (const filament of filaments) {
        const tray = filament.trays.find((item) => item.entity_id === data.trays?.[String(filament.filament)]);
        if (!tray?.fits) throw refused(`Choose a tray with ${filament.type}`);
      }
      return begin(data);
    },
    cancel_start(data) {
      const current = hass.states[id("print_start")];
      if (current.attributes.start_id !== data.start_id || !["checking", "uploading"].includes(current.state)) {
        throw refused("It is too late to cancel. Stop the print instead");
      }
      clearTimeout(timer);
      start("cancelled", { progress: null });
    },
    set_temperatures(data) {
      requireReady();
      const limits = hass.states[id("control")].attributes.limits;
      for (const zone of ["left_nozzle", "right_nozzle", "bed", "chamber"]) {
        const value = data[zone];
        if (value === undefined) continue;
        const [name, limit] = zone.endsWith("nozzle") ? [zone.replace("_", " "), limits.nozzle] : [zone, limits[zone]];
        if (!Number.isInteger(value) || value < 0 || value > limit || (zone === "chamber" && value > 0 && value < 40)) {
          throw refused(`The ${name} takes ${zone === "chamber" ? "0 or 40" : "0"} to ${limit} °C`);
        }
        if (zone === "chamber" && value && busy() && state(control("select", "airduct_mode")) === "cooling") {
          throw refused("This print keeps the chamber cool. Heat the chamber after the print");
        }
        target(zone, value);
      }
    },
    select_nozzle(data) {
      requireReady();
      if (["running", "prepare"].includes(state(own("sensor", "print_status")))) throw refused("A print is running");
      requireStill();
      set(control("sensor", "active_nozzle"), data.nozzle);
      set(own("sensor", "nozzle_temperature"), state(own("sensor", `${data.nozzle}_nozzle_temperature`)));
      target(`${data.nozzle}_nozzle`, state(own("sensor", `${data.nozzle}_nozzle_target_temperature`)));
    },
    load_filament(data) {
      requireIdle();
      requireStill();
      const tray = hass.states[data.tray];
      if (!tray || tray.attributes.empty) throw refused("This tray is empty. Put filament in first");
      if (!tray.attributes.type || tray.attributes.type === "?") throw refused("The filament in this tray is not set. Set its type first");
      const { side, ams, slot } = source(data.tray);
      if (!side) throw refused("The printer does not say which nozzle this tray feeds");
      requireDry(ams);
      requireDry(loadedIn(side)?.ams);
      change(() => {
        const old = loadedIn(side);
        if (old) set(old.id, state(old.id), { in_extruder: false, active: false });
        set(data.tray, tray.state, { in_extruder: true });
        set(control("sensor", `${side}_extruder_tray`), tray.attributes.name, { ams_index: ams ? ams - 1 : 254, tray_index: slot - 1 });
        set(control("binary_sensor", `${side}_extruder_filament`), "on");
      });
    },
    unload_filament(data) {
      requireIdle();
      requireStill();
      const old = loadedIn(data.nozzle);
      if (!old) throw refused(`There is no filament in the ${data.nozzle} nozzle`);
      requireDry(old.ams);
      change(() => {
        set(old.id, state(old.id), { in_extruder: false, active: false });
        set(control("sensor", `${data.nozzle}_extruder_tray`), "none");
        set(control("binary_sensor", `${data.nozzle}_extruder_filament`), "off");
      });
    },
    calibrate(data) {
      requireIdle();
      requireStill();
      if (data.plate_is_empty !== true) throw refused("Check that the build plate is empty");
      if (data.high_temperature_bed && ["left", "right"].some((side) => loadedIn(side))) {
        throw refused("This calibration needs empty nozzles. Unload the filament first");
      }
      set(own("sensor", "task_name"), "auto_cali_for_user_param");
      job("running");
    },
    answer_error(data) {
      requireReady();
      const current = hass.states[id("printer_error")];
      if (current.state !== data.code) throw refused("The printer no longer reports this error");
      const answer = current.attributes.actions.find((item) => item.action === data.action);
      if (!answer) throw refused("The printer does not offer this answer");
      if (answer.at_printer && data.at_printer !== true) throw refused("Look at the printer first");
      // Nobody has solved anything here, so trying again fails.
      if (data.action === "retry") throw failed("The printer still reports the error");
      report("none", null, []);
      set(own("binary_sensor", "print_error"), "off", { code: null, error: null });
      if (["ignore", "resume"].includes(data.action)) job("running");
    },
  };

  return {
    async read(message) {
      if (message.device_id !== PRINTER_DEVICE) throw { code: "unknown_printer", message: "Choose the printer itself, not an AMS or another device." };
      if (message.type === "bambu_control/prints") return { prints, timelapses: TIMELAPSES, skipped: 0 };
      if (message.type === "bambu_control/plan") return plan(message.path, message.plate);
      throw { code: "unknown_command", message: "Unknown command." };
    },
    call(service, data) {
      if (!actions[service]) throw refused(`Action bambu_control.${service} not found`);
      return actions[service](data);
    },
    /** How many prints are saved; without a number, the few made for the examples. */
    stock(count = PRINTS.length) { prints = manyPrints(count); },
    set, start, report,
  };
}
