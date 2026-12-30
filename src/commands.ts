/**
 * Printer commands as data: what may be sent now, the exact Home Assistant call,
 * and how the printer's own report proves it happened.
 *
 * Nothing here sends anything. `allowed` is checked again right before sending,
 * against the state at that moment, so a confirmation left open cannot act on a
 * printer that has since moved on.
 */
import { ERROR_ANSWERS, helperCan, helperCommand, isStarting, supports, type ErrorAnswer, type Side } from "./bambu-control.js";
import {
  asNumber,
  available,
  entityNumber,
  isActiveStatus,
  isIdleStatus,
  isUnavailable,
  onFire,
  printerStatus,
  unitOf as unitText,
} from "./model.js"; // Extension: this module also runs unbundled in the unit tests.
import { nozzleLayout, type Nozzle } from "./nozzles.js";
import type { AmsTray, AmsUnit, ExternalSpool, HassEntity, NamedEntity, PrinterEntities } from "./types";

const INTEGRATION = "bambu_lab";
/** The integration refuses to push filament through a colder nozzle. */
export const MIN_EXTRUDE_TEMPERATURE = 170;
/** Z moves the bed towards the nozzle, so its jog stays short. */
export const MAX_Z_JOG_MM = 10;
export const JOG_STEPS = [1, 10, 50] as const;
export const MIN_DRY_TEMPERATURE = 45;
export const MAX_DRY_HOURS = 24;

export interface PrinterCommand {
  /** `section.action`; one request per id, and outcomes are shown in their section. */
  id: string;
  /** Names the action in feedback, e.g. "Pause". */
  label: string;
  domain: string;
  service: string;
  data: Record<string, unknown>;
  allowed: (printer: PrinterEntities) => boolean;
  /** Readback. Absent when the printer never reports the result. */
  confirmed?: (printer: PrinterEntities) => boolean;
  /**
   * Proof that still counts after the time ran out, when `confirmed` also accepts the
   * printer merely starting to work: much later, that can be about something else.
   */
  confirmedLate?: (printer: PrinterEntities) => boolean;
  /** The action answers with `{ Success, Error }`. */
  response?: boolean;
  timeoutMs?: number;
  /** Added to the "not confirmed" message: a likely reason worth checking. */
  hint?: string;
}

/** A button that was never pressed reads "unknown"; only "unavailable" means it cannot be used. */
export function usable(entity: HassEntity | null | undefined): entity is HassEntity {
  return !!entity && entity.state !== "unavailable";
}

export type ControlState = "ready" | "offline" | "blocked" | "missing";

/** Whether the printer accepts commands from Home Assistant at all. */
export function controlState(printer: PrinterEntities): ControlState {
  const { controls } = printer;
  // Command entities do not exist until the printer accepts local commands.
  if (!controls.refresh && !controls.pause && !controls.stop) return "missing";
  const status = printerStatus(printer);
  if (status === "offline" || status === "unavailable") return "offline";
  if (printer.hybridBlocked?.state === "on") return "blocked";
  // Force refresh is always offered while commands are possible. Some printers accept them
  // without Developer LAN mode, so that switch only explains why commands have gone away.
  if (controls.refresh && !usable(controls.refresh)) {
    return printer.lanMode?.state === "off" ? "blocked" : "offline";
  }
  return "ready";
}

const ready = (printer: PrinterEntities) => controlState(printer) === "ready";

/** Filament is moving: loading, unloading, purging or reading a tag. */
export function filamentBusy(printer: PrinterEntities): boolean {
  const state = printer.filamentChange?.state;
  return !isUnavailable(state) && state !== "idle" && state !== "filament_loaded";
}

/** Steps of a filament change. The AMS is also busy when it reads a spool or tests itself. */
const CHANGE_STEPS = [
  "changing_filament", "heating_nozzle", "cutting_filament", "pulling_back_filament", "pushing_new_filament",
  "purging_old_filament", "checking_position",
];

