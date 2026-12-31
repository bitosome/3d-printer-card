/**
 * Pure data/formatting helpers for the Bambu Lab printer card.
 *
 * Nothing here talks to a device, a service or a sibling repository. The card
 * turns Home Assistant state/history into an honest presentation model; all
 * cost values are estimates derived from recorded power and tariff samples.
 */
import { findHelper, type BlockingError } from "./bambu-control.js";
import type {
  AmsTray,
  AmsUnit,
  CardConfig,
  ExternalSpool,
  HassEntity,
  HistoryState,
  HomeAssistant,
  NamedEntity,
  PrintSession,
  PrinterControls,
  PrinterEntities,
  PrinterStatus,
  Quote,
  Registry,
  SeriesPoint,
  StatePoint,
} from "./types";

export const MIN_SESSION_MS = 60_000;
export const BLIP_MS = 120_000;
export const MAX_POWER_GAP_MS = 60 * 60_000;
export const MAX_ENERGY_GAP_MS = 6 * 60 * 60_000;
export const MAX_HISTORY_DAYS = 30;
export const DEFAULT_HISTORY_DAYS = 7;

const UNAVAILABLE = new Set(["unavailable", "unknown", "none", "null", ""]);

export function isUnavailable(value: string | null | undefined): boolean {
  return value == null || UNAVAILABLE.has(String(value).trim().toLowerCase());
}

export function parseTime(value: unknown): number | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function asNumber(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || UNAVAILABLE.has(trimmed.toLowerCase())) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function entityNumber(entity: HassEntity | null | undefined): number | null {
  return entity ? asNumber(entity.state) : null;
}

export function available(entity: HassEntity | null | undefined): boolean {
  return !!entity && !isUnavailable(entity.state);
}

export function unitOf(entity: HassEntity | null | undefined): string {
  return String(entity?.attributes.unit_of_measurement ?? "");
}

/** What a heater aims at: 0 when it is off, null when the printer does not say. Home Assistant shows 0 °C as 32 °F. */
export function heatGoal(target: HassEntity | null | undefined): number | null {
  const goal = available(target) ? entityNumber(target) : null;
  return goal === null ? null : goal <= (/F$/.test(unitOf(target)) ? 32 : 0) ? 0 : goal;
}

/** For a screen reader, where nothing is heated: "off" only when the printer says so. */
export function heatingWords(target: HassEntity | null | undefined): string {
  return heatGoal(target) === 0 ? "heating off" : target ? "target unavailable" : "";
}

export function powerValue(state: string, unit: string): number | null {
  const value = asNumber(state);
  if (value === null) return null;
  const normalized = unit.toLowerCase();
  if (normalized === "kw" || normalized.includes("kilowatt")) return value * 1000;
  if (normalized === "mw" || normalized.includes("milliwatt")) return value / 1000;
  return value;
}

export function energyValue(state: string, unit: string): number | null {
  const value = asNumber(state);
  if (value === null) return null;
  const normalized = unit.toLowerCase();
  if (
    normalized === "wh" ||
    normalized.includes("watt-hour") ||
    normalized.includes("watt hour")
  ) {
    return value / 1000;
  }
  if (normalized === "mwh" || normalized.includes("megawatt")) return value * 1000;
  return value;
}

export function priceValue(state: string, unit: string): number | null {
  const value = asNumber(state);
  if (value === null) return null;
  const normalized = unit.toLowerCase();
  if (normalized.includes("/mwh") || normalized.includes("per mwh")) {
    return value / 1000;
  }
  if (
    normalized.includes("c/kwh") ||
    normalized.includes("cent/kwh") ||
    normalized.includes("¢/kwh")
  ) {
    return value / 100;
  }
  return value;
}

export function currentValue(state: string, unit: string): number | null {
  const value = asNumber(state);
  if (value === null) return null;
  return unit.toLowerCase() === "ma" ? value / 1000 : value;
}

export function powerWatts(entity: HassEntity | null | undefined): number | null {
  return entity ? powerValue(entity.state, unitOf(entity)) : null;
}

export function energyKwh(entity: HassEntity | null | undefined): number | null {
  return entity ? energyValue(entity.state, unitOf(entity)) : null;
}

/** Price in currency per kWh, tolerating common metric and tariff variants. */
export function pricePerKwh(entity: HassEntity | null | undefined): number | null {
  return entity ? priceValue(entity.state, unitOf(entity)) : null;
}

export function currentAmps(entity: HassEntity | null | undefined): number | null {
  return entity ? currentValue(entity.state, unitOf(entity)) : null;
}

export function voltageVolts(entity: HassEntity | null | undefined): number | null {
  return entityNumber(entity);
}

export function resolveCurrency(
  price: HassEntity | null | undefined,
  override?: string,
): string | undefined {
  if (override) return override.toUpperCase();
  const unit = unitOf(price);
  const code = unit.match(/\b([A-Z]{3})\b/);
  if (code) return code[1];
  if (unit.includes("€")) return "EUR";
  if (unit.includes("$")) return "USD";
  if (unit.includes("£")) return "GBP";
  if (unit.toLowerCase().includes("kr")) return "SEK";
  return undefined;
}

export function currencySymbol(currency: string | undefined): string {
  switch (currency) {
    case "EUR":
      return "€";
    case "USD":
      return "$";
    case "GBP":
      return "£";
    case "SEK":
      return "kr";
    case "NOK":
      return "kr";
    case "DKK":
      return "kr";
    case "PLN":
      return "zł";
    default:
      return currency || "";
  }
}

// ---------------------------------------------------------------------------
// Status
// ---------------------------------------------------------------------------

const STATUS_ALIASES: Record<string, PrinterStatus> = {
  running: "printing",
  printing: "printing",
  print: "printing",
  prepare: "preparing",
  preparing: "preparing",
  slicing: "preparing",
  init: "preparing",
  initializing: "preparing",
  pause: "paused",
  paused: "paused",
  finish: "finished",
  finished: "finished",
  completed: "finished",
  complete: "finished",
  success: "finished",
  failed: "failed",
  failure: "failed",
  error: "failed",
  idle: "idle",
  ready: "idle",
  standby: "idle",
  offline: "offline",
  disconnected: "offline",
  unavailable: "unavailable",
  unknown: "unknown",
};

export function normalizeStatus(raw: string | null | undefined): PrinterStatus {
  const key = String(raw ?? "").trim().toLowerCase();
  return STATUS_ALIASES[key] ?? "unknown";
}

export function isActiveStatus(status: PrinterStatus): boolean {
  return status === "printing" || status === "preparing" || status === "paused";
}

/** Nothing is running: the printer may move, load filament or change tools. */
export function isIdleStatus(status: PrinterStatus): boolean {
  return status === "idle" || status === "finished" || status === "failed";
}

/** Reported status, with a stale job state overruled by an offline printer. */
export function printerStatus(printer: PrinterEntities | null): PrinterStatus {
  const raw = normalizeStatus(printer?.printer.state);
  return printer?.online?.state === "off" && raw !== "unavailable" ? "offline" : raw;
}

export function isPrintingStatus(status: PrinterStatus): boolean {
  return status === "printing" || status === "preparing";
}

/** The printer runs a calibration as a job of this name. */
export const isCalibration = (task: string | null | undefined): boolean => !!task && /auto_cali_for_user/i.test(task);

/** When the printer last reported anything. */
export function latestUpdate(printer: PrinterEntities): number | null {
  const times = [printer.printer, printer.progress, printer.nozzle, printer.bed, printer.chamber, printer.power]
    .map((entity) => parseTime(entity?.last_updated))
    .filter((time): time is number => time !== null);
  return times.length ? Math.max(...times) : null;
}

