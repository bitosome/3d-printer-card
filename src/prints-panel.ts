import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import { guard } from "lit/directives/guard.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { repeat } from "lit/directives/repeat.js";
import { UI_ICONS, asyncState, navigationRow, notice, segmentedControl } from "@bitosome/ha-card-ui";
import { helperReason, isStarting, type PrintList, type SavedPrint, type Timelapse } from "./bambu-control";
import { ICONS } from "./icons";
import { formatDuration, formatNumber, formatPastDay, parseTime, swatchStyle } from "./model";
import { noPrinter, startsPrints, type PanelView, type PrintContext, type PrintPage } from "./panels";
import type { PrintLibrary } from "./print-library";
import {
  ALL,
  TIMELAPSES,
  findPrints,
  findTimelapses,
  formatGrams,
  materials,
  plateLabel,
  printFilters,
  shortProblem,
  startStep,
} from "./prints";
import type { PrinterEntities } from "./types";

/** Colours shown for one print; a print can have many more. */
const DOTS = 4;

const opener = (event: Event) => event.currentTarget as HTMLElement;

/** A picture of a print, or an icon while there is none. */
export function printArt(library: PrintLibrary, icon: string, saved: string | null | undefined): TemplateResult {
  const url = library.usable(saved);
  return html`<span class="print-art">${url
    ? html`<img src=${url} alt="" loading="lazy" decoding="async" @error=${() => library.failed(url)} />`
    : html`<ha-icon .icon=${icon} aria-hidden="true"></ha-icon>`}</span>`;
}

/** The prints page and the videos it opens: what Home Assistant has kept. Choosing a print starts nothing. */
export class PrintsPanel {
  private query = "";
  private filter = ALL;
  /** The print someone wanted to repeat, when its file could not be found. */
  private missing: { task: string; began: number | null } | null = null;
  /** Routes carry no parameters, so the page remembers which video it shows. */
  private videoId = "";

  constructor(
    private host: Pick<ReactiveControllerHost, "requestUpdate">,
    private context: PrintContext,
  ) {}

  /** The dialog has closed. */
  closed(): void {
    this.query = "";
    this.filter = ALL;
    this.missing = null;
  }

  /** The page opens because this print is not in the list, or not known by its plate. */
  lookFor(task: string, began: number | null): void {
    this.missing = { task, began };
  }

  view(page: Exclude<PrintPage, "start">): PanelView {
    const printer = this.context.printer();
    if (page === "timelapse") return this.videoView();
    if (!printer) return { title: "Prints", content: noPrinter() };
    return {
      title: "Prints",
      content: this.content(printer),
      footer: navigationRow({
        label: "Print history and cost",
        icon: UI_ICONS.history,
        surface: false,
        className: "history-row",
        onClick: (event) => this.context.open("history", opener(event)),
      }),
      wide: true,
      long: true,
    };
  }

  private content(printer: PrinterEntities): TemplateResult {
    const { library } = this.context;
    const { list, loading, error } = library;
    const startable = startsPrints(printer, this.context.config());
    const reason = startable && printer.helper ? helperReason(printer.helper) : null;
    const { missing } = this;
    const lost = missing && list && !loading && !library.named(missing.task, missing.began)
      ? `“${library.title(missing.task, missing.began)}” ${library.file(missing.task)
          ? "has several plates. Choose one." : "is not among the saved prints. Choose another one."}`
      : null;
    return html`<div class="modal-content family-tile-group">
      ${startable ? this.startRow(printer) : nothing}
      ${reason ? notice({ title: "No print can start now", message: reason, tone: "warning" }) : nothing}
      ${lost ? notice({ message: lost, icon: UI_ICONS.search }) : nothing}
      ${error ? asyncState({ state: "error", message: error, onRetry: () => void library.load(), retrying: loading }) : nothing}
      ${list && (list.prints.length || list.timelapses.length)
        ? this.results(list, startable)
        : error ? nothing : asyncState(loading || !list
          ? { state: "loading", message: "Reading saved prints…" }
          : { state: "empty", message: "No saved prints yet. A print appears here after Home Assistant has seen it once." })}
      ${list?.skipped
        ? html`<p class="family-hint">${list.skipped === 1 ? "One saved file" : `${list.skipped} saved files`} could not be read.</p>`
        : nothing}
    </div>`;
  }

  /** A start goes on in Home Assistant whatever page is open; this leads back to it. */
  private startRow(printer: PrinterEntities): TemplateResult | typeof nothing {
    const start = printer.helper?.start;
    const print = isStarting(start) ? this.context.library.started() : null;
    return print
      ? navigationRow({
          label: `Starting ${this.context.library.startTitle()}`,
          secondary: startStep(start, this.context.format()).text,
          icon: "mdi:play",
          tone: "accent",
          onClick: (event) => this.context.choosePrint(print, opener(event)),
        })
      : nothing;
  }