export const changingFilament = (printer: PrinterEntities): boolean =>
  CHANGE_STEPS.includes(printer.filamentChange?.state ?? "");

/** Pause or Resume, and Stop, are there. */
export function showsJobControls(printer: PrinterEntities): boolean {
  return isActiveStatus(printerStatus(printer)) && ready(printer) && !!(printer.controls.pause || printer.controls.stop);
}

export function awaitingFilamentAnswer(printer: PrinterEntities): boolean {
  return ready(printer) && usable(printer.controls.retryFilament) && usable(printer.controls.doneFilament);
}

/** Moving the head or the filament is for a printer with nothing else going on. */
export function canMove(printer: PrinterEntities): boolean {
  return !!printer.deviceId && isIdleStatus(printerStatus(printer)) && nothingMoves(printer);
}

const nothingMoves = (printer: PrinterEntities) => ready(printer) && !onFire(printer) && !filamentBusy(printer) &&
  !awaitingFilamentAnswer(printer) && !isStarting(printer.helper?.start);

/** The active nozzle in °C, whatever unit Home Assistant displays. */
export function nozzleCelsius(printer: PrinterEntities): number | null {
  const value = entityNumber(printer.nozzle);
  return value !== null && /F$/.test(unitText(printer.nozzle)) ? ((value - 32) * 5) / 9 : value;
}

export function canExtrude(printer: PrinterEntities): boolean {
  return canMove(printer) && (nozzleCelsius(printer) ?? 0) >= MIN_EXTRUDE_TEMPERATURE;
}

function press(
  id: string,
  label: string,
  pick: (printer: PrinterEntities) => HassEntity | null,
  printer: PrinterEntities,
  options: Pick<PrinterCommand, "confirmed" | "timeoutMs"> & { allowed?: PrinterCommand["allowed"] } = {},
): PrinterCommand | null {
  const entity = pick(printer);
  if (!entity) return null;
  return {
    id,
    label,
    domain: "button",
    service: "press",
    data: { entity_id: entity.entity_id },
    allowed: (now) =>
      ready(now) && usable(pick(now)) && pick(now)?.entity_id === entity.entity_id &&
      (options.allowed?.(now) ?? true),
    confirmed: options.confirmed,
    timeoutMs: options.timeoutMs,
  };
}

export type JobAction = "pause" | "resume" | "stop";

export function jobCommand(printer: PrinterEntities, action: JobAction): PrinterCommand | null {
  const label = { pause: "Pause", resume: "Resume", stop: "Stop print" }[action];
  // A different print must never inherit a Stop that was confirmed for this one.
  const task = printer.task?.state;
  const start = printer.start?.state;
  return press(`job.${action}`, label, (now) => now.controls[action], printer, {
    allowed: (now) => {
      const status = printerStatus(now);
      const same = now.task?.state === task && now.start?.state === start;
      return same && (action === "pause" ? status === "printing" || status === "preparing" :
        action === "resume" ? status === "paused" && !onFire(now) : isActiveStatus(status));
    },
    confirmed: (now) => {
      const status = printerStatus(now);
      // Once the print is over, an unanswered pause or resume no longer matters.
      return isIdleStatus(status) || (action === "pause" ? status === "paused" :
        action === "resume" && (status === "printing" || status === "preparing"));
    },
    timeoutMs: 45_000,
  });
}

export type TemperatureTarget = "nozzleTarget" | "bedTarget" | "chamberTarget";

export function targetBounds(entity: HassEntity): { min: number; max: number } {
  return { min: asNumber(entity.attributes.min) ?? 0, max: asNumber(entity.attributes.max) ?? 0 };
}

const fahrenheit = (entity: HassEntity | null | undefined) => /F$/.test(unitText(entity ?? null));

/** The printer works in whole °C, so a target in °F comes back up to a degree away. */
export function reached(entity: HassEntity | null | undefined, value: number): boolean {
  const reported = entityNumber(entity ?? null);
  return reported !== null && Math.abs(reported - value) < (fahrenheit(entity) ? 1.01 : 0.5);
}

