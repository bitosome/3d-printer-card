import { notice } from "@bitosome/ha-card-ui";
import type { FormatContext } from "./model";
import type { CardConfig, HomeAssistant, PrinterEntities } from "./types";

export type ControlPage = "control" | "confirm" | "tray" | "drying" | "skip" | "filament";
/** Every page of the card's one dialog. */
export type DialogPage = "history" | "details" | "preview" | "ams" | ControlPage;

/** What a panel may read and do: closures, so a panel never touches the card itself. */
export interface PanelContext {
  hass(): HomeAssistant | undefined;
  config(): CardConfig | undefined;
  printer(): PrinterEntities | null;
  format(): FormatContext;
  open(page: DialogPage, opener?: HTMLElement): void;
  moreInfo(entityId?: string | null): void;
}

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