export function statusLabel(status: PrinterStatus): string {
  switch (status) {
    case "printing":
      return "Printing";
    case "preparing":
      return "Preparing";
    case "paused":
      return "Paused";
    case "finished":
      return "Finished";
    case "failed": // the printer reports the same after a Stop
      return "Stopped";
    case "idle":
      return "Idle";
    case "offline":
      return "Offline";
    case "unavailable":
      return "Unavailable";
    default:
      return "Unknown";
  }
}

export function humanize(value: string | null | undefined): string {
  if (!value || isUnavailable(value)) return "—";
  const clean = value.replace(/_/g, " ").trim();
  return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "—";
}

export function swatchStyle(colors: string[]): string {
  if (!colors.length) return "";
  if (colors.length === 1) return `background-color:${colors[0]}`;
  return `background-image:linear-gradient(135deg,${colors.join(",")})`;
}

/** A plain word for a filament colour, so that colour is never the only thing that tells spools apart. */
export function colorName(color: string | null | undefined): string {
  const hex = normalizedColor(color);
  if (!hex) return "";
  const [red, green, blue] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
  const high = Math.max(red, green, blue);
  const low = Math.min(red, green, blue);
  const light = (high + low) / 2;
  const spread = high - low;
  if (light < 0.17) return "black";
  if (light > 0.93) return "white";
  if (spread < 0.1) return light > 0.8 ? "light gray" : "gray";
  const hue = 60 * (high === red ? ((green - blue) / spread + 6) % 6 : high === green ? (blue - red) / spread + 2 : (red - green) / spread + 4);
  if (hue < 45 && light > 0.75) return "beige";
  if (hue < 45 && light < 0.42 && hue >= 12) return "brown";
  if (hue < 15 || hue >= 345) return "red";
  if (hue < 42) return "orange";
  if (hue < 68) return "yellow";
  if (hue < 170) return "green";
  if (hue < 200) return "turquoise";
  if (hue < 245) return "blue";
  if (hue < 295) return "purple";
  return "pink";
}

export type Tone = "neutral" | "accent" | "success" | "warning" | "error";

export function statusTone(status: PrinterStatus): Tone {
  switch (status) {
    case "printing":
    case "preparing":
      return "accent";
    case "paused":
    case "failed":
      return "warning";
    case "finished":
      return "success";
    default:
      return "neutral";
  }
}

export interface StatusGlow {
  mode: "static" | "pulse" | "none";
  active: boolean;
  color: string;
}

export function statusGlow(status: PrinterStatus): StatusGlow {
  switch (status) {
    case "printing":
      return { mode: "pulse", active: true, color: "var(--family-active)" };
    case "preparing":
      return { mode: "static", active: true, color: "var(--family-active)" };
    case "paused":
    case "failed":
      return { mode: "static", active: true, color: "var(--family-warning)" };
    case "finished":
      return { mode: "static", active: true, color: "var(--family-success)" };
    default:
      return { mode: "none", active: false, color: "transparent" };
  }
}

// ---------------------------------------------------------------------------
// Entity discovery
// ---------------------------------------------------------------------------

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function derivePrefix(
  printerEntity: string,
  override?: string,
): string | null {
  if (override) {
    return override.replace(/^(sensor|binary_sensor|camera|image|light)\./, "");
  }
  const match = /^sensor\.(.+)_print_status$/.exec(printerEntity);
  if (match) return match[1];
  const objectId = printerEntity.split(".")[1] || "";
  if (!objectId) return null;
  return objectId.replace(/_(print_)?status$/, "");
}

function normalizedColor(value: unknown): string {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!/^#[0-9a-f]{6,8}$/i.test(raw)) return "";
  const hex = raw.slice(0, 7).toLowerCase();
  return hex === "#000000" && raw.length === 9 && raw.endsWith("00") ? "" : hex;
}

function colorList(attributes: Record<string, unknown>): string[] {
  const colors = Array.isArray(attributes.cols)
    ? attributes.cols
        .map(normalizedColor)
        .filter((color): color is string => !!color)
    : [];
  const single = normalizedColor(attributes.color);
  // `cols` is not part of every printer update, so it may still describe an earlier spool.
  if (single && !colors.includes(single)) return [single];
  return colors;
}

/** What AMS trays and external spools have in common. */
function spoolFacts(entity: HassEntity, active: boolean) {
  const attrs = entity.attributes || {};
  const unnamed = entity.state.trim() === "?" || String(attrs.name ?? "").trim() === "?";
  // "?" with `empty: false` is a spool nobody has described yet, not an empty slot.
  const empty = attrs.empty === true || isUnavailable(entity.state) || (unnamed && attrs.empty !== false);
  const unknown = unnamed && !empty;
  const colors = colorList(attrs);
  const type = String(attrs.type || attrs.filament_id || "").trim();
  return {
    name: empty ? "Empty" : unknown ? "Unknown filament" : String(attrs.name || entity.state || "Filament"),
    type: type === "?" ? "" : type,
    color: normalizedColor(attrs.color) || colors[0] || "",
    colors,
    empty,
    unknown,
    reported: !isUnavailable(entity.state),
    // `active` only points at a source; `in_extruder` says that filament is really there.
    loaded: typeof attrs.in_extruder === "boolean" ? attrs.in_extruder : active,
    // Zero means "not set", and loading at zero degrees must never be requested.
    nozzleMin: positive(attrs.nozzle_temp_min),
    nozzleMax: positive(attrs.nozzle_temp_max),
    filamentId: String(attrs.filament_id ?? ""),
    tagged: hasTag(attrs.tag_uid),
  };
}

/** Bambu tags carry a non-zero id; third-party and external spools report zeros or nothing. */
function hasTag(value: unknown): boolean {
  return typeof value === "string" && /^[0-9a-f]+$/i.test(value) && !/^0+$/.test(value);
}

const INTEGRATION = "bambu_lab";

/**
 * Registry view of one printer and the devices attached to it (AMS, external spools).
 *
 * Newer entities get an area prefix ("garage_h2d_…_pause"), and any entity can be
 * renamed, so exact ids are not enough. Ids outside the exact prefix are accepted only
 * when the registry says they belong to this printer: a command must never reach another one.
 */
interface PrinterFamily {
  printer: string | null;
  /** `domain.suffix` → entity id, for ids that carry anything before the printer prefix. */
  aliases: Map<string, string>;
  /** `device|domain|translation_key` → entity id; null when several entities share the key. */
  keys: Map<string, string | null>;
}

const NO_FAMILY: PrinterFamily = { printer: null, aliases: new Map(), keys: new Map() };
let familyCache:
  | { entities: Registry["entities"]; devices: Registry["devices"]; key: string; family: PrinterFamily }
  | undefined;

function printerFamily(registry: Registry | undefined, printerEntity: string, prefix: string): PrinterFamily {
  const entities = registry?.entities;
  const printer = entities?.[printerEntity]?.device_id;
  if (!entities || !printer) return NO_FAMILY;
  const devices = registry?.devices;
  const cacheKey = `${printerEntity}|${prefix}`;
  // Home Assistant replaces these objects only when the registry changes, not on state updates.
  if (familyCache?.entities === entities && familyCache.devices === devices && familyCache.key === cacheKey) {
    return familyCache.family;
  }
  const family: PrinterFamily = { printer, aliases: new Map(), keys: new Map() };
  const pattern = new RegExp(`^([a-z_]+)\\.(?:.+_)?${escapeRegExp(prefix)}_(.+)$`);
  for (const [id, entry] of Object.entries(entities)) {
    const device = entry.device_id;
    if (!device || (entry.platform && entry.platform !== INTEGRATION)) continue;
    if (device !== printer && devices?.[device]?.via_device_id !== printer) continue;
    const domain = id.slice(0, id.indexOf("."));
    const match = pattern.exec(id);
    if (match && !family.aliases.has(`${domain}.${match[2]}`)) {
      family.aliases.set(`${domain}.${match[2]}`, id);
    }
    if (entry.translation_key) {
      const key = `${device}|${domain}|${entry.translation_key}`;
      family.keys.set(key, family.keys.has(key) ? null : id);
    }
  }
  familyCache = { entities, devices, key: cacheKey, family };
  return family;
}