/** Zero degrees switches heating off; Home Assistant shows that as 32 when it uses °F. */
export function heatingOff(entity: HassEntity | null | undefined, value: number | null): boolean {
  return value === null || value <= (fahrenheit(entity) ? 32 : 0);
}

export function numberCommand(
  id: string,
  label: string,
  key: TemperatureTarget | "snapshotInterval",
  value: number,
  printer: PrinterEntities,
): PrinterCommand | null {
  const entity = printer.controls[key];
  if (!entity) return null;
  const { min, max } = targetBounds(entity);
  if (!Number.isFinite(value) || value < min || value > max) return null;
  // "Nozzle" means the active one; if the printer switches, the value was meant for the other.
  const nozzle = key === "nozzleTarget" ? printer.activeNozzle?.state : undefined;
  return {
    id,
    label,
    domain: "number",
    service: "set_value",
    data: { entity_id: entity.entity_id, value },
    allowed: (now) =>
      ready(now) && usable(now.controls[key]) && now.controls[key]?.entity_id === entity.entity_id &&
      (key === "snapshotInterval" || heatingOff(entity, value) || !onFire(now)) &&
      (key !== "nozzleTarget" || now.activeNozzle?.state === nozzle),
    confirmed: (now) => reached(now.controls[key], value) &&
      (key !== "nozzleTarget" || now.activeNozzle?.state === nozzle),
  };
}

export function optionCommand(
  id: string,
  label: string,
  key: "speed" | "airduct" | "liveView",
  option: string,
  printer: PrinterEntities,
): PrinterCommand | null {
  const entity = printer.controls[key];
  if (!entity || !options(entity).includes(option)) return null;
  return {
    id,
    label,
    domain: "select",
    service: "select_option",
    data: { entity_id: entity.entity_id, option },
    allowed: (now) => ready(now) && usable(now.controls[key]) && options(now.controls[key]).includes(option),
    confirmed: (now) => now.controls[key]?.state === option,
  };
}

export function options(entity: HassEntity | null | undefined): string[] {
  const list = entity?.attributes.options;
  return Array.isArray(list) ? list.filter((item): item is string => typeof item === "string") : [];
}

/** Fans take steps of ten percent; anything finer is rounded by the printer. */
export function fanPercent(entity: HassEntity | null | undefined): number | null {
  if (!available(entity)) return null;
  if (entity?.state === "off") return 0;
  const percent = asNumber(entity?.attributes.percentage);
  return percent === null ? null : Math.round(percent / 10) * 10;
}

const findNamed = (items: NamedEntity[], key: string) => items.find((item) => item.key === key)?.entity ?? null;

export function fanCommand(fan: NamedEntity, percent: number): PrinterCommand {
  const percentage = Math.min(100, Math.max(0, Math.round(percent / 10) * 10));
  return {
    id: `air.${fan.key}`,
    label: `${fan.label} fan`,
    domain: "fan",
    service: "set_percentage",
    data: { entity_id: fan.entity.entity_id, percentage },
    allowed: (now) => ready(now) && usable(findNamed(now.controls.fans, fan.key)),
    confirmed: (now) => fanPercent(findNamed(now.controls.fans, fan.key)) === percentage,
  };
}

export function toggleCommand(
  kind: "lights" | "switches",
  item: NamedEntity,
  on: boolean,
): PrinterCommand {
  // A light that never reports its state cannot confirm a change either.
  const reports = available(item.entity);
  return {
    id: `device.${item.key}`,
    label: item.label,
    domain: kind === "lights" ? "light" : "switch",
    service: on ? "turn_on" : "turn_off",
    data: { entity_id: item.entity.entity_id },
    // Lights and the camera also work without Developer LAN mode.
    allowed: (now) => usable(findNamed(now.controls[kind], item.key)),
    confirmed: reports
      ? (now) => findNamed(now.controls[kind], item.key)?.state === (on ? "on" : "off")
      : undefined,
  };
}

