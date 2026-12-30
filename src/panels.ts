import { nothing, type TemplateResult } from "lit";
import { notice } from "@bitosome/ha-card-ui";
import { isStarting, supports, type SavedPrint } from "./bambu-control";
import type { CommandController } from "./command-controller";
import { awaitingFilamentAnswer, controlState, filamentBusy, type PrinterCommand } from "./commands";
import { FIRE_ADVICE, humanize, isIdleStatus, isPrintingStatus, onFire, printerStatus, type FormatContext } from "./model";
import type { PrintLibrary } from "./print-library";
import { isCalibrating } from "./prints";
import type { CardConfig, HomeAssistant, PrinterEntities } from "./types";

export type ControlPage = "control" | "speed" | "skip" | "device" | "calibrate" | "confirm";
export type FilamentPage = "ams" | "tray" | "drying" | "filament";
/** Prints and timelapses saved in Home Assistant, and starting a print. Only with Bambu Control. */
export type PrintPage = "prints" | "timelapse" | "start";
/** Every page of the card's one dialog. */
export type DialogPage = "history" | "details" | "preview" | ControlPage | FilamentPage | PrintPage;

/** What a panel may read and do: closures, so a panel never touches the card itself. */
export interface PanelContext {
  hass(): HomeAssistant | undefined;
  config(): CardConfig | undefined;
  printer(): PrinterEntities | null;
  format(): FormatContext;
  /** What to call the print behind the name the printer shows; empty without a name. `begun`, `ended`: when, if known. */
  printTitle(task: string | null | undefined, begun: number | null, ended?: number | null): string;
  open(page: DialogPage, opener?: HTMLElement): void;
  moreInfo(entityId?: string | null): void;
}

/** What the confirmation page asks before a command is sent. */
export interface Confirmation {
  title: string;
  body: string;
  action: string;
  icon?: string;
  destructive?: boolean;
  command: PrinterCommand;
  /** Sent together with it. */
  more?: PrinterCommand[];
  onSend?: () => void;
  /** Pages to leave after sending; the confirmation itself is one. */
  back?: number;
}

/** For panels that send commands: all share one queue and one confirmation page. */
export interface CommandContext extends PanelContext {
  commands: CommandController;
  confirm(confirmation: Confirmation, opener?: HTMLElement): void;
  /** Goes back this many pages (one unless told otherwise); past the first page the dialog closes. */
  leave(pages?: number): void;
  /** What became of the last commands of these sections ("job", "filament", …). */
  feedback(...sections: string[]): TemplateResult | typeof nothing;
}

/** For the filament pages. */
export interface FilamentContext extends CommandContext {
  /** The printer's own question during a filament change. */
  question(): TemplateResult | typeof nothing;
}

/** For the pages about saved prints. */
export interface PrintContext extends CommandContext {
  library: PrintLibrary;
  /** Opens the page of this print. It starts nothing. */
  choosePrint(print: SavedPrint, opener?: HTMLElement): void;
}

/** The card may start this printer's prints. Whether the printer takes one now is another question. */
export const startsPrints = (printer: PrinterEntities, config: CardConfig | undefined): boolean =>
  showsControls(config) && supports(printer, "start_print");

/** One dialog page, as `renderFamilyDialog` wants it. */
export interface PanelView {
  title: string;
  content: unknown;
  footer?: unknown;
  equalFooter?: boolean;
  wide?: boolean;
  long?: boolean;
  describedBy?: string;
}

export const noPrinter = () =>
  notice({ message: "Printer data is unavailable. It will return when the entity reconnects.", tone: "warning" });

/** Printer commands are shown; the printer may still refuse them. */
export const showsControls = (config: CardConfig | undefined) => config?.show_controls !== false;

/** Why the printer takes no commands at all. */
export function offReason(printer: PrinterEntities): string {
  if (printer.hybridBlocked?.state === "on") {
    return "The hybrid cloud connection blocks commands. Use the local connection in the Bambu Lab integration.";
  }
  return printer.deviceId
    ? "Turn on Developer LAN mode on the printer, then reload the Bambu Lab integration in Home Assistant."
    : "The status entity is not linked to a printer device in Home Assistant, so the card cannot tell which commands belong to it.";
}

/** On top of a page whose commands are missing: what brings them back. */
export function offNotice(printer: PrinterEntities): TemplateResult | typeof nothing {
  const state = controlState(printer);
  if (state === "ready") return nothing;
  return state === "offline"
    ? notice({ message: "The printer is offline. Commands return when it reconnects.", tone: "warning" })
    : notice({ title: "Printer commands are off", message: offReason(printer), tone: "warning" });
}

/** Why nothing may move or heat, whatever else the printer does. */
export const fireReason = (printer: PrinterEntities): string | null =>
  onFire(printer) ? `The printer reports a fire. ${FIRE_ADVICE}` : null;

/** Why the printer cannot move or change filament now. */
export function idleReason(printer: PrinterEntities): string | null {
  const status = printerStatus(printer);
  const fire = fireReason(printer);
  if (fire) return fire;
  if (isCalibrating(printer)) return "Available when the calibration is done.";
  if (isPrintingStatus(status) || status === "paused") return "Available when no print is running.";
  if (isStarting(printer.helper?.start)) return "Wait: a print is being started.";
  if (awaitingFilamentAnswer(printer)) return "Answer the printer's filament question first.";
  if (filamentBusy(printer)) return `Wait for the filament change: ${humanize(printer.filamentChange?.state).toLowerCase()}.`;
  return isIdleStatus(status) ? null : "Available when the printer is idle.";
}
