import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import { UI_ICONS, asyncState, navigationRow } from "@bitosome/ha-card-ui";
import type { SavedPrint } from "./bambu-control";
import { formatDuration, formatNumber } from "./model";
import { noPrinter, type PanelView, type PrintContext } from "./panels";

/** The prints page: what Home Assistant has kept. Choosing one opens the start page and starts nothing. */
export class PrintsPanel {
  constructor(
    readonly host: ReactiveControllerHost,
    private context: PrintContext,
  ) {}

  view(): PanelView {
    return { title: "Prints", content: this.context.printer() ? this.content() : noPrinter(), wide: true, long: true };
  }

  private content(): TemplateResult {
    const { library } = this.context;
    const prints = library.list?.prints ?? [];
    return html`<div class="modal-content">
      ${library.error
        ? asyncState({ state: "error", message: library.error, onRetry: () => void library.load(), retrying: library.loading })
        : nothing}
      ${prints.length
        ? prints.map((print) => this.row(print))
        : library.error
          ? nothing
          : asyncState({ state: library.loading ? "loading" : "empty", message: library.loading ? "Reading saved prints…" : "No saved prints yet" })}
      ${navigationRow({
        label: "Print history",
        secondary: "Time and electricity cost of each print",
        icon: UI_ICONS.history,
        onClick: () => this.context.open("history"),
      })}
    </div>`;
  }

  private row(print: SavedPrint): TemplateResult {
    const facts = [
      print.seconds ? formatDuration(print.seconds * 1000) : null,
      print.grams ? `${formatNumber(print.grams, 0, this.context.format())} g` : null,
      [...new Set(print.filaments.map((filament) => filament.type))].join(", ") || null,
    ].filter(Boolean).join(" · ");
    return navigationRow({
      label: print.title,
      secondary: facts,
      onClick: () => this.context.choosePrint(print),
    });
  }
}