export type MachineAction = "beep" | "silence" | "alarm" | "refresh";

export function machineCommand(printer: PrinterEntities, action: MachineAction): PrinterCommand | null {
  const label = { beep: "Beep", silence: "Silence", alarm: "Fire alarm sound", refresh: "Refresh printer data" }[action];
  return press(`machine.${action}`, label, (now) => now.controls[action], printer);
}

export function filamentAnswerCommand(printer: PrinterEntities, answer: "retry" | "done"): PrinterCommand | null {
  return press(
    `answer.${answer}`,
    answer === "retry" ? "Retry loading" : "Filament is out",
    (now) => (answer === "retry" ? now.controls.retryFilament : now.controls.doneFilament),
    printer,
    { confirmed: (now) => ready(now) && !awaitingFilamentAnswer(now), timeoutMs: 30_000 },
  );
}

/** What to ask before it: `answerQuestion`. */
export function answerErrorCommand(printer: PrinterEntities, answer: ErrorAnswer): PrinterCommand | null {
  const code = printer.helper?.error?.code;
  if (!code) return null;
  return helperCommand(printer, {
    // With the code: the same answer to the next error is another command.
    id: `error.${code}.${answer.action}`,
    label: ERROR_ANSWERS[answer.action],
    feature: "answer_error",
    service: "answer_error",
    data: { code, action: answer.action, ...(answer.atPrinter ? { at_printer: true } : {}) },
    // An answer belongs to the error it was given to, never to the next one. These two let a paused print go on.
    allowed: (now) => now.helper?.error?.code === code &&
      now.helper.error.answers.some((item) => item.action === answer.action) &&
      (!["resume", "ignore"].includes(answer.action) || printerStatus(now) === "paused"),
    confirmed: (now) => !!now.helper && now.helper.error?.code !== code,
  });
}

const service = (
  id: string,
  label: string,
  name: string,
  data: Record<string, unknown>,
  rest: Omit<PrinterCommand, "id" | "label" | "domain" | "service" | "data">,
): PrinterCommand => ({ id, label, domain: INTEGRATION, service: name, data, ...rest });

export function moveCommand(printer: PrinterEntities, axis: "X" | "Y" | "Z", distance: number): PrinterCommand | null {
  const limit = axis === "Z" ? MAX_Z_JOG_MM : 100;
  if (!printer.deviceId || !Number.isInteger(distance) || !distance || Math.abs(distance) > limit) return null;
  return service("move.jog", `Move ${axis}`, "move_axis", { device_id: printer.deviceId, axis, distance }, { allowed: canMove });
}

export function homeCommand(printer: PrinterEntities): PrinterCommand | null {
  return printer.deviceId
    ? service("move.home", "Home", "move_axis", { device_id: printer.deviceId, axis: "Home" }, { allowed: canMove })
    : null;
}

export function extrudeCommand(printer: PrinterEntities, type: "Extrude" | "Retract"): PrinterCommand | null {
  return printer.deviceId
    ? service(`move.${type.toLowerCase()}`, type === "Extrude" ? "Push filament" : "Pull back", "extrude_retract",
        { device_id: printer.deviceId, type }, { allowed: canExtrude, response: true })
    : null;
}

export type Spool = AmsTray | ExternalSpool;

export function spools(printer: PrinterEntities): Spool[] {
  return [...printer.ams.flatMap((unit) => unit.trays), ...printer.external];
}

const spoolOf = (printer: PrinterEntities, id: string) => spools(printer).find((spool) => spool.id === id);

/** The integration never changes filament on these; it only writes the refusal to its log. */
export const changesFilament = (printer: PrinterEntities) => printer.model !== "X1E";
const FILAMENT_HINT = "Older printer firmware does not support this from Home Assistant.";

/** The nozzle this spool feeds. Null when it reaches both, or the printer does not say. */
export function nozzleFedBy(printer: PrinterEntities, spool: Spool): Nozzle | null {
  return nozzleLayout(printer).nozzles.find(({ units, spools: external }) =>
    external.some(({ id }) => id === spool.id) || units.some(({ trays }) => trays.some(({ id }) => id === spool.id))) ?? null;
}

