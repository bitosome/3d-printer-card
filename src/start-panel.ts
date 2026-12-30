import { html, type ReactiveControllerHost } from "lit";
import { notice } from "@bitosome/ha-card-ui";
import type { SavedPrint } from "./bambu-control";
import { noPrinter, type PanelView, type PrintContext } from "./panels";

/** The start page of one saved print. */
export class StartPanel {
  /** Routes carry no parameters, so the page remembers which print it is about. */
  private print: SavedPrint | null = null;

  constructor(
    readonly host: ReactiveControllerHost,
    private context: PrintContext,
  ) {}

  choose(print: SavedPrint): void {
    this.print = print;
  }

  /** The dialog has closed. */
  closed(): void {
    this.print = null;
  }

  view(): PanelView {
    const { print } = this;
    if (!this.context.printer() || !print) return { title: "Start print", content: noPrinter() };
    return {
      title: "Start print",
      content: html`<div class="modal-content">
        <strong>${print.title}</strong>
        ${notice({
          message: print.problem?.message ?? "Starting a print from the card is not possible yet. Start it on the printer or in Bambu Studio.",
          tone: "neutral",
        })}
      </div>`,
    };
  }
}