function trayFromEntity(entity: HassEntity, active: boolean): AmsTray {
  const attrs = entity.attributes || {};
  const remainValue = asNumber(attrs.remain);
  return {
    ...spoolFacts(entity, active),
    id: entity.entity_id,
    slot: asNumber(attrs.slot) ?? 0,
    remain: remainValue === null || remainValue < 0 ? null : Math.max(0, remainValue),
    remainEnabled: attrs.remain_enabled !== false,
    active,
    dryTemperature: positive(attrs.dry_temp),
    dryHours: positive(attrs.dry_time),
  };
}

function positive(value: unknown): number | null {
  const number = asNumber(value);
  return number !== null && number > 0 ? number : null;
}

export function resolvePrinter(
  states: Record<string, HassEntity>,
  config: CardConfig,
  registry?: Registry,
): PrinterEntities | null {
  const printer = config.printer_entity ? states[config.printer_entity] : undefined;
  if (!printer) return null;
  const prefix = derivePrefix(config.printer_entity, config.entity_prefix);
  if (!prefix) return null;
  const family = printerFamily(registry, config.printer_entity, prefix);
  /** Exact id, then the same id with an area prefix, then the integration's own name for it. */
  const lookup = (
    domain: string,
    suffix: string,
    key?: string,
    device: string | null = family.printer,
  ): HassEntity | null => {
    const alias = family.aliases.get(`${domain}.${suffix}`);
    const named = key && device ? family.keys.get(`${device}|${domain}|${key}`) : undefined;
    return (
      states[`${domain}.${prefix}_${suffix}`] ??
      (alias ? states[alias] : undefined) ??
      (named ? states[named] : undefined) ??
      null
    );
  };
  const find = (domain: string, suffix: string, explicit?: string) =>
    (explicit ? states[explicit] : undefined) ?? lookup(domain, suffix);
  /** `suffix` of an id that belongs to this printer, with or without an area prefix. */
  const suffixOf = (id: string): string | null => {
    const exact = `sensor.${prefix}_`;
    return id.startsWith(exact) ? id.slice(exact.length) : null;
  };
  const sensorIds = new Map<string, string>();
  for (const [key, id] of family.aliases) {
    if (key.startsWith("sensor.") && states[id]) sensorIds.set(key.slice(7), id);
  }
  for (const id of Object.keys(states)) {
    const suffix = suffixOf(id);
    if (suffix) sensorIds.set(suffix, id);
  }
  const deviceOf = (id: string): string | null => registry?.entities?.[id]?.device_id ?? null;
  const modelOf = (device: string | null): string =>
    String((device && registry?.devices?.[device]?.model) || "");

  const activeTray = find("sensor", "active_tray");
  const activeAmsIndex = asNumber(activeTray?.attributes?.ams_index);
  const activeSlotIndex = asNumber(activeTray?.attributes?.tray_index);

  const trayPattern = /^ams_(\d+)_tray_(\d+)$/;
  const units = new Map<number, AmsTray[]>();
  for (const [suffix, id] of sensorIds) {
    const match = trayPattern.exec(suffix);
    if (!match) continue;
    const index = Number(match[1]);
    const slot = Number(match[2]);
    const active = states[id].attributes?.active === true ||
      (activeAmsIndex !== null && index - 1 === activeAmsIndex && slot - 1 === activeSlotIndex);
    const tray = trayFromEntity(states[id], active);
    tray.slot = slot;
    const list = units.get(index) ?? [];
    list.push(tray);
    units.set(index, list);
  }

  const ams: AmsUnit[] = [...units.entries()]
    .sort(([a], [b]) => a - b)
    .map(([index, trays]) => {
      const base = `ams_${index}`;
      const deviceId = trays.map((tray) => deviceOf(tray.id)).find((id) => !!id) ?? null;
      const unit = (domain: string, suffix: string, key: string) =>
        lookup(domain, `${base}_${suffix}`, key, deviceId);
      const dryingSensor = unit("binary_sensor", "drying", "drying");
      return {
        index,
        label: `AMS ${index}`,
        deviceId,
        model: modelOf(deviceId),
        active:
          unit("binary_sensor", "active", "active_ams")?.state === "on" ||
          trays.some((tray) => tray.active),
        drying: dryingSensor?.state === "on",
        dryingRemaining: durationMinutes(
          unit("sensor", "remaining_drying_time", "remaining_drying_time"),
        ),
        dryingSensor,
        dryingBlocked: unit("sensor", "drying_blocked_by", "drying_blocked"),
        dryingTemperature: unit("sensor", "drying_temperature", "drying_temperature"),
        dryingDuration: unit("sensor", "drying_duration", "drying_duration"),
        dryingFilament: unit("sensor", "drying_filament", "drying_filament"),
        status: unit("sensor", "status", "ams_status"),
        connectedNozzle: unit("sensor", "connected_nozzle", "connected_nozzle"),
        temperature: unit("sensor", "temperature", "ams_temp"),
        humidity: unit("sensor", "humidity", "humidity"),
        trays: trays.sort((a, b) => a.slot - b.slot),
      };
    });

  const externalPattern = /^externalspool(\d*)_external_spool$/;
  const external: ExternalSpool[] = [];
  for (const [suffix, id] of [...sensorIds].sort(([a], [b]) => a.localeCompare(b))) {
    const match = externalPattern.exec(suffix);
    if (!match) continue;
    const entity = states[id];
    const attrs = entity.attributes || {};
    const index = match[1] ? Number(match[1]) : 1;
    const active =
      attrs.active === true ||
      lookup("binary_sensor", `externalspool${index > 1 ? index : ""}_active`)?.state === "on";
    external.push({
      ...spoolFacts(entity, active),
      id,
      index,
      label: index > 1 ? `External spool ${index}` : "External spool",
      nozzle: null,
      remain: asNumber(attrs.remain),
      remainEnabled: attrs.remain_enabled !== false,
      active,
      deviceId: deviceOf(id),
    });
  }
  // With two nozzles the integration's plain external spool is the left one and "2" the right.
  // Any single sign is enough: entities can be disabled or renamed, and taking the left spool
  // for an only spool would send its Unload to the right nozzle.
  const dualNozzle = external.length > 1 || external.some((spool) => spool.index > 1) ||
    /^(H2C|H2D|X2D)/i.test(modelOf(family.printer)) ||
    !!lookup("sensor", "active_nozzle", "active_nozzle") ||
    ["left", "right"].some((side) => !!find("sensor", `${side}_nozzle_temperature`) ||
      !!lookup("binary_sensor", `${side}_extruder_filament`, `${side}_extruder_filament_state`)) ||
    ams.some((unit) => !!unit.connectedNozzle);
  if (dualNozzle) {
    for (const spool of external) {
      spool.nozzle = spool.index === 1 ? "left" : "right";
      spool.label = spool.index === 1 ? "Left external spool" : "Right external spool";
    }
  }

  // A command entity must belong to this printer whenever the registry can tell.
  const control = (domain: string, suffix: string, key: string): HassEntity | null => {
    const entity = lookup(domain, suffix, key);
    if (!entity || !family.printer) return entity;
    const device = deviceOf(entity.entity_id);
    return !device || device === family.printer ? entity : null;
  };
  const named = (domain: string, items: [suffix: string, key: string, label: string][]): NamedEntity[] =>
    items.flatMap(([suffix, key, label]) => {
      let entity = control(domain, suffix, key);
      // An id can be older than the integration's current name for it ("chamber_fan" is the
      // exhaust). Then the name decides, and this item may still exist under another id.
      const actual = entity && registry?.entities?.[entity.entity_id]?.translation_key;
      if (actual && actual !== key && items.some(([, other]) => other === actual)) {
        const id = family.keys.get(`${family.printer}|${domain}|${key}`);
        entity = (id && states[id]) || null;
      }
      return entity ? [{ key, label, entity }] : [];
    });
  const controls: PrinterControls = {
    pause: control("button", "pause", "pause"),
    resume: control("button", "resume", "resume"),
    stop: control("button", "stop", "stop"),
    retryFilament: control("button", "retry_loading_filament", "retry_load_filament"),
    doneFilament: control("button", "filament_loaded", "done_load_filament"),
    refresh: control("button", "force_refresh", "refresh"),
    beep: control("button", "buzzer_beeping", "buzzer_beeping"),
    silence: control("button", "buzzer_silence", "buzzer_silence"),
    alarm: control("button", "buzzer_fire_alarm", "buzzer_fire_alarm"),
    nozzleTarget: control("number", "nozzle_target_temperature", "target_nozzle_temperature"),
    bedTarget: control("number", "bed_target_temperature", "target_bed_temperature"),
    chamberTarget: control("number", "chamber_target_temperature", "target_chamber_temperature"),
    snapshotInterval: control("number", "print_snapshot_interval", "print_snapshot_interval"),
    speed: control("select", "printing_speed", "printing_speed"),
    airduct: control("select", "airduct_mode", "airduct_mode"),
    liveView: control("select", "live_view_camera", "liveview_camera"),
    fans: named("fan", [
      ["part_fan", "part_fan", "Part cooling"],
      ["left_aux_fan", "left_aux_fan", "Left auxiliary"],
      ["right_aux_fan", "right_aux_fan", "Right auxiliary"],
      ["exhaust_fan", "exhaust_fan", "Exhaust"],
      ["chamber_fan", "chamber_fan", "Chamber"],
    ]),
    lights: named("light", [
      ["chamber_light", "chamber_light", "Chamber light"],
      ["camera_light", "camera_light", "Camera light"],
      ["heatbed_light", "heatbed_light", "Heatbed light"],
    ]),
    switches: named("switch", [
      ["enable_camera", "camera", "Camera"],
      ["image_sensor_camera", "imagecamera", "Image sensor camera"],
      ["prompt_sound", "prompt_sound", "Prompt sound"],
    ]),
  };

  const nameEntity = find("sensor", "printer_name");
  const serialEntity = find("sensor", "serial_number");
  return {
    prefix,
    deviceId: family.printer,
    model: modelOf(family.printer),
    controls,
    helper: findHelper(states, registry, family.printer),
    printer,
    name:
      config.name?.trim() ||
      (available(nameEntity) && String(nameEntity?.state).trim()) ||
      "3D printer",
    serial: available(serialEntity) ? String(serialEntity?.state) : null,
    task: find("sensor", "task_name"),
    progress: find("sensor", "print_progress"),
    stage: find("sensor", "current_stage"),
    remaining: find("sensor", "remaining_time"),
    start: find("sensor", "start_time"),
    end: find("sensor", "end_time"),
    currentLayer: find("sensor", "current_layer"),
    totalLayers: find("sensor", "total_layer_count"),
    printWeight: find("sensor", "print_weight"),
    printLength: find("sensor", "print_length"),
    bedType: find("sensor", "print_bed_type"),
    speedProfile: find("sensor", "speed_profile"),
    printType: find("sensor", "print_type"),
    gcodeFile: find("sensor", "gcode_file_downloaded"),
    printableObjects: find("sensor", "printable_objects"),
    bed: find("sensor", "bed_temperature"),
    bedTarget: find("sensor", "bed_target_temperature"),
    chamber: find("sensor", "chamber_temperature"),
    chamberTarget: find("sensor", "chamber_target_temperature"),
    nozzle: find("sensor", "nozzle_temperature"),
    nozzleTarget: find("sensor", "nozzle_target_temperature"),
    leftNozzle: find("sensor", "left_nozzle_temperature"),
    leftNozzleTarget: find("sensor", "left_nozzle_target_temperature"),
    leftNozzleType: find("sensor", "left_nozzle_type"),
    leftNozzleSize: find("sensor", "left_nozzle_size"),
    rightNozzle: find("sensor", "right_nozzle_temperature"),
    rightNozzleTarget: find("sensor", "right_nozzle_target_temperature"),
    rightNozzleType: find("sensor", "right_nozzle_type"),
    rightNozzleSize: find("sensor", "right_nozzle_size"),
    nozzleSize: find("sensor", "nozzle_size"),
    coolingFan: lookup("sensor", "cooling_fan_speed", "part_fan_speed"),
    auxFan: lookup("sensor", "aux_fan_speed", "left_aux_fan_speed"),
    chamberFan: lookup("sensor", "chamber_fan_speed", "exhaust_fan_speed"),
    heatbreakFan: find("sensor", "heatbreak_fan_speed"),
    hms: find("binary_sensor", "hms_errors"),
    printError: find("binary_sensor", "print_error"),
    online: find("binary_sensor", "online"),
    door: lookup("binary_sensor", "enclosure_door", "door_open"),
    filament: lookup("binary_sensor", "extruder_filament_state", "extruder_filament_state"),
    camera: find("camera", "camera", config.camera_entity),
    coverImage: find("image", "cover_image"),
    chamberLight: find("light", "chamber_light"),
    heatbedLight: find("light", "heatbed_light"),
    wifi: find("sensor", "wi_fi_signal"),
    ip: find("sensor", "ip_address"),
    mqttMode: find("sensor", "mqtt_connection_mode"),
    sdCard: find("sensor", "sd_card_status"),
    toolModule: find("sensor", "tool_module"),
    firmware: lookup("binary_sensor", "firmware_update", "firmware_update"),
    lanMode: find("binary_sensor", "developer_lan_mode"),
    activeTray,
    totalUsage: find("sensor", "total_usage"),
    hybridBlocked: lookup("binary_sensor", "hybrid_mqtt_blocks_control", "hybrid_mode_blocks_control"),
    activeNozzle: lookup("sensor", "active_nozzle", "active_nozzle"),
    filamentChange: lookup("sensor", "filament_change_status", "filament_change_status"),
    skippedObjects: lookup("sensor", "skipped_objects", "skipped_objects"),
    elapsed: lookup("sensor", "print_elapsed_time", "print_elapsed_time"),
    topCover: lookup("binary_sensor", "top_cover", "top_cover_open"),
    leftFilament: lookup("binary_sensor", "left_extruder_filament", "left_extruder_filament_state"),
    rightFilament: lookup("binary_sensor", "right_extruder_filament", "right_extruder_filament_state"),
    leftTray: lookup("sensor", "left_extruder_tray", "left_extruder_tray"),
    rightTray: lookup("sensor", "right_extruder_tray", "right_extruder_tray"),
    storageFree: lookup("sensor", "external_storage_free", "external_storage_free"),
    storageTotal: lookup("sensor", "external_storage_total", "external_storage_total"),
    storageUsed: lookup("sensor", "external_storage_used", "external_storage_used"),
    lastTimelapse: lookup("sensor", "last_timelapse", "last_timelapse"),
    printSnapshot: lookup("image", "print_snapshot", "print_snapshot"),
    laserMaterial: lookup("sensor", "laser_cutter_material", "processing_material"),
    laserCheckIn: lookup("sensor", "laser_check_in_remaining", "check_in_remaining"),
    ams,
    external,
    power: config.power_entity ? states[config.power_entity] ?? null : null,
    energy: config.energy_entity ? states[config.energy_entity] ?? null : null,
    current: config.current_entity ? states[config.current_entity] ?? null : null,
    voltage: config.voltage_entity ? states[config.voltage_entity] ?? null : null,
    price: config.price_entity ? states[config.price_entity] ?? null : null,
  };
}