/** The nozzle this spool's filament is in now. */
export function nozzleHolding(printer: PrinterEntities, spool: Spool): Nozzle | null {
  return nozzleLayout(printer).nozzles.find(({ loaded }) =>
    loaded && ("unit" in loaded ? loaded.tray : loaded.spool).id === spool.id) ?? null;
}

const amsWith = (printer: PrinterEntities, spool: Spool) =>
  printer.ams.find(({ trays }) => trays.some(({ id }) => id === spool.id));
const isDrying = (unit: AmsUnit) => `${unit.label} gives and takes no filament while it dries.`;

/** Why this spool cannot be loaded, apart from what the printer is doing. */
export function loadProblem(printer: PrinterEntities, spool: Spool): string | null {
  if (spool.empty && "slot" in spool) return "Put a spool in this tray to load it.";
  if (spool.empty || spool.nozzleMin === null || spool.nozzleMax === null) return "Set the filament first, then load it.";
  if (!helperCan(printer, "load_filament")) return null;
  const nozzle = nozzleFedBy(printer, spool);
  if (!nozzle) return "The printer does not say which nozzle this feeds. Load it at the printer.";
  // What is in the nozzle now goes back into its own AMS.
  const drying = [amsWith(printer, spool), nozzle.loaded && "unit" in nozzle.loaded ? nozzle.loaded.unit : undefined]
    .find((unit) => unit?.drying);
  return drying ? isDrying(drying) : null;
}

export function canLoad(printer: PrinterEntities, spool: Spool): boolean {
  return canMove(printer) && changesFilament(printer) && !spool.loaded && !loadProblem(printer, spool);
}

/** The side Bambu Control would empty; null leaves the unload to the integration, which names the AMS. */
function unloadSide(printer: PrinterEntities, spool: Spool): Side | null {
  if (!helperCan(printer, "unload_filament")) return null;
  return (nozzleHolding(printer, spool) ?? nozzleFedBy(printer, spool))?.side ?? null;
}

/**
 * Why this loaded spool cannot be unloaded, apart from what the printer is doing. The integration
 * unloads every external spool as the main (right) one, so on a dual-nozzle printer an unload of
 * the left external spool would reach the wrong nozzle.
 */
export function unloadProblem(printer: PrinterEntities, spool: Spool): string | null {
  if (unloadSide(printer, spool)) {
    const unit = amsWith(printer, spool);
    return unit?.drying ? isDrying(unit) : null;
  }
  return "nozzle" in spool && spool.nozzle === "left"
    ? "Unload this spool on the printer's screen. Home Assistant would unload the right nozzle instead."
    : null;
}

export function canUnload(printer: PrinterEntities, spool: Spool): boolean {
  return canMove(printer) && changesFilament(printer) && spool.loaded && !unloadProblem(printer, spool);
}

export function loadCommand(printer: PrinterEntities, spool: Spool, label: string): PrinterCommand | null {
  const follow: Pick<PrinterCommand, "allowed" | "confirmed" | "confirmedLate"> = {
    allowed: (now) => {
      const current = spoolOf(now, spool.id);
      return !!current && canLoad(now, current) && current.filamentId === spool.filamentId;
    },
    // Loading takes minutes. The printer starting to work on it is the confirmation.
    confirmed: (now) => ready(now) && (filamentBusy(now) || !!spoolOf(now, spool.id)?.loaded),
    confirmedLate: (now) => ready(now) && !!spoolOf(now, spool.id)?.loaded,
  };
  const name = { id: "filament.load", label: `Load ${label}` };
  return helperCan(printer, "load_filament")
    ? helperCommand(printer, { ...name, feature: "load_filament", service: "load_filament", data: { tray: spool.id }, ...follow })
    : service(name.id, name.label, "load_filament", { entity_id: spool.id }, { ...follow, timeoutMs: 45_000, hint: FILAMENT_HINT });
}

