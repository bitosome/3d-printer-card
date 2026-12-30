/**
 * Everything the Control page heats: what can be set now, the commands that set it, and what has
 * to be asked first.
 *
 * Bambu Control sets each nozzle, the bed and the chamber. Without it there is one nozzle, the
 * active one, through the number entities of the Bambu Lab integration.
 */
import { helperCan, helperCommand, type HelperFeature } from "./bambu-control.js";
import {
  MIN_EXTRUDE_TEMPERATURE,
  numberCommand,
  reached,
  targetBounds,
  usable,
  type PrinterCommand,
  type TemperatureTarget,
} from "./commands.js";
import { available, entityNumber, isActiveStatus, printerStatus, unitOf } from "./model.js";
import { nozzleLayout } from "./nozzles.js";
import { isCalibrating } from "./prints.js";
import type { HassEntity, PrinterEntities } from "./types";

/** A field of `set_temperatures`; "nozzle" is the one nozzle of a printer that has no sides. */
export type Zone = "left_nozzle" | "right_nozzle" | "nozzle" | "bed" | "chamber";

/** Targets that differ from what the printer reports, in the unit of their heater. */
export type HeatChanges = ReadonlyMap<Zone, number>;

export interface Heater {
  zone: Zone;
  label: string;
  current: HassEntity | null;
  /** Reports the target. */
  report: HassEntity;
  unit: string;
  /** Whole degrees, as the printer takes them; null when it does not say. */
  target: number | null;
  off: number;
  /** The first step up from off. */
  warm: number;
  max: number;
  /** The nozzle in use. */
  selected: boolean;
  /** Set through Bambu Control; null means the number entity `key`. */
  feature: HelperFeature | null;
  key: TemperatureTarget;
}

/** °C. The chamber heats from here; below it a warm chamber needs no question either. */
export const CHAMBER_HEATS_FROM = 40;
const WARM: Record<TemperatureTarget, number> = {
  nozzleTarget: MIN_EXTRUDE_TEMPERATURE,
  bedTarget: 40,
  chamberTarget: CHAMBER_HEATS_FROM,
};

const partOf = (key: TemperatureTarget) => key.replace("Target", "") as "nozzle" | "bed" | "chamber";

const isFahrenheit = (unit: string) => /F$/.test(unit);
const fromCelsius = (value: number, unit: string) => isFahrenheit(unit) ? Math.round((value * 9) / 5 + 32) : value;
const toCelsius = (value: number, unit: string) => Math.round(isFahrenheit(unit) ? ((value - 32) * 5) / 9 : value);

export function heaters(printer: PrinterEntities): Heater[] {
  const { controls, helper } = printer;
  const rows: Heater[] = [];
  const add = (
    zone: Zone, label: string, key: TemperatureTarget, current: HassEntity | null, sensor: HassEntity | null, selected = false,
  ) => {
    const feature: HelperFeature = `${partOf(key)}_temperature`;
    const helped = !!sensor && available(sensor) && helperCan(printer, feature);
    const report = helped ? sensor : controls[key];
    if (!report) return;
    const unit = unitOf(report) || "°C";
    const target = entityNumber(report);
    rows.push({
      zone, label, key, current, report, unit, selected,
      target: target === null || !usable(report) ? null : Math.round(target),
      off: fromCelsius(0, unit),
      warm: fromCelsius(WARM[key], unit),
      max: helped ? fromCelsius(helper!.limits[partOf(key)], unit) : targetBounds(report).max,
      feature: helped ? feature : null,
    });
  };
  const nozzles = helperCan(printer, "nozzle_temperature")
    ? nozzleLayout(printer).nozzles.filter(({ side, target }) => side && available(target)) : [];
  for (const nozzle of nozzles) {
    add(`${nozzle.side!}_nozzle`, nozzle.label, "nozzleTarget", nozzle.temperature, nozzle.target, nozzle.selected);
  }
  if (!nozzles.length) {
    const side = printer.activeNozzle?.state;
    const known = side === "left" || side === "right";
    add(known ? `${side}_nozzle` : "nozzle", known ? `${side === "left" ? "Left" : "Right"} nozzle` : "Nozzle",
      "nozzleTarget", printer.nozzle, null, true);
  }
  add("bed", "Bed", "bedTarget", printer.bed, printer.bedTarget);
  add("chamber", "Chamber", "chamberTarget", printer.chamber, printer.chamberTarget);
  return rows;
}

/** The closest target the heater accepts. */
export function heatWithin(heater: Heater, value: number): number {
  const { off, warm, max } = heater;
  const whole = Math.min(max, Math.max(off, Math.round(value)));
  // Bambu Control refuses a chamber between off and its lowest temperature.
  return heater.zone === "chamber" && heater.feature && whole > off && whole < warm ? warm : whole;
}

/** Steps of five degrees. Between off and the first useful temperature there is nothing to stop at. */
export function heatStep(heater: Heater, value: number, direction: number): number {
  const { off, warm, max } = heater;
  if (direction > 0) return Math.min(max, value < warm ? warm : Math.floor(value / 5) * 5 + 5);
  const next = Math.ceil(value / 5) * 5 - 5;
  return next < warm ? off : next;
}

export interface HeatPreset {
  name: string;
  nozzle: number;
  bed: number;
  chamber: number;
}