export interface HmsError {
  code: string;
  message: string;
  severity: string;
  /** Bambu's help page for this message. */
  url: string | null;
}

/** Most serious first. A severity the card does not know ranks below serious and above a notice. */
const SEVERITY_RANK: Record<string, number> = { fatal: 0, serious: 1, common: 3, info: 4 };
const severityRank = (error: HmsError): number => SEVERITY_RANK[error.severity] ?? 2;

export function severityLabel(severity: string): string {
  return severity === "common" ? "Maintenance" : severity ? humanize(severity) : "Message";
}

export function severityTone(severity: string): Tone {
  return severity === "fatal" ? "error" : severity === "common" || severity === "info" ? "neutral" : "warning";
}

const sentence = (value: unknown): string => String(value ?? "").replace(/\s+/g, " ").trim();

export function hmsErrors(entity: HassEntity | null): HmsError[] {
  if (!entity || entity.state !== "on") return [];
  const attributes = entity.attributes || {};
  const count = Math.max(0, asNumber(attributes.Count) ?? 0);
  const errors: HmsError[] = [];
  for (let index = 1; index <= count; index++) {
    const message = sentence(attributes[`${index}-Error`]);
    if (!message) continue;
    const url = sentence(attributes[`${index}-Wiki`]);
    errors.push({
      code: sentence(attributes[`${index}-Code`]),
      message,
      severity: sentence(attributes[`${index}-Severity`]).toLowerCase(),
      url: url.startsWith("https://wiki.bambulab.com/") ? url : null,
    });
  }
  return errors.sort((left, right) => severityRank(left) - severityRank(right));
}