export function unloadCommand(printer: PrinterEntities, spool: Spool, label: string): PrinterCommand | null {
  const side = unloadSide(printer, spool);
  const empty = (now: PrinterEntities) => {
    const current = spoolOf(now, spool.id);
    return ready(now) && !!current?.reported && !current.loaded;
  };
  const follow: Pick<PrinterCommand, "allowed" | "confirmed" | "confirmedLate"> = {
    allowed: (now) => {
      const current = spoolOf(now, spool.id);
      return !!current && canUnload(now, current) && unloadSide(now, current) === side;
    },
    confirmed: (now) => (ready(now) && filamentBusy(now)) || empty(now),
    confirmedLate: empty,
  };
  const name = { id: "filament.unload", label: `Unload ${label}` };
  if (side) {
    return helperCommand(printer, { ...name, feature: "unload_filament", service: "unload_filament", data: { nozzle: side }, ...follow });
  }
  const deviceId = "deviceId" in spool ? spool.deviceId : amsWith(printer, spool)?.deviceId;
  return deviceId
    ? service(name.id, name.label, "unload_filament", { device_id: deviceId }, { ...follow, timeoutMs: 45_000, hint: FILAMENT_HINT })
    : null;
}

/** The nozzle can also change while a print is paused. */
export function canSelectNozzle(printer: PrinterEntities): boolean {
  const status = printerStatus(printer);
  return helperCan(printer, "select_nozzle") && (isIdleStatus(status) || status === "paused") && nothingMoves(printer);
}

export function selectNozzleCommand(printer: PrinterEntities, side: Side): PrinterCommand | null {
  return helperCommand(printer, {
    id: `move.nozzle_${side}`,
    label: `Use the ${side} nozzle`,
    feature: "select_nozzle",
    service: "select_nozzle",
    data: { nozzle: side },
    allowed: canSelectNozzle,
    confirmed: (now) => now.activeNozzle?.state === side,
    timeoutMs: 80_000,
  });
}

export const CALIBRATIONS = ["bed_leveling", "vibration", "motor_noise", "nozzle_offset", "high_temperature_bed"] as const;
export type Calibration = (typeof CALIBRATIONS)[number];

/** Filament in a nozzle would melt and leak during the high-temperature bed calibration. */
export function filamentInNozzle(printer: PrinterEntities): boolean {
  return nozzleLayout(printer).nozzles.some(({ loaded }) => !!loaded) ||
    [printer.leftFilament, printer.rightFilament].some((sensor) => sensor?.state === "on");
}

/** Null until something is chosen and someone has said that the plate is empty: the printer does not look. */
export function calibrateCommand(printer: PrinterEntities, chosen: Calibration[], plateIsEmpty: boolean): PrinterCommand | null {
  if (!chosen.length || !plateIsEmpty) return null;
  return helperCommand(printer, {
    id: "calibrate.start",
    label: "Calibration",
    feature: `calibrate_${chosen[0]}`,
    service: "calibrate",
    data: { ...Object.fromEntries(chosen.map((name) => [name, true])), plate_is_empty: true },
    allowed: (now) => canMove(now) && chosen.every((name) => supports(now, `calibrate_${name}`)) &&
      (!chosen.includes("high_temperature_bed") || !filamentInNozzle(now)),
    // The printer runs it as a job.
    confirmed: (now) => isActiveStatus(printerStatus(now)),
    timeoutMs: 80_000,
  });
}

export function readTagCommand(tray: AmsTray, label: string): PrinterCommand {
  return service("filament.tag", `Read tag of ${label}`, "read_rfid", { entity_id: tray.id }, {
    allowed: (now) => canMove(now) && !spoolOf(now, tray.id)?.loaded,
  });
}

export interface FilamentChoice {
  id: string;
  name: string;
  type: string;
  min: number;
  max: number;
}

