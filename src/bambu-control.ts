/**
 * Client of Bambu Control (`bambu_control`), the integration that sends the printer commands
 * `bambu_lab` lacks. Names and shapes follow its docs/contract.md.
 *
 * It is optional. Without it `PrinterEntities.helper` is null and the card works with `bambu_lab`
 * alone. Nothing here decides whether a command is safe: Bambu Control checks that itself, on
 * the printer's live state, at the moment of sending.
 */
import type { PrinterCommand } from "./commands";
import { errorText } from "./error-text.js";
import type { HassEntity, HomeAssistant, PrinterEntities, Registry } from "./types";

const DOMAIN = "bambu_control";

export type Side = "left" | "right";

/** What the installed Bambu Control can do; a newer one may list more. */
export type HelperFeature =
  | "start_print"
  | "nozzle_temperature"
  | "bed_temperature"
  | "chamber_temperature"
  | "select_nozzle"
  | "load_filament"
  | "unload_filament"
  | "answer_error"
  | "calibrate_bed_leveling"
  | "calibrate_vibration"
  | "calibrate_motor_noise"
  | "calibrate_nozzle_offset"
  | "calibrate_high_temperature_bed";

export type HelperState =
  | "ready"
  | "starting"
  | "offline"
  | "signing_required"
  | "untested_version"
  | "unavailable_integration"
  /** Bambu Control itself is installed but not running. */
  | "unavailable";

export type StartState =
  | "idle"
  | "checking"
  | "uploading"
  | "starting"
  | "started"
  | "failed"
  | "unconfirmed"
  | "cancelled";

/** The print start in progress, or the last one. */
export interface PrintStart {
  state: StartState;
  id: string;
  path: string;
  /** Null when Bambu Control does not tell. */
  plate: number | null;
  title: string;
  /** The name the printer was given; its task sensor shows this one. Empty until the printer has been told. */
  taskName: string;
  /** 0–100 while the file is sent. */
  progress: number | null;
  /** Why it failed or was not confirmed. */
  code: string;
  message: string;
  changedAt: number | null;
}

export type ErrorAction = "ignore" | "retry" | "done" | "dismiss" | "resume";

export interface ErrorAnswer {
  action: ErrorAction;
  /** Only after someone looked at the printer. */
  atPrinter: boolean;
}

/** The error that blocks the printer now, with the answers it accepts. */
export interface BlockingError {
  code: string;
  message: string;
  answers: ErrorAnswer[];
}

export interface Helper {
  deviceId: string;
  state: HelperState;
  supports: readonly string[];
  /** Highest temperatures, in °C. */
  limits: { nozzle: number; bed: number; chamber: number };
  nozzles: Partial<Record<Side, { diameter: number | null; flow: string | null }>>;
  start: PrintStart;
  error: BlockingError | null;
  /** Codes of what keeps the printer from starting any print now. */
  blocked: readonly string[];
}

export interface PlateFilament {
  filament: number;
  type: string;
  color: string | null;
  grams: number | null;
  nozzle: Side | null;
}

export interface Reason {
  code: string;
  message: string;
}

/** One sliced plate that Home Assistant has kept. */
export interface SavedPrint {
  /** With `plate`, the key for a plan and a start. */
  path: string;
  plate: number;
  title: string;
  plate_name: string | null;
  saved_at: string;
  size: number;
  seconds: number | null;
  grams: number | null;
  filaments: PlateFilament[];
  plate_type: string | null;
  plate_type_name: string | null;
  objects: number;
  picture: string | null;
  /** Why it can never start on this printer as it is now. */
  problem: Reason | null;
}

export interface Timelapse {
  id: string;
  title: string;
  saved_at: string;
  size: number;
  picture: string | null;
  url: string;
}

export interface PrintList {
  /** Newest first. */
  prints: SavedPrint[];
  timelapses: Timelapse[];
  /** Files that could not be read. */
  skipped: number;
}

export interface PlanTray {
  entity_id: string;
  ams: number | null;
  tray: number | null;
  external: Side | null;
  type: string | null;
  name: string | null;
  color: string | null;
  remain: number | null;
  fits: boolean;
  reason: "material" | "empty" | "unknown_material" | "drying" | null;
  /** What to know when this tray is chosen; the plan's own warnings are about the suggested ones. */
  warnings?: Reason[];
}

export interface StartPlan {
  print: SavedPrint;
  filaments: (PlateFilament & { suggested: string | null; trays: PlanTray[] })[];
  /** Not empty: this print cannot start now. */
  blocked: Reason[];
  warnings: Reason[];
}

// The three sensors -------------------------------------------------------------

