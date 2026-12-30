/** What the pages about saved prints show, and the command that starts one. Pure, so it is tested without a browser. */
import {
  helperCommand,
  isStarting,
  type PrintList,
  type PrintStart,
  type Reason,
  type SavedPrint,
  type StartPlan,
  type Timelapse,
} from "./bambu-control.js";
import type { PrinterCommand } from "./commands";
import { formatNumber, formatPercent, isActiveStatus, printerStatus, type FormatContext, type Tone } from "./model.js";
import type { AmsTray, ExternalSpool, PrinterEntities } from "./types";

// The list ----------------------------------------------------------------------

export const ALL = "all";
export const OTHER = "other";
export const TIMELAPSES = "timelapses";

/** Materials as choices of their own; more would not fit next to each other on a phone. */
const MATERIAL_CHOICES = 3;

export const materials = (print: SavedPrint): string[] => [...new Set(print.filaments.map(({ type }) => type))];

/** The materials with a choice of their own, the most used first. */
function namedMaterials(prints: readonly SavedPrint[]): string[] {
  const counts = new Map<string, number>();
  for (const type of prints.flatMap(materials)) counts.set(type, (counts.get(type) ?? 0) + 1);
  const types = [...counts].sort(([a, first], [b, second]) => second - first || a.localeCompare(b)).map(([type]) => type);
  return types.length > MATERIAL_CHOICES ? types.slice(0, MATERIAL_CHOICES - 1) : types;
}

/** What the list can be narrowed to. Empty when there is nothing to choose. */
export function printFilters({ prints, timelapses }: PrintList): { value: string; label: string }[] {
  const named = namedMaterials(prints);
  const rest = prints.some((print) => materials(print).some((type) => !named.includes(type)));
  const choices = [
    { value: ALL, label: "All" },
    ...named.map((type) => ({ value: `material:${type}`, label: type })),
    ...(rest ? [{ value: OTHER, label: "Other" }] : []),
  ];
  const narrowed = choices.length > 2 ? choices : choices.slice(0, 1);
  return timelapses.length ? [...narrowed, { value: TIMELAPSES, label: "Timelapses" }] : narrowed.length > 1 ? narrowed : [];
}

/** "SKÅDIS" is found by "skadis". */
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const holds = (query: string, ...texts: (string | null)[]) => {
  const text = plain(texts.filter(Boolean).join(" "));
  return plain(query).split(/\s+/).every((word) => text.includes(word));
};

export function findPrints(prints: readonly SavedPrint[], query: string, filter: string): SavedPrint[] {
  const named = filter === OTHER ? namedMaterials(prints) : [];
  return prints.filter((print) => {
    const types = materials(print);
    const wanted = filter === OTHER ? types.some((type) => !named.includes(type))
      : !filter.startsWith("material:") || types.includes(filter.slice("material:".length));
    return wanted && holds(query, print.title, print.plate_name, ...types);
  });
}

export const findTimelapses = (timelapses: readonly Timelapse[], query: string): Timelapse[] =>
  timelapses.filter(({ title }) => holds(query, title));

/** Its file has more plates than this one. */
export const hasMorePlates = (print: SavedPrint, prints: readonly SavedPrint[]): boolean =>
  prints.some(({ path, plate }) => path === print.path && plate !== print.plate);

/** The plate's name, or its number where the file has several. */
export const plateLabel = (print: SavedPrint, prints: readonly SavedPrint[]): string =>
  print.plate_name || (hasMorePlates(print, prints) ? `Plate ${print.plate}` : "");