/** The integration's catalogue: `{ GFA00: { name, filament_type, nozzle_temperature_range_low, … } }`. */
export function parseFilaments(response: unknown): FilamentChoice[] {
  if (!response || typeof response !== "object") return [];
  return Object.entries(response as Record<string, unknown>)
    .flatMap(([id, value]) => {
      const item = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
      const min = asNumber(item.nozzle_temperature_range_low);
      const max = asNumber(item.nozzle_temperature_range_high);
      const type = String(item.filament_type ?? "").trim();
      const name = String(item.name ?? "").trim();
      return name && type && min !== null && max !== null && min > 0 && max >= min
        ? [{ id, name, type, min, max }]
        : [];
    })
    .sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));
}

/** A tagged Bambu spool describes itself, and a spool in use must not change under a print. */
export function canEditFilament(printer: PrinterEntities, spool: Spool): boolean {
  return ready(printer) && !spool.tagged && isIdleStatus(printerStatus(printer)) && !filamentBusy(printer);
}

export function setFilamentCommand(spool: Spool, choice: FilamentChoice, color: string, label: string): PrinterCommand | null {
  const hex = /^#([0-9a-f]{6})$/i.exec(color)?.[1];
  if (!hex) return null;
  return service("filament.set", `Set filament of ${label}`, "set_filament", {
    entity_id: spool.id,
    tray_info_idx: choice.id,
    tray_color: `${hex.toUpperCase()}FF`,
    tray_type: choice.type,
    nozzle_temp_min: choice.min,
    nozzle_temp_max: choice.max,
  }, {
    allowed: (now) => {
      const current = spoolOf(now, spool.id);
      return !!current && canEditFilament(now, current);
    },
    confirmed: (now) => {
      const current = spoolOf(now, spool.id);
      return current?.filamentId === choice.id && current.color.toLowerCase() === color.toLowerCase();
    },
    timeoutMs: 30_000,
  });
}

/** Highest drying temperature by unit; null when the unit has no dryer. */
export function maxDryTemperature(unit: AmsUnit): number | null {
  if (unit.model === "AMS 2 Pro") return 65;
  if (unit.model === "AMS HT" || unit.model === "AMS 3H") return 85;
  return null;
}

export function dryingBlockedReasons(unit: AmsUnit): string[] {
  const list = unit.dryingBlocked?.attributes.reasons;
  const reasons = Array.isArray(list) ? list.map(String) :
    isUnavailable(unit.dryingBlocked?.state) ? [] : [String(unit.dryingBlocked?.state)];
  return reasons.filter((reason) => reason && reason !== "none");
}

export function canStartDrying(printer: PrinterEntities, unit: AmsUnit): boolean {
  return ready(printer) && !onFire(printer) && !!unit.deviceId && maxDryTemperature(unit) !== null && !unit.drying &&
    !dryingBlockedReasons(unit).length;
}

export interface DryingPlan {
  temperature: number;
  hours: number;
  rotate: boolean;
}

/**
 * Start from the loaded spools: the lowest safe temperature and the longest time any of them needs.
 * A spool without advice could be anything, so then the start is the unit's lowest temperature.
 */
export function dryingDefaults(unit: AmsUnit): DryingPlan & { limit: AmsTray | null; unadvised: AmsTray[] } {
  const loaded = unit.trays.filter((tray) => !tray.empty);
  const byHeat = loaded.filter((tray) => tray.dryTemperature !== null)
    .sort((a, b) => a.dryTemperature! - b.dryTemperature!);
  const hours = loaded.map((tray) => tray.dryHours ?? 0).reduce((a, b) => Math.max(a, b), 0);
  const max = maxDryTemperature(unit) ?? MIN_DRY_TEMPERATURE;
  const unadvised = loaded.filter((tray) => tray.dryTemperature === null);
  const advised = unadvised.length ? MIN_DRY_TEMPERATURE : byHeat[0]?.dryTemperature ?? MIN_DRY_TEMPERATURE;
  return {
    temperature: Math.min(max, Math.max(MIN_DRY_TEMPERATURE, advised)),
    hours: Math.min(MAX_DRY_HOURS, Math.max(1, Math.round(hours || 8))),
    rotate: false,
    limit: byHeat[0] ?? null,
    unadvised,
  };
}