export interface PrintError {
  code: string;
  /** The printer's own text; empty when the integration gives none. */
  message: string;
  /** The printer also reports a cancelled print as an error, for a few seconds. */
  cancelled: boolean;
  /** The printer is asking whether filament came out of the nozzle. */
  question: boolean;
}

const CANCEL_CODES = ["0300_400C", "0500_400E"];
const QUESTION_CODES = ["07FF_8007", "07FE_8007"];
/** Fire in the chamber, a small one, and the printer putting one out. */
const FIRE_CODES = ["0300_8044", "0300_C056", "0500_C059"];
export const FIRE_ADVICE = "Go to the printer and look at it.";

export function printError(entity: HassEntity | null): PrintError | null {
  if (entity?.state !== "on") return null;
  const code = sentence(entity.attributes?.code);
  return {
    code,
    message: sentence(entity.attributes?.error),
    cancelled: CANCEL_CODES.includes(code),
    question: QUESTION_CODES.includes(code),
  };
}

export interface PrinterNotice {
  title?: string;
  message: string;
  tone: Tone;
  /** Only a neutral notice needs one; the others have the icon of their tone. */
  icon?: string;
  /** Details holds more about this. */
  details?: boolean;
  /** The error can be answered from here, through Bambu Control. */
  error?: BlockingError;
}

/**
 * The error that blocks the printer. Bambu Control reads the raw code, so it also knows errors
 * the Bambu Lab integration leaves out; the text can come from either.
 */
export function currentError(printer: PrinterEntities): (PrintError & Partial<Pick<BlockingError, "answers">>) | null {
  const reported = printError(printer.printError);
  const blocking = printer.helper?.error;
  if (!blocking) return reported;
  return {
    code: blocking.code,
    message: sentence(blocking.message) || reported?.message || "",
    cancelled: CANCEL_CODES.includes(blocking.code),
    question: QUESTION_CODES.includes(blocking.code),
    answers: blocking.answers,
  };
}

/** Nothing may move or heat then. Bambu Control's own error is silent while it is not ready, so either report counts. */
export const onFire = (printer: PrinterEntities): boolean =>
  [printer.helper?.error, printError(printer.printError)].some((error) => !!error && FIRE_CODES.includes(error.code));

/** Messages that ask for care some time soon, such as lubrication. They stop nothing. */
export function maintenanceMessages(printer: PrinterEntities): HmsError[] {
  const same = currentError(printer)?.message.toLowerCase();
  return hmsErrors(printer.hms).filter((item) =>
    severityTone(item.severity) === "neutral" && item.message.toLowerCase() !== same);
}

/** Why the print is paused, when no error says so. A real H2D keeps the stage at "printing" during a jam. */
function pauseNotice(printer: PrinterEntities, title: string, serious: boolean): PrinterNotice | null {
  const stage = printer.stage?.state ?? "";
  const wanted = (message: string): PrinterNotice => ({ title, message, tone: "neutral", icon: "mdi:pause" });
  if (stage === "paused_user") return wanted("Paused on the printer, in an app or from Home Assistant.");
  if (stage === "paused_user_gcode") return wanted("Paused by the print file.");
  if (stage.startsWith("paused_")) return { title, message: `${humanize(stage.slice(7))}.`, tone: "warning" };
  return serious ? null : wanted("The printer gave no reason. If you did not pause it, check its display.");
}

/**
 * Problems the printer reports, for the main view; maintenance messages are not among them.
 * `asked`: its filament question is already shown with answers.
 */
export function printerNotices(printer: PrinterEntities, asked = false): PrinterNotice[] {
  const notices: PrinterNotice[] = [];
  const status = printerStatus(printer);
  const job = isCalibration(printer.task?.state) ? "Calibration" : "Print";
  const reported = currentError(printer);
  const error = reported && !reported.cancelled && !(asked && reported.question) ? reported : null;
  const same = error?.message.toLowerCase();
  const hms = hmsErrors(printer.hms).filter((item) =>
    severityTone(item.severity) !== "neutral" && item.message.toLowerCase() !== same);
  if (error) {
    notices.push({
      title: status === "paused" ? `${job} paused` : status === "failed" && !onFire(printer) ? `${job} failed` : "Printer error",
      message: onFire(printer) ? `${error.message || "The printer reports a fire."} ${FIRE_ADVICE}` : error.message ||
        `The printer reports ${error.answers ? `error ${error.code}` : "a print error"}. Check the printer display or Bambu Handy.`,
      tone: "error",
      details: true,
      ...(error.answers?.length ? { error: { code: error.code, message: error.message, answers: error.answers } } : {}),
    });
  } else if (status === "paused" && !asked) {
    const pause = pauseNotice(printer, `${job} paused`, hms.length > 0);
    if (pause) notices.push(pause);
  }
  if (hms.length) {
    const more = hms.length > 1 ? ` (+${hms.length - 1} more HMS message${hms.length > 2 ? "s" : ""})` : "";
    notices.push({ message: `HMS · ${hms[0].message}${more}`, tone: severityTone(hms[0].severity), details: true });
  }
  const storage = printer.sdCard?.state;
  if (status !== "offline" && status !== "unavailable" && (storage === "missing" || storage === "abnormal")) {
    notices.push({
      message: storage === "missing"
        ? "The printer does not see its storage."
        : "The printer reports a problem with its storage.",
      tone: "warning",
    });
  }
  return notices;
}

// ---------------------------------------------------------------------------
// History transport helpers
// ---------------------------------------------------------------------------

export function historyPath(ids: string[], start: number, end: number): string {
  const params = [
    `filter_entity_id=${encodeURIComponent(ids.join(","))}`,
    `end_time=${encodeURIComponent(new Date(end).toISOString())}`,
    "minimal_response",
    "no_attributes",
  ];
  return `history/period/${encodeURIComponent(new Date(start).toISOString())}?${params.join("&")}`;
}

export function parseHistory(
  response: unknown,
  requested: string[],
): Map<string, HistoryState[]> {
  const result = new Map<string, HistoryState[]>();
  if (!Array.isArray(response)) return result;
  response.forEach((series, index) => {
    if (!Array.isArray(series) || series.length === 0) return;
    const first = series[0] as HistoryState | undefined;
    const id =
      (typeof first?.entity_id === "string" && first.entity_id) ||
      requested[index];
    if (!id) return;
    const points = series.filter(
      (point): point is HistoryState =>
        !!point &&
        typeof point === "object" &&
        typeof (point as HistoryState).state === "string" &&
        typeof (point as HistoryState).last_changed === "string",
    );
    if (points.length) result.set(id, points);
  });
  return result;
}