/** °C: middle values that suit most filaments of the type. */
export const HEAT_PRESETS: readonly HeatPreset[] = [
  { name: "PLA", nozzle: 220, bed: 60, chamber: 0 },
  { name: "PETG", nozzle: 245, bed: 70, chamber: 0 },
  { name: "ASA", nozzle: 260, bed: 90, chamber: 60 },
];

/** What a preset fills in: the nozzle in use, the bed and the chamber. The other nozzle stays as it is. */
export function presetTargets(rows: readonly Heater[], preset: HeatPreset): Map<Zone, number> {
  return new Map(rows
    .filter(({ key, selected }) => key !== "nozzleTarget" || selected)
    .map((row) => [row.zone, heatWithin(row, fromCelsius(preset[partOf(row.key)], row.unit))]));
}

const changed = (printer: PrinterEntities, changes: HeatChanges) => heaters(printer)
  .filter((row) => changes.has(row.zone))
  .map((row) => ({ ...row, value: heatWithin(row, changes.get(row.zone)!) }));

/** One command for everything Bambu Control sets, because it carries out one at a time; else one per entity. */
export function heatCommands(printer: PrinterEntities, changes: HeatChanges): PrinterCommand[] {
  const rows = changed(printer, changes);
  const helped = rows.filter(({ feature }) => feature);
  const commands = rows.filter(({ feature }) => !feature)
    .map(({ key, label, value }) => numberCommand(`temperature.${key}`, `${label} target`, key, value, printer));
  if (helped.length) {
    commands.unshift(helperCommand(printer, {
      id: "temperature.set",
      label: helped.length === 1 ? `${helped[0].label} target` : "Temperatures",
      feature: helped[0].feature!,
      service: "set_temperatures",
      data: Object.fromEntries(helped.map(({ zone, value, unit }) => [zone, toCelsius(value, unit)])),
      allowed: (now) => helped.every(({ feature }) => helperCan(now, feature!)),
      confirmed: (now) => {
        const reports = heaters(now);
        return helped.every(({ zone, value }) => reached(reports.find((row) => row.zone === zone)?.report, value));
      },
    }));
  }
  return commands.filter((command): command is PrinterCommand => !!command);
}

/** Heaters that are on, all switched off. */
export function allOff(rows: readonly Heater[]): Map<Zone, number> {
  return new Map(rows.filter(({ target, off }) => target !== null && target > off).map(({ zone, off }) => [zone, off]));
}

export interface HeatQuestion {
  title: string;
  body: string;
  action: string;
  destructive: boolean;
}

const list = (items: string[]) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Asked before less heat during a print, a warm chamber, and everything off. Null: nothing to ask. */
export function heatQuestion(printer: PrinterEntities, changes: HeatChanges, everything = false): HeatQuestion | null {
  const rows = changed(printer, changes);
  const lowered = isActiveStatus(printerStatus(printer))
    ? rows.filter(({ zone, value, target }) => zone !== "chamber" && value < (target ?? 0)) : [];
  const warm = rows.find(({ zone, value, unit }) => zone === "chamber" && toCelsius(value, unit) >= CHAMBER_HEATS_FROM);
  if (!everything && !lowered.length && !warm) return null;
  const state = ({ value, off, unit }: (typeof rows)[number]) => value <= off ? "off" : `${value} ${unit}`;
  // Without Bambu Control only the active nozzle can be set.
  const settable = heaters(printer).map(({ zone }) => zone);
  const hot = !everything || settable.includes("nozzle") ? [] : nozzleLayout(printer).nozzles
    .filter(({ side, heated }) => side && heated && !settable.includes(`${side}_nozzle`));
  const [only, ...others] = rows;
  const name = only?.label.toLowerCase();
  const risks = [
    lowered.some(({ key }) => key === "nozzleTarget") ? "stop filament from flowing" : "",
    lowered.some(({ zone }) => zone === "bed") ? "make the part come loose" : "",
  ].filter(Boolean);
  const body = [
    everything
      ? `The ${list(rows.map(({ label }) => label.toLowerCase()))} cool${others.length ? "" : "s"} down.`
      : others.length ? `This sets the ${list(rows.map((row) => `${row.label.toLowerCase()} to ${state(row)}`))}.` : "",
    ...hot.map(({ label, target }) => `The ${label.toLowerCase()} stays at ${entityNumber(target)} ${unitOf(target) || "°C"}. Turn it off at the printer, or here once it is the active nozzle.`),
    !risks.length ? "" : isCalibrating(printer) ? "A calibration is in progress. It can fail with less heat."
      : `A print is in progress. Less heat can ${list(risks)} and ruin the print.`,
    warm ? "The chamber stays warm until it is turned off. PLA and PETG can soften and clog a nozzle in a warm chamber." : "",
  ].filter(Boolean).join(" ");
  const [title, action] = everything ? ["Turn all heating off?", "Turn all off"]
    : others.length ? ["Change the temperatures?", "Set temperatures"]
      : warm ? [`Heat the chamber to ${state(only)}?`, "Heat the chamber"]
        : state(only) === "off" ? [`Turn off ${name} heating?`, "Turn off heating"]
          : [`Lower ${name} target?`, `Lower to ${state(only)}`];
  return { title, body, action, destructive: lowered.length > 0 };
}