const amsOf = (printer: PrinterEntities, unit: AmsUnit) =>
  printer.ams.find((item) => item.index === unit.index && item.deviceId === unit.deviceId);

export function startDryingCommand(unit: AmsUnit, plan: DryingPlan): PrinterCommand | null {
  const max = maxDryTemperature(unit);
  if (!unit.deviceId || max === null || plan.temperature < MIN_DRY_TEMPERATURE || plan.temperature > max ||
      plan.hours < 1 || plan.hours > MAX_DRY_HOURS) return null;
  return service("drying.start", `Dry ${unit.label}`, "start_filament_drying", {
    device_id: unit.deviceId,
    temp: plan.temperature,
    duration: plan.hours,
    rotate_tray: plan.rotate,
  }, {
    allowed: (now) => {
      const current = amsOf(now, unit);
      return !!current && canStartDrying(now, current);
    },
    confirmed: (now) => !!amsOf(now, unit)?.drying,
    timeoutMs: 60_000,
  });
}

export function stopDryingCommand(unit: AmsUnit): PrinterCommand | null {
  return unit.deviceId
    ? service("drying.stop", `Stop drying ${unit.label}`, "stop_filament_drying", { device_id: unit.deviceId }, {
        allowed: (now) => ready(now) && !!amsOf(now, unit)?.drying,
        confirmed: (now) => {
          const current = amsOf(now, unit);
          return ready(now) && !!current && available(current.dryingSensor) && !current.drying;
        },
        timeoutMs: 60_000,
      })
    : null;
}

export interface PrintObject {
  id: string;
  name: string;
  skipped: boolean;
}

export function printObjects(printer: PrinterEntities): PrintObject[] {
  const objects = printer.printableObjects?.attributes.objects;
  if (!objects || typeof objects !== "object") return [];
  const skippedList = printer.skippedObjects?.attributes.objects;
  const skipped = new Set(Array.isArray(skippedList) ? skippedList.map(String) : []);
  return Object.entries(objects as Record<string, unknown>)
    .filter(([id]) => /^\d+$/.test(id))
    .map(([id, name]) => ({ id, name: String(name || `Object ${id}`), skipped: skipped.has(id) }));
}

/** Skipping needs a running job and leaves at least one object; skipping everything is Stop. */
export function canSkip(printer: PrinterEntities): boolean {
  const status = printerStatus(printer);
  return ready(printer) && !!printer.deviceId && (status === "printing" || status === "paused") &&
    printObjects(printer).filter((object) => !object.skipped).length > 1;
}

export function skipCommand(printer: PrinterEntities, ids: string[]): PrinterCommand | null {
  const objects = printObjects(printer);
  const chosen = objects.filter((object) => ids.includes(object.id) && !object.skipped);
  const remaining = objects.filter((object) => !object.skipped && !ids.includes(object.id));
  if (!printer.deviceId || !chosen.length || !remaining.length) return null;
  const task = printer.task?.state;
  const start = printer.start?.state;
  // Earlier skips are repeated: harmless if the printer adds to its list, needed if it replaces it.
  const all = objects.filter((object) => object.skipped || chosen.includes(object)).map((object) => object.id);
  return service("job.skip", chosen.length === 1 ? "Skip object" : "Skip objects", "skip_objects",
    { device_id: printer.deviceId, objects: all.join(",") }, {
      allowed: (now) => {
        const current = printObjects(now);
        return canSkip(now) && now.task?.state === task && now.start?.state === start &&
          chosen.every((object) => current.some((item) => item.id === object.id && item.name === object.name)) &&
          current.some((item) => !item.skipped && !all.includes(item.id));
      },
      confirmed: (now) => {
        const current = printObjects(now);
        return chosen.every((object) => current.find((item) => item.id === object.id)?.skipped);
      },
      timeoutMs: 45_000,
    });
}
