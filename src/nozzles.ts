/** Which nozzle is fed by what: the grouping of the overview and of the filament page. */
import type { Side } from "./bambu-control";
import { asNumber, available, entityNumber } from "./model.js";
import type { AmsTray, AmsUnit, ExternalSpool, HassEntity, PrinterEntities } from "./types";

/** Filament that is in a nozzle now. */
export type Loaded = { unit: AmsUnit; tray: AmsTray } | { spool: ExternalSpool };

export interface Nozzle {
  /** Null on a printer with one nozzle. */
  side: Side | null;
  label: string;
  temperature: HassEntity | null;
  target: HassEntity | null;
  /** It is being heated, or kept hot. */
  heated: boolean;
  /** The nozzle the printer works with. */
  selected: boolean;
  /** Only the AMS and spools that feed this nozzle and no other. */
  units: AmsUnit[];
  spools: ExternalSpool[];
  /** Undefined when the printer does not say. */
  loaded: Loaded | null | undefined;
}

export interface NozzleLayout {
  nozzles: Nozzle[];
  /** Fed to both nozzles (track switch), or to one the printer does not name. */
  units: AmsUnit[];
  spools: ExternalSpool[];
}

/** An AMS behind a track switch reaches both nozzles, whichever one it points at now. */
export function onTrackSwitch(unit: AmsUnit): boolean {
  return unit.connectedNozzle?.state === "track_switch" || unit.connectedNozzle?.attributes.track_switch === true;
}

function sideOf(unit: AmsUnit): Side | null {
  const side = unit.connectedNozzle?.state;
  return !onTrackSwitch(unit) && (side === "left" || side === "right") ? side : null;
}

function findLoaded(printer: PrinterEntities, side: Side | null, units: AmsUnit[], spools: ExternalSpool[]): Loaded | null | undefined {
  // The extruder's own sensor names the tray, also behind a track switch. Its state is the filament's name.
  const extruder = side === "left" ? printer.leftTray : side === "right" ? printer.rightTray : null;
  const ams = available(extruder) ? asNumber(extruder?.attributes.ams_index) : null;
  const slot = asNumber(extruder?.attributes.tray_index);
  const named = ams === null ? undefined : printer.ams.find((unit) => unit.index === ams + 1);
  for (const unit of named ? [named] : units) {
    const tray = unit.trays.find((item) => (named ? item.slot === (slot ?? -1) + 1 : item.loaded));
    if (tray) return { unit, tray };
  }
  const spool = spools.find((item) => item.loaded);
  if (spool) return { spool };
  // "none" is an answer; no state at all is not.
  return side && extruder?.state !== "none" ? undefined : null;
}

export function nozzleLayout(printer: PrinterEntities): NozzleLayout {
  const heated = (target: HassEntity | null) => (entityNumber(target) ?? 0) > 0;
  if (!printer.leftNozzle && !printer.rightNozzle) {
    const { nozzle, nozzleTarget: target, ams: units, external: spools } = printer;
    return {
      nozzles: nozzle || units.length || spools.length
        ? [{
            side: null, label: "Nozzle", temperature: nozzle, target, heated: heated(target), selected: true,
            units, spools, loaded: findLoaded(printer, null, units, spools),
          }]
        : [],
      units: [],
      spools: [],
    };
  }
  const nozzles = (["left", "right"] as const).map((side): Nozzle => {
    const units = printer.ams.filter((unit) => sideOf(unit) === side);
    const spools = printer.external.filter((spool) => spool.nozzle === side);
    const target = side === "left" ? printer.leftNozzleTarget : printer.rightNozzleTarget;
    return {
      side,
      label: side === "left" ? "Left nozzle" : "Right nozzle",
      temperature: side === "left" ? printer.leftNozzle : printer.rightNozzle,
      target,
      heated: heated(target),
      selected: printer.activeNozzle?.state === side,
      units,
      spools,
      loaded: findLoaded(printer, side, units, spools),
    };
  });
  return {
    nozzles,
    units: printer.ams.filter((unit) => sideOf(unit) === null),
    spools: printer.external.filter((spool) => !spool.nozzle),
  };
}