export function toStatePoints(series: HistoryState[] | undefined): StatePoint[] {
  if (!series?.length) return [];
  const points: StatePoint[] = [];
  for (const point of series) {
    const t = Date.parse(point.last_changed);
    if (!Number.isFinite(t)) continue;
    points.push({ t, state: point.state });
  }
  points.sort((a, b) => a.t - b.t);
  // Collapse duplicate timestamps, keeping the last reported state.
  return points.filter(
    (point, index) => index === points.length - 1 || point.t !== points[index + 1].t,
  );
}

export function toSeries(
  series: HistoryState[] | undefined,
  convert: (entityState: string) => number | null = (state) => asNumber(state),
): SeriesPoint[] {
  if (!series?.length) return [];
  const points: SeriesPoint[] = [];
  for (const point of series) {
    const t = Date.parse(point.last_changed);
    if (!Number.isFinite(t)) continue;
    points.push({
      t,
      v: isUnavailable(point.state) ? null : convert(point.state),
    });
  }
  points.sort((a, b) => a.t - b.t);
  return points.filter(
    (point, index) => index === points.length - 1 || point.t !== points[index + 1].t,
  );
}

export function lastAtOrBefore<T extends { t: number }>(
  points: T[],
  time: number,
): T | undefined {
  let low = 0;
  let high = points.length - 1;
  let found: T | undefined;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (points[middle].t <= time) {
      found = points[middle];
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return found;
}

// ---------------------------------------------------------------------------
// Print sessions
// ---------------------------------------------------------------------------

function taskAt(tasks: StatePoint[], { start, end }: PrintSession): string | undefined {
  let value: string | undefined;
  let stamp = -Infinity;
  for (const task of tasks) {
    // The task sensor holds its last value while the printer is idle. Use the
    // latest value at or before the print start instead of losing the name when
    // the integration did not re-publish an unchanged task. A new name can come
    // a little later, but not after the end: that is the next print's.
    if (task.t > Math.min(start + 10 * 60_000, end)) continue;
    const clean = task.state.trim();
    if (!clean || isUnavailable(clean) || clean === "?" || clean === "0") continue;
    if (task.t >= stamp) {
      value = clean;
      stamp = task.t;
    }
  }
  return value;
}

/**
 * Derive print sessions from Bambu print_status history.
 *
 * A session starts at prepare/running, survives pauses, and ends at
 * finish/failed/idle. A short unavailable/offline blip (integration reconnect)
 * does not split a print. A long one ends it as a partial record.
 */
export function deriveSessions(
  statuses: StatePoint[],
  tasks: StatePoint[],
  now: number,
  windowStart: number,
): PrintSession[] {
  if (!statuses.length) return [];
  const sessions: PrintSession[] = [];
  let open: PrintSession | undefined;

  const finish = (end: number, status: PrinterStatus, partialEnd = false) => {
    if (!open) return;
    open.end = Math.max(open.start, end);
    open.status = status;
    open.open = false;
    open.partialEnd = partialEnd;
    if (open.end - open.start >= MIN_SESSION_MS || status === "failed") {
      sessions.push(open);
    }
    open = undefined;
  };

  for (let index = 0; index < statuses.length; index++) {
    const point = statuses[index];
    const status = normalizeStatus(point.state);

    if (!open) {
      if (status === "printing" || status === "preparing") {
        open = {
          start: point.t,
          end: now,
          status,
          open: true,
          partialStart: point.t <= windowStart + 1000,
          partialEnd: false,
        };
      }
      continue;
    }

    if (status === "printing" || status === "preparing" || status === "paused") {
      open.status = status;
      continue;
    }

    if (status === "finished" || status === "failed" || status === "idle") {
      finish(point.t, status);
      continue;
    }

    if (status === "offline" || status === "unavailable" || status === "unknown") {
      const next = statuses[index + 1];
      const nextStatus = next ? normalizeStatus(next.state) : null;
      const short = !!next && next.t - point.t <= BLIP_MS;
      if (
        short &&
        nextStatus &&
        (nextStatus === "printing" ||
          nextStatus === "preparing" ||
          nextStatus === "paused" ||
          nextStatus === "finished" ||
          nextStatus === "failed")
      ) {
        // Reconnect blip: keep the current session open across it.
        continue;
      }
      finish(point.t, status, true);
      continue;
    }
  }

  if (open) {
    open.end = Math.max(open.start, now);
    open.open = true;
    sessions.push(open);
    open = undefined;
  }
  for (const session of sessions) session.task = taskAt(tasks, session);
  return sessions;
}

export function sessionFromStart(
  start: number,
  now: number,
  status: PrinterStatus,
  task?: string,
): PrintSession {
  return {
    start,
    end: Math.max(start, now),
    status,
    task,
    open: isActiveStatus(status),
    partialStart: true,
    partialEnd: false,
  };
}

// ---------------------------------------------------------------------------
// Cost integration
// ---------------------------------------------------------------------------

function emptyQuote(): Quote {
  return {
    energy: 0,
    cost: 0,
    pricedEnergy: 0,
    unpricedEnergy: 0,
    averagePrice: null,
    gaps: false,
    complete: true,
  };
}

function finalizeQuote(quote: Quote): Quote {
  quote.pricedEnergy = Math.max(0, quote.energy - quote.unpricedEnergy);
  quote.averagePrice =
    quote.pricedEnergy > 0.0000001 ? quote.cost / quote.pricedEnergy : null;
  quote.complete = !quote.gaps && quote.unpricedEnergy < 0.0000001;
  return quote;
}

/** Price observed energy at the tariff that applied during each subinterval.
 * The cursor advances once across the sorted tariff history, avoiding quadratic
 * scans for high-frequency smart-plug history.
 */
function energyPricer(quote: Quote, prices: SeriesPoint[]) {
  let index = 0;
  let price: number | null = null;
  return (start: number, end: number, energyPerMs: number) => {
    let at = start;
    while (index < prices.length && prices[index].t <= at) {
      price = prices[index++].v;
    }
    while (at < end) {
      const until = Math.min(end, prices[index]?.t ?? end);
      const energy = energyPerMs * (until - at);
      quote.energy += energy;
      if (price === null || !Number.isFinite(price)) {
        quote.unpricedEnergy += energy;
      } else {
        quote.cost += energy * price;
      }
      at = until;
      while (index < prices.length && prices[index].t <= at) {
        price = prices[index++].v;
      }
    }
  };
}

/**
 * Integrate sample-and-hold power (W) against step tariffs (currency/kWh).
 * Power freshness is measured from its own sample timestamp, never from a
 * tariff change. Unobserved/invalid intervals remain gaps, not free energy.
 */
export function quotePower(
  session: Pick<PrintSession, "start" | "end">,
  power: SeriesPoint[],
  price: SeriesPoint[],
): Quote {
  const quote = emptyQuote();
  const { start } = session;
  const end = Math.max(start, session.end);
  if (!(end > start)) return finalizeQuote(quote);
  const addEnergy = energyPricer(quote, price);
  let covered = 0;
  for (let index = 0; index < power.length; index++) {
    const sample = power[index];
    if (sample.t >= end) break;
    const from = Math.max(start, sample.t);
    const until = Math.min(end, power[index + 1]?.t ?? end);
    if (until <= from) continue;
    if (sample.v === null || !Number.isFinite(sample.v) || sample.v < 0) continue;
    const freshUntil = sample.v > 2
      ? Math.min(until, sample.t + MAX_POWER_GAP_MS)
      : until;
    if (freshUntil <= from) continue;
    addEnergy(from, freshUntil, sample.v / 3_600_000 / 1000);
    covered += freshUntil - from;
  }
  quote.gaps = covered < end - start;
  return finalizeQuote(quote);
}

/**
 * Estimate consumption between adjacent cumulative energy readings. Each
 * observed delta is allocated uniformly in time to clip print boundaries and
 * split tariff changes. Nothing is extrapolated beyond the last meter reading.
 * Resets, unavailable readings and long intervals are reported as gaps.
 */
export function quoteEnergy(
  session: Pick<PrintSession, "start" | "end">,
  energy: SeriesPoint[],
  price: SeriesPoint[],
): Quote {
  const quote = emptyQuote();
  const { start } = session;
  const end = Math.max(start, session.end);
  if (!(end > start)) return finalizeQuote(quote);
  const addEnergy = energyPricer(quote, price);
  let covered = 0;
  for (let index = 1; index < energy.length; index++) {
    const before = energy[index - 1];
    const after = energy[index];
    if (before.t >= end) break;
    const from = Math.max(start, before.t);
    const until = Math.min(end, after.t);
    const duration = after.t - before.t;
    if (until <= from || duration <= 0) continue;
    if (
      before.v === null || after.v === null ||
      !Number.isFinite(before.v) || !Number.isFinite(after.v) ||
      before.v < 0 || after.v < before.v || duration > MAX_ENERGY_GAP_MS
    ) continue;
    addEnergy(from, until, (after.v - before.v) / duration);
    covered += until - from;
  }
  quote.gaps = covered < end - start;
  return finalizeQuote(quote);
}

export function quoteSession(
  session: Pick<PrintSession, "start" | "end">,
  power: SeriesPoint[],
  energy: SeriesPoint[],
  price: SeriesPoint[],
): Quote {
  return power.length
    ? quotePower(session, power, price)
    : quoteEnergy(session, energy, price);
}

export interface LiveAccumulator {
  energy: number;
  cost: number;
  unpricedEnergy: number;
  lastAt: number;
  lastPower: number | null;
  lastPrice: number | null;
  gaps: boolean;
}

export function addLiveSample(
  accumulator: LiveAccumulator,
  now: number,
  power: number | null,
  price: number | null,
  maxGapMs = 120_000,
): LiveAccumulator {
  const next = { ...accumulator };
  if (accumulator.lastAt > 0) {
    const dt = now - accumulator.lastAt;
    if (dt > 0 && dt <= maxGapMs && accumulator.lastPower !== null &&
      Number.isFinite(accumulator.lastPower) && accumulator.lastPower >= 0) {
      const energy = (accumulator.lastPower * dt) / 3_600_000 / 1000;
      next.energy += energy;
      if (accumulator.lastPrice === null || !Number.isFinite(accumulator.lastPrice)) next.unpricedEnergy += energy;
      else next.cost += energy * accumulator.lastPrice;
    } else if (dt > 0) {
      next.gaps = true;
    }
  }
  next.lastAt = now;
  next.lastPower = power;
  next.lastPrice = price;
  return next;
}

export function liveQuote(accumulator: LiveAccumulator): Quote {
  return finalizeQuote({
    energy: accumulator.energy,
    cost: accumulator.cost,
    pricedEnergy: 0,
    unpricedEnergy: accumulator.unpricedEnergy,
    averagePrice: null,
    gaps: accumulator.gaps,
    complete: false,
  });
}

// ---------------------------------------------------------------------------
// Formatting
// ---------------------------------------------------------------------------

export interface FormatContext {
  locale?: string;
  timeZone?: string;
  currency?: string;
  numberFormat?: string;
  timeFormat?: string;
}

/** Match Home Assistant's number_format preference independently of language. */
function numericLocale(context: FormatContext): string | string[] | undefined {
  switch (context.numberFormat) {
    case "comma_decimal": return ["en-US", "en"];
    case "decimal_comma": return ["de", "es", "it"];
    case "space_comma": return ["fr", "sv", "cs"];
    case "quote_decimal": return "de-CH";
    case "none": return "en-US";
    case "system": return undefined;
    default: return context.locale || undefined;
  }
}

function numberFormat(
  context: FormatContext,
  options: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const resolved = context.numberFormat === "none"
    ? { ...options, useGrouping: false }
    : options;
  try {
    return new Intl.NumberFormat(numericLocale(context), resolved);
  } catch {
    return new Intl.NumberFormat(undefined, resolved);
  }
}

export function formatCurrency(
  value: number | null | undefined,
  context: FormatContext = {},
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  if (!context.currency) return numberFormat(context, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  const formatter = numberFormat(context, {
    style: "currency",
    currency: context.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (value > 0 && value < 0.005) {
    return `<${formatter.format(0.01)}`;
  }
  return formatter.format(value);
}

export function formatPrice(
  value: number | null | undefined,
  context: FormatContext = {},
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  const digits = Math.abs(value) < 1 ? 3 : 2;
  return numberFormat(context, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatNumber(
  value: number | null | undefined,
  digits = 1,
  context: FormatContext = {},
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return numberFormat(context, {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatEnergy(
  value: number | null | undefined,
  context: FormatContext = {},
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  if (value > 0 && value < 0.01) return `<${formatNumber(0.01, 2, context)} kWh`;
  return `${formatNumber(value, 2, context)} kWh`;
}

export function formatPower(value: number | null | undefined, context: FormatContext = {}): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  if (Math.abs(value) >= 10000) return `${formatNumber(value / 1000, 1, context)} kW`;
  return `${formatNumber(value, 0, context)} W`;
}

export function formatCurrent(value: number | null | undefined, context: FormatContext = {}): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return `${formatNumber(value, 2, context)} A`;
}

export function formatVoltage(value: number | null | undefined, context: FormatContext = {}): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return `${formatNumber(value, 0, context)} V`;
}

export function formatTemperature(value: number | null | undefined, context: FormatContext = {}): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return `${formatNumber(value, 1, context)} °C`;
}

export function formatPercent(value: number | null | undefined, context: FormatContext = {}): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return `${formatNumber(value, 0, context)}%`;
}

export function formatDuration(
  ms: number | null | undefined,
  short = true,
): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms) || ms < 0) return "—";
  const totalMinutes = Math.round(ms / 60_000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  // Same wording as formatEta and the shared formatter: `1 h 5 min`.
  const pieces: string[] = [];
  if (days) pieces.push(`${days} d`);
  if (hours) pieces.push(`${hours} h`);
  if (minutes || (!days && !hours)) pieces.push(`${minutes} min`);
  if (short) return pieces.slice(0, 2).join(" ");
  return pieces.join(" ");
}

export function formatEta(ms: number | null | undefined): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms) || ms <= 0) return "—";
  const totalMinutes = Math.round(ms / 60_000);
  if (totalMinutes < 1) return "<1 min";
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes ? `${hours} h ${minutes} min` : `${hours} h`;
}