  private results(list: PrintList, startable: boolean): TemplateResult {
    const filters = printFilters(list);
    // A material can disappear with its last print.
    const filter = filters.some(({ value }) => value === this.filter) ? this.filter : list.prints.length ? ALL : TIMELAPSES;
    const videos = filter === TIMELAPSES;
    const format = this.context.format();
    const count = videos ? list.timelapses.length : list.prints.length;
    const what = (videos ? "timelapse" : "print") + (count === 1 ? "" : "s");
    const found = videos ? findTimelapses(list.timelapses, this.query) : findPrints(list.prints, this.query, filter);
    return html`<div class="family-search print-search">
        <ha-icon .icon=${UI_ICONS.search} aria-hidden="true"></ha-icon>
        <input
          class="family-input"
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder=${`Search ${count} ${what}`}
          aria-label=${`Search ${what}`}
          .value=${this.query}
          @input=${(event: Event) => {
            this.query = (event.target as HTMLInputElement).value;
            this.host.requestUpdate();
          }}
        />
      </div>
      ${filters.length
        ? segmentedControl({
            label: "Show", options: filters, value: filter, className: "pill-choice",
            onChange: (value) => {
              this.filter = value;
              this.host.requestUpdate();
            },
          })
        : nothing}
      <p class="family-visually-hidden" role="status">${found.length} of ${count} ${what} shown</p>
      ${found.length
        // Home Assistant updates the card many times a minute; several hundred tiles are drawn again only when they change.
        ? guard([list, this.query, filter, startable, this.context.library.broken, this.context.library.linked, JSON.stringify(format)], () =>
            html`<div class="print-grid">${videos
              ? repeat(found as Timelapse[], ({ id }) => id, (video) => this.videoTile(video))
              : repeat(found as SavedPrint[], ({ path, plate }) => `${plate} ${path}`, (print) => this.printTile(print, list, startable))}</div>`)
        : asyncState({ state: "empty", message: this.query.trim() ? `Nothing found for “${this.query.trim()}”.` : "Nothing here yet." })}`;
  }

  private printTile(print: SavedPrint, list: PrintList, startable: boolean): TemplateResult {
    const plate = plateLabel(print, list.prints);
    const problem = startable ? shortProblem(print) : "";
    const colors = [...new Set(print.filaments.map(({ color }) => color).filter((color): color is string => !!color))];
    return html`<button
      class="print-tile family-surface ${problem ? "unfit" : ""}"
      type="button"
      title=${[print.title, plate, print.problem?.message].filter(Boolean).join("\n")}
      aria-haspopup="dialog"
      @click=${(event: Event) => this.context.choosePrint(print, opener(event))}
    >
      ${printArt(this.context.library, ICONS.print, print.picture)}
      <span class="print-copy">
        <strong>${print.title}</strong>
        ${plate ? html`<small class="print-plate">${plate}</small>` : nothing}
        <small class="print-facts">
          ${print.seconds ? html`<span>${formatDuration(print.seconds * 1000)}</span>` : nothing}
          ${print.grams ? html`<span>${formatGrams(print.grams, this.context.format())}</span>` : nothing}
          <span>${colors.slice(0, DOTS).map((color) => html`<i class="color-dot" style=${swatchStyle([color])}></i>`)}${materials(print).join(", ")}</span>
        </small>
        ${problem ? html`<small class="print-problem">${problem}</small>` : nothing}
      </span>
    </button>`;
  }

  // Timelapses ------------------------------------------------------------------

  private videoFacts({ saved_at, size }: Timelapse): string[] {
    const format = this.context.format();
    const saved = parseTime(saved_at);
    return [
      saved === null ? "" : `Saved ${formatPastDay(saved, Date.now(), format)}`,
      `${formatNumber(size / 1e6, size < 1e7 ? 1 : 0, format)} MB`,
    ].filter(Boolean);
  }

  private videoTile(video: Timelapse): TemplateResult {
    return html`<button
      class="print-tile video family-surface"
      type="button"
      title=${video.title}
      aria-haspopup="dialog"
      @click=${(event: Event) => {
        this.videoId = video.id;
        this.context.open("timelapse", opener(event));
      }}
    >
      ${printArt(this.context.library, ICONS.timelapse, video.picture)}
      <span class="print-copy">
        <strong>${video.title}</strong>
        <small class="print-facts">${this.videoFacts(video).map((fact) => html`<span>${fact}</span>`)}</small>
      </span>
    </button>`;
  }

  private videoView(): PanelView {
    const { library } = this.context;
    const video = library.list?.timelapses.find(({ id }) => id === this.videoId);
    if (!video) {
      return { title: "Timelapse", content: notice({ message: "This timelapse is no longer saved in Home Assistant.", tone: "warning" }) };
    }
    const url = library.usable(video.url);
    return {
      title: video.title,
      wide: true,
      content: html`<div class="modal-content family-tile-group">
        ${url
          ? html`<video
              class="timelapse"
              src=${url}
              poster=${ifDefined(library.usable(video.picture) || undefined)}
              controls
              autoplay
              playsinline
              .muted=${true}
              @error=${() => library.failed(url)}
            ></video>`
          : library.loading
            ? asyncState({ state: "loading", message: "Opening the video…" })
            : notice({
                message: "The video cannot be played here.", tone: "warning",
                body: html`<a class="video-link" href=${video.url} target="_blank" rel="noreferrer">Open the file</a>`,
              })}
        <p class="family-hint">${this.videoFacts(video).join(" · ")}</p>
      </div>`,
    };
  }
}