type SensorKey = "control" | "print_start" | "printer_error";

type SensorIds = Partial<Record<SensorKey, string>>;

const sensorCache = new Map<string, { entities: Registry["entities"]; ids: SensorIds }>();

function sensorIds({ entities }: Registry, deviceId: string): SensorIds {
  const cached = sensorCache.get(deviceId);
  // Home Assistant replaces this object only when the registry changes, not on state updates.
  if (cached && cached.entities === entities) return cached.ids;
  const ids: SensorIds = {};
  for (const [id, entry] of Object.entries(entities ?? {})) {
    if (entry.platform === DOMAIN && entry.device_id === deviceId && entry.translation_key) {
      ids[entry.translation_key as SensorKey] = id;
    }
  }
  sensorCache.set(deviceId, { entities, ids });
  return ids;
}

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");
const number = (value: unknown): number | null => {
  const result = typeof value === "number" ? value : typeof value === "string" && value ? Number(value) : NaN;
  return Number.isFinite(result) ? result : null;
};
const known = (entity: HassEntity | undefined): entity is HassEntity =>
  !!entity && entity.state !== "unavailable" && entity.state !== "unknown";

function readStart(entity: HassEntity | undefined): PrintStart {
  const attributes = known(entity) ? entity.attributes : {};
  return {
    state: known(entity) ? (entity.state as StartState) : "idle",
    id: text(attributes.start_id),
    path: text(attributes.path),
    plate: number(attributes.plate),
    title: text(attributes.title),
    taskName: text(attributes.task_name),
    progress: number(attributes.progress),
    code: text(attributes.code),
    message: text(attributes.message),
    changedAt: Date.parse(text(attributes.changed_at)) || null,
  };
}

function readError(entity: HassEntity | undefined): BlockingError | null {
  if (!known(entity) || entity.state === "none") return null;
  const { actions } = entity.attributes;
  return {
    code: entity.state,
    message: text(entity.attributes.message),
    answers: (Array.isArray(actions) ? actions : [])
      .filter((item) => item?.action in ERROR_ANSWERS)
      .map((item) => ({ action: item.action as ErrorAction, atPrinter: item.at_printer !== false })),
  };
}

/** Bambu Control's side of this printer, or null when it is not installed. */
export function findHelper(
  states: Record<string, HassEntity>,
  registry: Registry | undefined,
  deviceId: string | null,
): Helper | null {
  if (!registry?.entities || !deviceId) return null;
  const ids = sensorIds(registry, deviceId);
  const control = ids.control ? states[ids.control] : undefined;
  if (!control) return null;
  const { attributes } = control;
  const limits = (attributes.limits ?? {}) as Partial<Helper["limits"]>;
  return {
    deviceId,
    state: known(control) ? (control.state as HelperState) : "unavailable",
    supports: Array.isArray(attributes.supports) ? attributes.supports.map(String) : [],
    limits: { nozzle: limits.nozzle ?? 0, bed: limits.bed ?? 0, chamber: limits.chamber ?? 0 },
    nozzles: (attributes.nozzles ?? {}) as Helper["nozzles"],
    start: readStart(states[ids.print_start ?? ""]),
    error: readError(states[ids.printer_error ?? ""]),
    blocked: Array.isArray(attributes.blocked) ? attributes.blocked.map(String) : [],
  };
}

/** Bambu Control has this command. Whether the printer takes it now is another question. */
export const supports = (printer: PrinterEntities | null, feature: HelperFeature): boolean =>
  !!printer?.helper?.supports.includes(feature);

/** Bambu Control can send this now. While it cannot, the card does what the Bambu Lab integration alone allows. */
export const helperCan = (printer: PrinterEntities | null, feature: HelperFeature): boolean =>
  printer?.helper?.state === "ready" && supports(printer, feature);

const NOT_READY: Record<Exclude<HelperState, "ready">, string> = {
  starting: "Bambu Control is still starting. Wait a moment.",
  offline: "The printer is offline.",
  signing_required: "Turn on Developer LAN mode on the printer.",
  untested_version:
    "Bambu Control does not know this version of the Bambu Lab integration yet, so it sends nothing. Update Bambu Control.",
  unavailable_integration: "The Bambu Lab integration is not running in Home Assistant.",
  unavailable: "Bambu Control is not running in Home Assistant.",
};

/** Why Bambu Control sends nothing now, or null when it can. */
export function helperReason(helper: Helper): string | null {
  return helper.state === "ready" ? null : (NOT_READY[helper.state] ?? "Bambu Control is not ready.");
}

// Reads -------------------------------------------------------------------------