export function formatRelative(
  time: number | null | undefined,
  now = Date.now(),
): string {
  if (time === null || time === undefined || !Number.isFinite(time)) return "—";
  const delta = Math.max(0, now - time);
  if (delta < 45_000) return "just now";
  if (delta < 3_600_000) return `${Math.round(delta / 60_000)} min ago`;
  if (delta < 86_400_000) return `${Math.round(delta / 3_600_000)} h ago`;
  return `${Math.round(delta / 86_400_000)} d ago`;
}

/** Explicit 24-hour time uses 00:00, never the h24 variant's 24:00. */
function hourCycle(context: FormatContext): Intl.DateTimeFormatOptions["hourCycle"] {
  if (context.timeFormat === "12") return "h12";
  if (context.timeFormat === "24") return "h23";
  try {
    const locale = context.timeFormat === "system" ? undefined : context.locale;
    const cycle = new Intl.DateTimeFormat(locale, { hour: "numeric" })
      .resolvedOptions().hourCycle;
    return cycle === "h11" || cycle === "h12" ? "h12" : "h23";
  } catch {
    return undefined;
  }
}

function dateTime(
  time: number,
  context: FormatContext,
  options: Intl.DateTimeFormatOptions,
): string {
  if (!Number.isFinite(time)) return "—";
  const resolved = {
    ...options,
    timeZone: context.timeZone,
    ...(options.hour ? { hourCycle: hourCycle(context) } : {}),
  };
  try {
    return new Intl.DateTimeFormat(context.locale || undefined, resolved)
      .format(new Date(time));
  } catch {
    // A malformed custom locale must not discard an otherwise valid timezone.
    try {
      return new Intl.DateTimeFormat(undefined, resolved).format(new Date(time));
    } catch {
      return new Intl.DateTimeFormat(undefined, options).format(new Date(time));
    }
  }
}