/** A name without the characters that files cannot have, as the slicer leaves them out. */
const nameKey = (name: string) => name.replace(/[<>[\]:/\\|?*"]/g, "").trim().toLowerCase();
/** "cache/427584-Name.gcode.3mf" → "427584-Name" */
const fileName = ({ path }: SavedPrint) => path.replace(/^.*\//, "").replace(/(\.gcode)?\.3mf$/i, "");
/** The size that the Bambu Lab integration puts in front of a file's name. */
const withoutSize = (name: string) => name.replace(/^\d{5,}-/, "");
/** "20261230-Vase" */
const DATED = /^(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])-/;

/** Every row of the history asks for a name at every update, so the names of a list are read once. */
const names = new WeakMap<readonly SavedPrint[], Map<string, SavedPrint>>();

function namesOf(prints: readonly SavedPrint[]): Map<string, SavedPrint> {
  let found = names.get(prints);
  if (!found) {
    names.set(prints, found = new Map());
    for (const name of [fileName, (print: SavedPrint) => withoutSize(fileName(print)), ({ title }: SavedPrint) => title]) {
      for (const print of prints) {
        const key = nameKey(name(print));
        if (key && !found.has(key)) found.set(key, print);
      }
    }
  }
  return found;
}

/** The saved print with the name that the printer shows: the very file, else the newest of that name, else of that title. */
export const printNamed = (prints: readonly SavedPrint[], task: string): SavedPrint | null =>
  namesOf(prints).get(nameKey(task)) ?? null;

/** The printer runs a calibration as a job of this name. */
export const isCalibration = (task: string | null | undefined): boolean => !!task && /auto_cali_for_user/i.test(task);

/** The printer then says that it prints, and which tray is in use, but nothing is printed. */
export const isCalibrating = (printer: PrinterEntities): boolean =>
  isActiveStatus(printerStatus(printer)) && isCalibration(printer.task?.state);

/** What to call a print that only its name on the printer tells about. `sized`: Bambu Control may have named it after its file. */
export function taskTitle(task: string, sized: boolean): string {
  if (isCalibration(task)) return "Calibration";
  const name = task.trim();
  return sized && !DATED.test(name) ? withoutSize(name) : name;
}

/** The start is about this plate, or about some plate of this file when it is not told which. */
export const isAbout = (start: PrintStart, { path, plate }: Pick<SavedPrint, "path" | "plate">): boolean =>
  start.path === path && (start.plate === null || start.plate === plate);

/** Why it cannot be printed here, whatever the printer does now; the whole reason is on its own page. */
export const shortProblem = ({ problem }: SavedPrint): string =>
  problem && problem.code !== "not_ready" ? /^.*?[.!?](?=\s|$)/.exec(problem.message)?.[0] ?? problem.message : "";

export const formatGrams = (grams: number, format: FormatContext): string =>
  grams < 1 ? "<1 g" : `${formatNumber(grams, 0, format)} g`;

// The start page ------------------------------------------------------------------

export type Switch = "auto" | "on" | "off";

/** What the person has chosen for one start. */
export interface StartChoices {
  /** Tray entity by filament number. */
  trays: ReadonlyMap<number, string>;
  bedLeveling: Switch;
  flowCalibration: Switch;
  timelapse: boolean;
  plateIsEmpty: boolean;
}

/** Everything on the printer that a plan, or the look at the plate, depends on. When it changes, both are asked for again. */
export function planKey(printer: PrinterEntities): string {
  const { helper } = printer;
  const spool = (item: AmsTray | ExternalSpool) =>
    [item.id, item.reported, item.empty, item.type, item.color, item.remainEnabled ? item.remain : null];
  return JSON.stringify([
    helper?.state, helper?.error?.code, helper?.blocked, helper?.nozzles, isStarting(helper?.start), printerStatus(printer),
    printer.task?.state, printer.start?.state,
    printer.filamentChange?.state, printer.activeNozzle?.state, printer.toolModule?.state, printer.sdCard?.state,
    printer.door?.state, printer.topCover?.state,
    printer.ams.map((unit) => [unit.drying, unit.connectedNozzle?.state, unit.trays.map(spool)]),
    printer.external.map((item) => [item.nozzle, ...spool(item)]),
  ]);
}

/** The tray of each filament: the chosen one while it still fits, else the one Bambu Control suggests. */
export function fittingTrays(plan: StartPlan, chosen: ReadonlyMap<number, string>): Map<number, string> {
  return new Map(plan.filaments.flatMap(({ filament, trays, suggested }) => {
    const fits = [chosen.get(filament), suggested].find((id) => trays.some((tray) => tray.fits && tray.entity_id === id));
    return fits ? [[filament, fits] as const] : [];
  }));
}

/** A plan's own warnings are about the trays it suggests; these are about the tray itself. */
const TRAY_WARNINGS = ["low_filament", "amount_unknown", "color_differs"];

/** What to know about these trays, by filament, and what else to know. */
export function planWarnings(plan: StartPlan, chosen: ReadonlyMap<number, string>): { trays: Map<number, Reason[]>; other: Reason[] } {
  const trays = new Map(plan.filaments.map(({ filament, trays: options }) =>
    [filament, options.find((tray) => tray.entity_id === chosen.get(filament))?.warnings ?? []] as const));
  const told = [...trays.values()].flat().map(({ message }) => message);
  const asSuggested = plan.filaments.every(({ filament, suggested }) => chosen.get(filament) === suggested);
  return {
    trays,
    other: [
      ...plan.warnings.filter(({ code, message }) => !TRAY_WARNINGS.includes(code) || (asSuggested && !told.includes(message))),
      ...(asSuggested ? [] : sharedTrays(plan, chosen, trays)),
    ],
  };
}

/** Trays that several filaments print from and that are not enough for all: Bambu Control adds them up only for its own suggestion. */
function sharedTrays(plan: StartPlan, chosen: ReadonlyMap<number, string>, warned: ReadonlyMap<number, Reason[]>): Reason[] {
  return [...new Set(chosen.values())].flatMap((id) => {
    const users = plan.filaments.filter(({ filament }) => chosen.get(filament) === id);
    const tray = users[0]?.trays.find(({ entity_id }) => entity_id === id);
    if (users.length < 2 || !tray || tray.ams === null || tray.remain === null) return [];
    if (users.some(({ grams, filament }) => grams === null || warned.get(filament)?.some(({ code }) => code === "low_filament"))) return [];
    const needed = users.reduce((sum, { grams }) => sum + grams!, 0);
    // As Bambu Control reckons: nobody knows the size of the spool, most hold 1 kg.
    const left = tray.remain * 10;
    return needed <= left ? [] : [{
      code: "low_filament",
      message: `AMS ${tray.ams} tray ${tray.tray} has ${tray.remain}% left, about ${left} g if it was a 1 kg spool. These filaments need ${Math.round(needed)} g together.`,
    }];
  });
}

export function startPrintCommand(
  printer: PrinterEntities,
  print: Pick<SavedPrint, "path" | "plate">,
  choices: StartChoices,
  allowed: PrinterCommand["allowed"],
): PrinterCommand | null {
  const before = printer.helper?.start.id;
  return helperCommand(printer, {
    id: "start.print",
    label: "Start print",
    feature: "start_print",
    service: "start_print",
    data: {
      path: print.path,
      plate: print.plate,
      trays: Object.fromEntries(choices.trays),
      bed_leveling: choices.bedLeveling,
      flow_calibration: choices.flowCalibration,
      timelapse: choices.timelapse,
      plate_is_empty: choices.plateIsEmpty,
    },
    allowed,
    // From here on the start has a life of its own in Home Assistant, and `PrintStart` tells it.
    confirmed: (now) => !!now.helper && isAbout(now.helper.start, print) && now.helper.start.id !== before,
  });
}

// The start under way ----------------------------------------------------------------

/** What a start is doing now, and how full its bar is. */
export function startStep(start: PrintStart | undefined, format: FormatContext): { text: string; value: number | null } {
  switch (start?.state) {
    case "uploading":
      return {
        text: `Sending the file${start.progress === null ? "" : `, ${formatPercent(start.progress, format)}`}`,
        value: start.progress,
      };
    case "starting":
      return { text: "Waiting for the printer to begin", value: 100 };
    default:
      return { text: "Checking the printer", value: 0 };
  }
}

/** The print runs, but perhaps not from the chosen trays. This matters while it prints. */
export const runsWrong = ({ state, code }: PrintStart): boolean =>
  (state === "failed" || state === "unconfirmed") && (code === "wrong_trays" || code === "trays_unknown");

const MINUTE = 60_000;
/** `changedAt` is told in whole seconds. */
const SLACK = 5_000;

/**
 * This start became the print of this name that began then, and ended then if that is known. Bambu Control tells how a
 * start went at most a minute and a half after the print began, and the Bambu Lab integration rounds that time down to
 * the minute.
 */
export function became(start: PrintStart, task: string, begun: number | null, ended: number | null = null): boolean {
  const { state, changedAt } = start;
  if (!task || start.taskName !== task || begun === null || changedAt === null) return false;
  // This is told while the print runs, so what begins later is another print.
  const runs = state === "started" || runsWrong(start);
  if (!runs && state !== "starting" && state !== "unconfirmed") return false;
  return begun > changedAt - 3 * MINUTE && begun < changedAt + (runs ? SLACK : MINUTE) &&
    (ended === null || ended > changedAt - SLACK);
}

/** The printer has this print: from here on its own status says how it goes. */
export function hasBegun(printer: PrinterEntities): boolean {
  const start = printer.helper?.start;
  if (!start) return false;
  return start.state === "started" || (isActiveStatus(printerStatus(printer)) &&
    (start.state === "starting" || start.state === "unconfirmed" || runsWrong(start)));
}

/** What to tell about a start that is over and did not simply become a print. */
export function startOutcome(start: PrintStart): { title: string; message: string; tone: Tone } | null {
  const name = start.title ? `“${start.title}”` : "The print";
  if (runsWrong(start)) {
    return { title: `Check ${start.title ? name : "the print"} now`, message: start.message, tone: start.state === "failed" ? "error" : "warning" };
  }
  switch (start.state) {
    case "failed":
      return { title: `${name} did not start`, message: start.message || "Home Assistant gave no reason.", tone: "error" };
    case "unconfirmed":
      return {
        title: `${name} may not have started`,
        message: start.message || "The printer has not confirmed it. Look at the printer before trying again.",
        tone: "warning",
      };
    case "cancelled":
      // Without a reason, someone cancelled it.
      return start.message ? { title: `${name} did not start`, message: start.message, tone: "warning" } : null;
    default:
      return null;
  }
}