async function read<T>(hass: HomeAssistant, message: { type: string; [key: string]: unknown }): Promise<T> {
  try {
    if (!hass.callWS) throw new Error(NOT_READY.unavailable);
    return await hass.callWS<T>(message);
  } catch (error) {
    if ((error as { code?: string } | null)?.code === "unknown_command") throw new Error(NOT_READY.unavailable);
    throw new Error(errorText(error));
  }
}

export const fetchPrints = (hass: HomeAssistant, helper: Helper): Promise<PrintList> =>
  read(hass, { type: `${DOMAIN}/prints`, device_id: helper.deviceId });

export const fetchPlan = (hass: HomeAssistant, helper: Helper, print: Pick<SavedPrint, "path" | "plate">): Promise<StartPlan> =>
  read(hass, { type: `${DOMAIN}/plan`, device_id: helper.deviceId, path: print.path, plate: print.plate });

// Commands ----------------------------------------------------------------------

export interface HelperRequest extends Pick<PrinterCommand, "id" | "label" | "confirmed" | "confirmedLate" | "timeoutMs" | "hint"> {
  feature: HelperFeature;
  service: string;
  data?: Record<string, unknown>;
  /** The card's own conditions, on top of Bambu Control being ready. */
  allowed?: PrinterCommand["allowed"];
}

/**
 * A Bambu Control action as a command for the shared `CommandController`: sent once, never
 * repeated, and followed until the printer reports the result. Null when it is not supported.
 */
export function helperCommand(printer: PrinterEntities, request: HelperRequest): PrinterCommand | null {
  const { feature, service, data, allowed, ...rest } = request;
  const deviceId = printer.helper?.deviceId;
  if (!deviceId || !supports(printer, feature)) return null;
  return {
    // Bambu Control answers only once the printer has, so it needs longer than a button press.
    timeoutMs: 60_000,
    ...rest,
    domain: DOMAIN,
    service,
    data: { device_id: deviceId, ...data },
    allowed: (now) => now.helper?.deviceId === deviceId && helperCan(now, feature) && (allowed?.(now) ?? true),
  };
}

/** The plain words on the button, and in the question before it. */
export const ERROR_ANSWERS: Record<ErrorAction, string> = {
  resume: "Continue print",
  ignore: "Ignore and continue",
  retry: "Try again",
  done: "Filament came out",
  dismiss: "Clear message",
};

/** What an answer sets going, for the question before it. The others only clear something. */
const ANSWER_EFFECTS: Partial<Record<ErrorAction, string>> = {
  ignore: "The print goes on although this is not solved.",
  resume: "The print goes on from where it stopped.",
  retry: "The printer tries the failed step again. It can move and heat up.",
};

/** What to ask before this answer, or null when it may go at once. */
export function answerQuestion(error: BlockingError, { action, atPrinter }: ErrorAnswer): { title: string; body: string } | null {
  const problem = error.message || `The printer reports error ${error.code}.`;
  if (atPrinter) {
    return {
      title: "Has someone checked the printer?",
      body: `${problem} Answer only when someone has looked at the printer and it is safe to go on.`,
    };
  }
  const effect = ANSWER_EFFECTS[action];
  return effect ? { title: `${ERROR_ANSWERS[action]}?`, body: `${problem} ${effect}` } : null;
}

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
    // An answer belongs to the error it was given to, never to the next one.
    allowed: (now) => now.helper?.error?.code === code &&
      now.helper.error.answers.some((item) => item.action === answer.action),
    confirmed: (now) => !!now.helper && now.helper.error?.code !== code,
  });
}

/** A start is under way. The printer shows it as a print only once it has begun. */
export const isStarting = (start: PrintStart | undefined): boolean =>
  start?.state === "checking" || start?.state === "uploading" || start?.state === "starting";

/** Up to the moment the start command goes out. */
const canCancel = (start: PrintStart | undefined): boolean =>
  start?.state === "checking" || start?.state === "uploading";

/** Stops a start before the printer hears of it, so this one does not need a ready printer. */
export function cancelStartCommand(printer: PrinterEntities): PrinterCommand | null {
  const { helper } = printer;
  if (!helper || !helper.start.id || !canCancel(helper.start)) return null;
  const { id } = helper.start;
  return {
    id: "start.cancel",
    label: "Cancel",
    domain: DOMAIN,
    service: "cancel_start",
    data: { device_id: helper.deviceId, start_id: id },
    allowed: (now) => now.helper?.start.id === id && canCancel(now.helper.start),
    confirmed: (now) => now.helper?.start.id !== id || !isStarting(now.helper.start),
  };
}