export function formatTime(
  time: number | null | undefined,
  context: FormatContext = {},
): string {
  if (time === null || time === undefined) return "—";
  return dateTime(time, context, { hour: "2-digit", minute: "2-digit" });
}

export function formatDateTime(
  time: number | null | undefined,
  context: FormatContext = {},
): string {
  if (time === null || time === undefined) return "—";
  return dateTime(time, context, {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

export function formatDay(time: number, context: FormatContext = {}): string {
  return dateTime(time, context, { weekday: "short", month: "short", day: "numeric" });
}

export function formatClock(time: number, context: FormatContext = {}): string {
  return formatTime(time, context);
}

export function secondsToDuration(value: number | null): number | null {
  return value === null ? null : value * 1000;
}

/** HA's remaining_time sensor is hours for the Bambu Lab integration. */
export function remainingMs(entity: HassEntity | null): number | null {
  const value = entityNumber(entity);
  if (value === null || value < 0) return null;
  const unit = unitOf(entity).toLowerCase();
  if (unit.includes("min")) return value * 60_000;
  if (unit.includes("s") && !unit.includes("h")) return value * 1000;
  return value * 3_600_000;
}

/** Minutes left on a duration sensor. `bambu_lab` counts drying in minutes and shows it in hours. */
function durationMinutes(entity: HassEntity | null): number | null {
  const left = remainingMs(entity);
  return left === null ? null : left / 60_000;
}

/** A native end time this far in the past is stale, not an imminent finish. */
const END_TIME_STALE_MS = 60_000;

/**
 * Wall-clock instant a running print should be ready. Prefers the Bambu Lab
 * integration's own end_time timestamp, then HA's remaining_time measured
 * from that sensor's last update. Null whenever the printer is not actively
 * printing or the estimate is unknown, so the caller hides the ETA.
 */
export function printEndTime(
  status: PrinterStatus,
  end: HassEntity | null,
  remaining: HassEntity | null,
  now = Date.now(),
): number | null {
  if (status !== "printing") return null;
  if (end && !isUnavailable(end.state)) {
    const native = Date.parse(end.state);
    if (Number.isFinite(native) && native >= now - END_TIME_STALE_MS) return native;
  }
  if (!remaining || isUnavailable(remaining.state)) return null;
  const left = remainingMs(remaining);
  if (left === null || left <= 0) return null;
  const reported = Date.parse(remaining.last_updated ?? "");
  const base = Number.isFinite(reported) && reported <= now ? reported : now;
  const computed = base + left;
  return computed >= now - END_TIME_STALE_MS ? computed : null;
}

/** Calendar date in the formatting time zone, as a UTC-midnight day number. */
function calendarDay(time: number, context: FormatContext): number | null {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: context.timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
    }).formatToParts(new Date(time));
    const part = (type: string) => Number(parts.find((p) => p.type === type)?.value);
    const day = Date.UTC(part("year"), part("month") - 1, part("day"));
    return Number.isFinite(day) ? Math.round(day / 86_400_000) : null;
  } catch {
    return null;
  }
}

/** "Ready at 14:35", "Ready tomorrow at 02:10", "Ready Wed at 02:10" or with a date. */
export function formatReadyAt(
  end: number | null | undefined,
  now = Date.now(),
  context: FormatContext = {},
): string {
  if (end === null || end === undefined || !Number.isFinite(end)) return "";
  const clock = formatTime(end, context);
  const endDay = calendarDay(end, context);
  const today = calendarDay(now, context);
  const days = endDay === null || today === null ? null : endDay - today;
  if (days === null) return `Ready ${formatDateTime(end, context)}`;
  if (days <= 0) return `Ready at ${clock}`;
  if (days === 1) return `Ready tomorrow at ${clock}`;
  if (days < 7) return `Ready ${dateTime(end, context, { weekday: "short" })} at ${clock}`;
  return `Ready ${formatDateTime(end, context)}`;
}

/** When something was: "at 14:35", "yesterday", "on Monday" or "on 12 Nov". */
export function formatPastDay(time: number, now = Date.now(), context: FormatContext = {}): string {
  const day = calendarDay(time, context);
  const today = calendarDay(now, context);
  const days = day === null || today === null ? null : today - day;
  if (days === 0) return `at ${formatTime(time, context)}`;
  if (days === 1) return "yesterday";
  return `on ${dateTime(time, context, days !== null && days < 7 ? { weekday: "long" } : { month: "short", day: "numeric" })}`;
}

/** Missing stays missing: 0% would say that the print has only just begun. */
export function percent(value: number | null): number | undefined {
  if (value === null || !Number.isFinite(value)) return undefined;
  return Math.max(0, Math.min(100, value));
}

export function compareStrings(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

export function validateConfig(input: CardConfig): CardConfig {
  if (!input || typeof input !== "object") {
    throw new Error("This card needs a configuration object.");
  }
  if (input.printer_entity !== undefined && typeof input.printer_entity !== "string") {
    throw new Error("printer_entity must be an entity id.");
  }
  for (const key of [
    "entity_prefix",
    "name",
    "power_entity",
    "energy_entity",
    "current_entity",
    "voltage_entity",
    "price_entity",
    "camera_entity",
    "printer_power_entity",
    "air_purifier_entity",
    "currency",
  ] as const) {
    if (input[key] !== undefined && typeof input[key] !== "string") {
      throw new Error(`${key} must be a string.`);
    }
  }
  if (input.currency && !/^[A-Za-z]{3}$/.test(input.currency)) {
    throw new Error("currency must be a three-letter ISO 4217 code.");
  }
  for (const key of ["printer_power_entity", "air_purifier_entity"] as const) {
    const entityId = input[key]?.trim();
    if (entityId && !/^switch\.[a-z0-9_]+$/.test(entityId)) {
      throw new Error(`${key} must be a switch entity id.`);
    }
  }
  if (input.printer_power_entity?.trim() &&
      input.printer_power_entity.trim() === input.air_purifier_entity?.trim()) {
    throw new Error("Printer power and air purifier must use different switch entities.");
  }
  const config: CardConfig = {
    ...input,
    printer_entity: input.printer_entity?.trim() || "",
    history_days: clampHistoryDays(input.history_days),
    show_camera: input.show_camera !== false,
    show_ams: input.show_ams !== false,
    show_controls: input.show_controls !== false,
    printer_power_entity: input.printer_power_entity?.trim() || undefined,
    air_purifier_entity: input.air_purifier_entity?.trim() || undefined,
  };
  return config;
}

export function clampHistoryDays(value: unknown): number {
  const number = asNumber(value);
  if (number === null) return DEFAULT_HISTORY_DAYS;
  return Math.max(1, Math.min(MAX_HISTORY_DAYS, Math.round(number)));
}

export function localeContext(
  hass: HomeAssistant | undefined,
  config: CardConfig | undefined,
  currency: string | undefined,
): FormatContext {
  const zone = hass?.locale?.time_zone;
  return {
    locale: hass?.locale?.language || hass?.language,
    numberFormat: hass?.locale?.number_format,
    timeFormat: hass?.locale?.time_format,
    timeZone: zone === "local"
      ? undefined
      : zone && zone !== "server"
        ? zone
        : typeof hass?.config?.time_zone === "string"
          ? hass.config.time_zone
          : undefined,
    currency: config?.currency || currency,
  };
}

export function domainOf(entityId: string): string {
  return entityId.split(".", 1)[0];
}
