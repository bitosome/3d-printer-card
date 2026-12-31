import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import {
  GLOW_COLORS,
  UI_ICONS,
  UNAVAILABLE_TEXT,
  actionPill,
  buildGlow,
  deviceTile,
  levelMeter,
  mainReading,
  metricTile,
  navigationRow,
  navigationTiles,
  notice,
  stateChip,
  tileGlow,
} from "@bitosome/ha-card-ui";
import {
  answerQuestion,
  isStarting,
  type BlockingError,
  type ErrorAnswer,
  type SavedPrint,
} from "./bambu-control";
import { answerErrorCommand, changingFilament, filamentBusy, showsJobControls, usable } from "./commands";
import type { PrinterControlPanels } from "./control-panels";
import { ICONS } from "./icons";
import {
  available,
  colorName,
  entityNumber,
  formatDateTime,
  formatDuration,
  formatEnergy,
  formatEta,
  formatNumber,
  formatPastDay,
  formatPercent,
  formatPrice,
  formatReadyAt,
  formatRelative,
  heatGoal,
  heatingWords,
  humanize,
  isActiveStatus,
  isCalibration,
  isIdleStatus,
  isPrintingStatus,
  latestUpdate,
  maintenanceMessages,
  parseTime,
  percent,
  printEndTime,
  printerNotices,
  printerStatus,
  remainingMs,
  statusGlow,
  statusLabel,
  statusTone,
  swatchStyle,
  unitOf,
  type Tone,
} from "./model";
import { nozzleLayout, onTrackSwitch, type NozzleLayout } from "./nozzles";
import { noPrinter, showsControls, startsPrints, type DialogPage, type PanelView, type PrintContext } from "./panels";
import type { PrintRecords } from "./print-records";
import { isCalibrating, runsWrong, startOutcome, startStep } from "./prints";
import type { PrintsPanel } from "./prints-panel";
import { startProgress } from "./start-panel";
import type { AmsTray, AmsUnit, ExternalSpool, HassEntity, PrinterEntities, PrinterStatus, Quote } from "./types";

/** A printer keeps saying "finished" or "failed" until its next print. After this long it is simply ready. */
const RESULT_VISIBLE_MS = 12 * 60 * 60 * 1000;

export interface OverviewContext extends PrintContext {
  records: PrintRecords;
  controls: Pick<PrinterControlPanels, "filamentQuestion" | "jobRow">;
  prints: Pick<PrintsPanel, "lookFor">;
  camera(): TemplateResult;
}

/** The print before the present moment, from the recorder or from the printer's own sensors. */
interface LastPrint {
  task: string;
  /** Roughly when it began, to tell it from other prints. `start` is shown, so that one is known or null. */
  began: number | null;
  start: number | null;
  end: number | null;
  outcome: "finished" | "stopped" | null;
  connectionLost: boolean;
  /** The recorder has it, so its cost is known. */
  recorded: boolean;
  /** Its saved file, when Bambu Control has it. */
  print: SavedPrint | null;
}

const opener = (event: Event) => event.currentTarget as HTMLElement;

function heroAccent(status: PrinterStatus): string {
  switch (status) {
    case "paused":
    case "failed":
      return "var(--family-warning)";
    case "finished":
      return "var(--family-success)";
    default:
      return "var(--family-active)";
  }
}

function coverageNote(quote: Quote): string {
  if (quote.gaps) return " · partial";
  if (quote.unpricedEnergy > 0) return " · unpriced period";
  return "";
}

/** The card's main view. It reads; everything that commands the printer goes through the shared panels. */
export class OverviewPanel {
  /** The failed start the user has closed. */
  private dismissedStart = "";

  constructor(
    private host: ReactiveControllerHost,
    private context: OverviewContext,
  ) {}

  /** Another printer or configuration. */
  reset(): void {
    this.dismissedStart = "";
  }

  private get printer(): PrinterEntities {
    return this.context.printer() as PrinterEntities;
  }

  private get showControls(): boolean {
    return showsControls(this.context.config());
  }

  private number(value: number | null, digits = 0): string {
    return formatNumber(value, digits, this.context.format());
  }

  // Header ----------------------------------------------------------------------

  header(): TemplateResult {
    const config = this.context.config();
    const printer = this.context.printer();
    const chip = printer
      ? this.chip(printer)
      : {
          label: config?.printer_entity ? "Unavailable" : "Setup",
          tone: (this.context.hass()?.states[config?.printer_entity ?? ""] ? "error" : "neutral") as Tone,
        };
    const status = printer && printerStatus(printer);
    const works = !!printer && (isActiveStatus(status!) || isStarting(printer.helper?.start));
    return html`<header class="family-header">
      <div
        class="family-brand ${works ? "on" : ""}"
        style=${works ? `--family-brand-fill:${heroAccent(isActiveStatus(status!) ? status! : "printing")}` : nothing}
      >
        <ha-icon icon="mdi:printer-3d-nozzle" aria-hidden="true"></ha-icon>
      </div>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${printer?.name || config?.name || "3D printer"}</h1>
          ${stateChip({ ...chip, className: chip.tone === "accent" ? "in-progress" : "" })}
        </div>
        <div class="family-subtitle">${printer ? this.subtitle(printer) : "Bambu Lab printer"}</div>
      </div>
      ${printer
        ? html`<button
            class="family-icon-button"
            type="button"
            data-nav="details"
            title="Details"
            aria-label="Details"
            aria-haspopup="dialog"
            @click=${(event: Event) => this.context.open("details", opener(event))}
          >
            <ha-icon .icon=${UI_ICONS.details} aria-hidden="true"></ha-icon>
          </button>`
        : nothing}
    </header>`;
  }

  private chip(printer: PrinterEntities): { label: string; tone: Tone } {
    const status = printerStatus(printer);
    if (isStarting(printer.helper?.start) && !isActiveStatus(status)) return { label: "Starting", tone: "accent" };
    if (isCalibrating(printer) && status !== "paused") return { label: "Calibrating", tone: "accent" };
    const error = printerNotices(printer).some((item) => item.tone === "error");
    if (error && isIdleStatus(status)) return { label: "Check printer", tone: "error" };
    if (isIdleStatus(status) && filamentBusy(printer)) {
      return { label: changingFilament(printer) ? "Changing filament" : "Busy", tone: "accent" };
    }
    if (status !== "idle" && !this.resultIsOld(printer)) return { label: statusLabel(status), tone: statusTone(status) };
    return { label: "Ready", tone: "success" };
  }

  private subtitle(printer: PrinterEntities): TemplateResult | string {
    const now = Date.now();
    const status = printerStatus(printer);
    const end = printEndTime(status, printer.end, printer.remaining, now);
    const format = this.context.format();
    if (end !== null) {
      return html`<time
        class="hero-ready"
        datetime=${new Date(end).toISOString()}
        title=${`Estimated ready ${formatDateTime(end, format)}`}
        >${formatReadyAt(end, now, format)}</time
      >`;
    }
    if (status === "offline" || status === "unavailable") {
      const updated = latestUpdate(printer);
      return updated === null ? "Bambu Lab printer" : `Updated ${formatRelative(updated, now)}`;
    }
    const mode = printer.mqttMode?.state;
    return mode === "local" ? "Local connection" : mode === "bambu_cloud" ? "Bambu Lab cloud connection" : "Bambu Lab printer";
  }

  // Notices ---------------------------------------------------------------------

  notices(): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!printer) return nothing;
    const status = printerStatus(printer);
    const notices: unknown[] = [];
    if (status === "offline" || status === "unavailable") {
      notices.push(
        notice({
          message:
            status === "unavailable"
              ? "The printer is unavailable or offline. Readings may be stale and cost tracking is paused."
              : "The printer is offline. Readings may be stale and cost tracking is paused.",
          tone: "warning",
        }),
      );
    }
    const question = this.showControls ? this.context.controls.filamentQuestion() : nothing;
    notices.push(question);
    for (const { details, error, ...item } of printerNotices(printer, question !== nothing)) {
      const answers = error && this.showControls ? this.answers(printer, error) : [];
      notices.push(
        notice({
          ...item,
          actions: [
            ...answers,
            ...(details && !answers.length ? [{ label: "Details", hasPopup: "dialog" as const, onClick: () => this.context.open("details") }] : []),
          ],
        }),
      );
    }
    // An answer can fail because the printer has another error by then, so its result stays.
    notices.push(this.context.feedback("error"), this.startNotice(printer));
    if (printer.door?.state === "on" && isPrintingStatus(status)) {
      notices.push(notice({ message: `The enclosure door is open${isCalibrating(printer) ? "" : " while printing"}.`, tone: "warning" }));
    }
    const visible = notices.filter((item) => item !== nothing);
    return visible.length ? html`<div class="notices">${visible}</div>` : nothing;
  }

  /** The answers the printer accepts for its error, as buttons. Resume is already one of the print's own. */
  private answers(printer: PrinterEntities, error: BlockingError) {
    const { commands } = this.context;
    if (printer.helper?.state !== "ready") return [];
    const resumes = printerStatus(printer) === "paused" && showsJobControls(printer) && usable(printer.controls.resume);
    return error.answers.flatMap((answer) => {
      if (answer.action === "resume" && resumes) return [];
      const command = answerErrorCommand(printer, answer);
      if (!command?.allowed(printer)) return [];
      return [{
        label: command.label,
        hasPopup: answerQuestion(error, answer) ? "dialog" as const : undefined,
        pending: commands.pending(command.id),
        pendingLabel: "Waiting for the printer…",
        disabled: commands.pending("error"),
        onClick: (event?: Event) => this.answer(answer, error, event),
      }];
    });
  }

  private answer(answer: ErrorAnswer, error: BlockingError, event?: Event): void {
    const printer = this.context.printer();
    const command = printer && answerErrorCommand(printer, answer);
    // The error on screen may have made way for another one since this was drawn.
    if (!printer || !command || printer.helper?.error?.code !== error.code) return;
    const { commands } = this.context;
    const onSend = () => commands.sectionOutcomes("error").forEach(([id]) => commands.dismiss(id));
    const question = answerQuestion(error, answer);
    if (question) {
      this.context.confirm({ ...question, action: command.label, command, onSend }, event ? opener(event) : undefined);
      return;
    }
    onSend();
    void commands.send(command);
  }

  private startNotice(printer: PrinterEntities): TemplateResult | typeof nothing {
    const start = printer.helper?.start;
    const outcome = start && startOutcome(start);
    if (!outcome || start.id === this.dismissedStart) return nothing;
    // Once the printer prints, or half a day later, an old start no longer matters; wrong trays matter only while it prints.
    if (isActiveStatus(printerStatus(printer)) !== runsWrong(start)) return nothing;
    // Nor does it once another print has begun. An unconfirmed start may have become a print already, so there its end counts.
    const next = parseTime(printer.start?.state) ?? 0;
    const ended = start.state === "unconfirmed" && !runsWrong(start) ? this.lastPrint(printer)?.end ?? 0 : 0;
    if (start.changedAt && Math.max(next, ended) > start.changedAt) return nothing;
    if (Date.now() - (start.changedAt ?? Date.now()) > RESULT_VISIBLE_MS) return nothing;
    return notice({
      ...outcome,
      action: {
        label: "Dismiss",
        onClick: () => {
          this.dismissedStart = start.id;
          this.host.requestUpdate();
        },
      },
    });
  }

  // Main view -------------------------------------------------------------------

  body(accessories: unknown): TemplateResult {
    const camera = this.context.config()?.show_camera && this.printer.camera ? this.context.camera() : nothing;
    return html`<main class="panel" aria-label="overview panel">
        <div class="overview-grid ${camera === nothing ? "" : "with-camera"}">${this.jobTile()} ${camera}</div>
        ${this.readings()} ${accessories} ${this.maintenance()}
      </main>
      ${this.navigation()}`;
  }

  // The print -------------------------------------------------------------------

  private jobTile(): TemplateResult {
    const { printer } = this;
    if (isActiveStatus(printerStatus(printer))) return this.activeTile(printer);
    if (isStarting(printer.helper?.start)) return this.startTile(printer);
    return this.lastTile(printer);
  }

  private hero(options: {
    status: PrinterStatus;
    glows: boolean;
    label: string;
    content: unknown;
  }): TemplateResult {
    const info = statusGlow(options.status);
    const active = options.glows && info.active;
    const glow = buildGlow(
      {
        weak: `color-mix(in srgb, ${info.color} 12%, transparent)`,
        strong: `color-mix(in srgb, ${info.color} 26%, transparent)`,
      },
      info.mode,
      active,
    );
    return html`<div class="hero-wrap family-tile-wrap">
      ${tileGlow(glow)}
      <section
        class="hero family-surface family-tile-face ${active ? "on" : ""}"
        style=${`--hero-accent:${heroAccent(options.status)}`}
        aria-label=${options.label}
      >
        ${options.content}
      </section>
    </div>`;
  }

  private activeTile(printer: PrinterEntities): TemplateResult {
    const status = printerStatus(printer);
    const progress = percent(entityNumber(printer.progress));
    const left = remainingMs(printer.remaining);
    const weight = entityNumber(printer.printWeight);
    const task = this.taskTitle(printer);
    const calibrating = isCalibrating(printer);
    const facts = calibrating ? [] : [
      status === "preparing" && available(printer.stage) ? humanize(printer.stage?.state) :
        available(printer.currentLayer) && available(printer.totalLayers)
          ? `Layer ${printer.currentLayer?.state} of ${printer.totalLayers?.state}`
          : null,
      weight ? `${this.number(weight, 1)} g` : null,
    ].filter((value): value is string => !!value);
    return this.hero({
      status,
      glows: true,
      label: calibrating && status !== "paused" ? task : `${statusLabel(status)}: ${task}`,
      content: html`<div class="hero-top">
          ${this.picture(null, this.coverUrl(printer))}
          <div class="hero-copy">
            <h2 class="hero-task">${task}</h2>
            <div class="hero-progress-row">
              ${mainReading({ value: progress === undefined ? undefined : this.number(progress), unit: "%", className: "hero-percent" })}
              <span class="hero-remaining">${left !== null && left > 0 ? `${formatEta(left)} left` : "Time left unknown"}</span>
            </div>
          </div>
        </div>
        ${levelMeter({ value: progress, label: "Print progress", role: "progressbar", className: "progress-meter" })}
        <div class="hero-meta">${facts.map((value) => html`<span>${value}</span>`)}${this.cost(" so far")}</div>
        ${this.showControls ? this.context.controls.jobRow({ more: true }) : nothing}`,
    });
  }

  private taskTitle(printer: PrinterEntities): string {
    return (available(printer.task) && this.context.printTitle(printer.task!.state, parseTime(printer.start?.state))) || "Current print";
  }

  /** The file is on its way: something is at work, although nothing in the printer moves yet. */
  private startTile(printer: PrinterEntities): TemplateResult {
    const start = printer.helper!.start;
    const title = this.context.library.startTitle() || "Print";
    return this.hero({
      status: "preparing",
      glows: true,
      label: `Starting: ${title}`,
      content: html`<div class="hero-top">
          ${this.picture(this.context.library.started()?.picture)}
          <div class="hero-copy">
            <span class="eyebrow">Starting a print</span>
            <h2 class="hero-task">${title}</h2>
            <span class="hero-note" role="status">${startStep(start, this.context.format()).text}</span>
          </div>
        </div>
        ${startProgress(printer, this.context)} ${this.context.feedback("start")}`,
    });
  }

  private lastTile(printer: PrinterEntities): TemplateResult {
    const last = this.lastPrint(printer);
    const format = this.context.format();
    const status = printerStatus(printer);
    const away = status === "offline" || status === "unavailable";
    const same = !!last && last.task === printer.task?.state;
    const eyebrow = last
      ? `Last print ${last.outcome ?? (last.end ? "ended" : "")} ${last.end ? formatPastDay(last.end, Date.now(), format) : ""}`.trim()
      : away ? "Printer offline" : "Ready to print";
    const title = last ? this.context.printTitle(last.task, last.began) || "Print" : "No active print";
    const grams = last?.print?.grams ?? (same ? entityNumber(printer.printWeight) : null);
    const facts = last
      ? [
          last.start !== null && last.end !== null ? formatDuration(last.end - last.start) : null,
          grams ? `${this.number(grams)} g` : null,
          material(last.print),
          last.connectionLost ? "connection lost" : null,
        ].filter((value): value is string => !!value)
      : [away ? "Last known readings" : "Waiting for a print"];
    return this.hero({
      status,
      // A finished print is said in words; only one that stopped still asks for a look.
      glows: status === "failed" && !this.resultIsOld(printer),
      label: `${eyebrow}: ${title}`,
      content: html`<div class="hero-top">
          ${this.picture(last?.print?.picture, !last || same ? this.coverUrl(printer) : "")}
          <div class="hero-copy">
            <span class="eyebrow">${eyebrow}</span>
            <h2 class="hero-task ${last ? "" : "muted"}">${title}</h2>
            <div class="hero-facts">${facts.map((value) => html`<span>${value}</span>`)}${last?.recorded ? this.cost() : nothing}</div>
          </div>
        </div>
        ${this.printActions(printer, last)}
        ${this.context.feedback("job", "answer", "start")}`,
    });
  }

  private printActions(printer: PrinterEntities, last: LastPrint | null): TemplateResult | typeof nothing {
    const { library } = this.context;
    if (!last || !printer.helper || !startsPrints(printer, this.context.config())) return nothing;
    return html`<div class="hero-actions">
      ${actionPill({
            label: "Print again", icon: "mdi:play", hasPopup: "dialog",
            // Offline or not set up, it only leads to the reason.
            primary: printer.helper.state === "ready",
            disabled: library.loading && !library.list,
            onClick: (event?: Event) => {
              if (last.print) {
                this.context.choosePrint(last.print, event && opener(event));
                return;
              }
              this.context.prints.lookFor(last.task, last.began);
              this.context.open("prints", event && opener(event));
            },
          })}
    </div>`;
  }

  private lastPrint(printer: PrinterEntities): LastPrint | null {
    const { records, library } = this.context;
    const session = records.lastCompletedSession();
    const own = this.ownLastPrint(printer);
    // The recorder is asked about one day, and only a little after a print has ended. The printer itself still names an older or a newer print.
    // Its start is rounded down to the minute. The recorded print's own one is earlier still: it ran for a minute or more.
    if (!session || (own && (own.began ?? 0) > session.end - 60_000)) return own;
    const task = session.task ?? "";
    return {
      task,
      began: session.start,
      start: session.partialStart ? null : session.start,
      end: session.end,
      outcome: session.status === "finished" ? "finished" : session.status === "failed" ? "stopped" : null,
      connectionLost: session.partialEnd,
      recorded: true,
      print: library.named(task, session.start),
    };
  }

  private ownLastPrint(printer: PrinterEntities): LastPrint | null {
    const task = available(printer.task) ? String(printer.task?.state).trim() : "";
    if (!task || isCalibration(task)) return null;
    const status = printerStatus(printer);
    const end = parseTime(printer.end?.state);
    const past = end !== null && end <= Date.now();
    const began = parseTime(printer.start?.state);
    return {
      task,
      began,
      start: past ? began : null,
      end: past ? end : null,
      outcome: status === "finished" ? "finished" : status === "failed" ? "stopped" : null,
      connectionLost: false,
      recorded: false,
      print: this.context.library.named(task, began),
    };
  }

  /** The last print's result has been on screen long enough. A calibration has none to look at. */
  private resultIsOld(printer: PrinterEntities): boolean {
    const status = printerStatus(printer);
    if (status !== "finished" && status !== "failed") return false;
    if (isCalibration(printer.task?.state)) return true;
    const end = this.lastPrint(printer)?.end;
    return !!end && Date.now() - end > RESULT_VISIBLE_MS;
  }

  private cost(suffix = ""): TemplateResult | typeof nothing {
    const { records } = this.context;
    if (!records.costConfigured) return nothing;
    const format = this.context.format();
    const quote = records.currentQuote();
    const missing = !quote
      ? suffix ? "Estimating cost…" : null
      : quote.energy <= 0 && quote.gaps
        ? "No cost estimate"
        : quote.pricedEnergy <= 0 && quote.unpricedEnergy > 0
          ? "Cost unpriced"
          : null;
    if (!quote && !missing) return nothing;
    const value = missing ?? records.cost(quote!.cost);
    const note = quote
      ? `${formatEnergy(quote.energy, format)} · ${
          quote.averagePrice !== null
            ? `avg ${formatPrice(quote.averagePrice, format)} ${records.priceUnit}`
            : "no priced energy"
        }${coverageNote(quote)}`
      : "Reading recorder history for this print";
    return html`<button
      class="cost-button"
      type="button"
      aria-haspopup="dialog"
      title=${note}
      aria-label=${`Electricity cost: ${value}${missing ? "" : suffix}. ${note}. Open print history.`}
      @click=${(event: Event) => this.context.open("history", opener(event))}
    ><span class="cost-value">${value}</span>${missing ? nothing : suffix}</button>`;
  }

  // Picture ---------------------------------------------------------------------

  /** The state is the time of the picture: with it in the address, a new picture is not taken from the browser's cache. */
  private coverUrl({ coverImage }: PrinterEntities): string {
    const address = coverImage?.attributes?.entity_picture;
    if (!available(coverImage) || typeof address !== "string" || !address) return "";
    return `${address}${address.includes("?") ? "&" : "?"}state=${encodeURIComponent(coverImage!.state)}`;
  }

  /** The saved print's picture, or else the printer's own. */
  private picture(saved: string | null | undefined, cover = ""): TemplateResult {
    const url = this.context.library.usable(saved, cover);
    if (!url) {
      return html`<div class="hero-art" aria-hidden="true">
        <ha-icon .icon=${ICONS.print}></ha-icon>
      </div>`;
    }
    return html`<button
      class="hero-art"
      type="button"
      title="Open print preview"
      aria-label="Open print preview"
      aria-haspopup="dialog"
      @click=${(event: Event) => this.context.open("preview", opener(event))}
    >
      <img src=${url} alt="" loading="lazy" @error=${() => this.context.library.failed(url, url === saved)} />
    </button>`;
  }

  /** The picture alone, large. */
  previewView(): PanelView {
    const printer = this.context.printer();
    if (!printer) return { title: "Print preview", content: noPrinter(), wide: true };
    const start = printer.helper?.start;
    const active = isActiveStatus(printerStatus(printer));
    const last = active ? null : this.lastPrint(printer);
    const starting = !active && isStarting(start);
    const { library } = this.context;
    const saved = starting ? library.started()?.picture : last?.print?.picture;
    const url = library.usable(saved, starting ? "" : this.coverUrl(printer));
    const caption = active ? this.taskTitle(printer) : starting ? library.startTitle() : last && this.context.printTitle(last.task, last.began);
    return {
      title: "Print preview",
      wide: true,
      content: html`<div class="preview-dialog">
        ${url
          ? html`<img class="preview-large" src=${url} alt="Print preview" @error=${() => library.failed(url, url === saved)} />`
          : html`<div class="empty-state">
              <strong>Print preview unavailable</strong>
              <span>The Bambu cover image is not available for this print.</span>
            </div>`}
        <p class="family-hint">${caption || "Print preview"}</p>
      </div>`,
    };
  }

  // Nozzles, bed and chamber ----------------------------------------------------

  /** One tile each, three to a row: what is heated first, then what feeds the nozzles. */
  private readings(): TemplateResult | typeof nothing {
    const { printer } = this;
    const layout = nozzleLayout(printer);
    const heat = [
      ...layout.nozzles.map((nozzle) => this.heatTile({
        name: nozzle.label,
        shortName: nozzle.side ? `Nozzle ${nozzle.side === "left" ? "L" : "R"}` : undefined,
        icon: ICONS.nozzle,
        reading: nozzle.side ? `${nozzle.side}-nozzle` : "nozzle",
        entity: nozzle.temperature,
        target: nozzle.target,
        unused: isActiveStatus(printerStatus(printer)) && nozzle.side !== null && !nozzle.selected,
      })),
      this.heatTile({ name: "Bed", icon: ICONS.bed, reading: "bed", entity: printer.bed, target: printer.bedTarget }),
      this.heatTile({
        name: "Chamber", icon: ICONS.chamber, reading: "chamber", entity: printer.chamber, target: printer.chamberTarget,
      }),
    ];
    const tiles = [...heat, ...(this.context.config()?.show_ams === false ? [] : this.sourceTiles(layout, printer))]
      .filter((tile) => tile !== nothing);
    return tiles.length ? html`<div class="readings family-tile-grid">${tiles}</div>` : nothing;
  }

  /** A reading leads to the page that changes it; a read-only card shows the entity instead. */
  private readingAction(entity: HassEntity) {
    return this.showControls
      ? { hint: "Open printer control", dialog: true, run: (event: Event) => this.context.open("control", opener(event)) }
      : { hint: "Open entity details", dialog: false, run: () => this.context.moreInfo(entity.entity_id) };
  }

  private heatTile(options: {
    name: string;
    shortName?: string;
    icon: string;
    reading: string;
    entity: HassEntity | null;
    target: HassEntity | null;
    /** The print does not use this nozzle. */
    unused?: boolean;
  }): TemplateResult | typeof nothing {
    const { name, entity, target } = options;
    if (!entity) return nothing;
    const value = available(entity) ? entityNumber(entity) : null;
    const goal = heatGoal(target);
    const on = value !== null && !!goal;
    const unit = unitOf(entity) || "°C";
    const wanted = on ? `${this.number(goal)} ${unitOf(target) || unit}` : "";
    const spoken = value === null
      ? UNAVAILABLE_TEXT.toLowerCase()
      : [`${this.number(value)} ${unit}`, wanted ? `target ${wanted}` : options.unused ? "not used" : heatingWords(target)].filter(Boolean).join(", ");
    const action = this.readingAction(entity);
    // A grey disc says that it is off, so only a target needs words.
    return html`<div class="family-tile-wrap" data-reading=${options.reading}>
      ${tileGlow(buildGlow(GLOW_COLORS.heat, "static", on))}
      ${metricTile({
        label: name,
        shortLabel: options.shortName,
        icon: options.icon,
        value: this.number(value),
        unit,
        available: value !== null,
        note: wanted ? `of ${wanted}` : undefined,
        on,
        activeTone: "heat",
        ariaLabel: `${name}: ${spoken}. ${action.hint}`,
        hasPopup: action.dialog ? "dialog" : undefined,
        onClick: action.run,
      })}
    </div>`;
  }

  // Filament ----------------------------------------------------------------------

  private sourceTiles(layout: NozzleLayout, printer: PrinterEntities): TemplateResult[] {
    const units = [
      ...layout.nozzles.flatMap((nozzle) => nozzle.units.map((unit) => ({ unit, feeds: nozzle.side ? nozzle.label : "" }))),
      ...layout.units.map((unit) => ({ unit, feeds: onTrackSwitch(unit) ? "Track switch" : "" })),
    ].sort((a, b) => a.unit.index - b.unit.index);
    const spools = [
      ...layout.nozzles.flatMap((nozzle) => nozzle.spools.map((spool) => ({ spool, feeds: nozzle.side ? nozzle.label : "" }))),
      ...layout.spools.map((spool) => ({ spool, feeds: "" })),
    ];
    // Without an AMS the external spool is the only source, so it shows even when it is empty.
    const shown = units.length ? spools.filter(({ spool }) => !spool.empty || spool.active) : spools;
    return [
      ...units.map(({ unit, feeds }) => this.unitTile(unit, feeds, printer)),
      ...shown.map(({ spool, feeds }) => this.spoolTile(spool, feeds, shown.length > 1, printer)),
    ];
  }

  private feeding(printer: PrinterEntities): boolean {
    return printerStatus(printer) === "printing" && !isCalibrating(printer);
  }

  private unitTile(unit: AmsUnit, feeds: string, printer: PrinterEntities): TemplateResult {
    const active = this.feeding(printer) ? unit.trays.find((tray) => tray.active) : undefined;
    const loaded = unit.trays.find((tray) => tray.loaded);
    const humidity = entityNumber(unit.humidity);
    const damp = humidity === null ? "" : formatPercent(humidity, this.context.format());
    const left = unit.drying && unit.dryingRemaining ? formatDuration(unit.dryingRemaining * 60_000) : "";
    const spoken = [
      feeds,
      active ? `printing from tray ${active.slot}` : loaded ? `tray ${loaded.slot} loaded` : "",
      unit.drying ? `drying${left ? `, ${left} left` : ""}` : "",
      damp && `${damp} humidity`,
      ...unit.trays.map((tray) => `tray ${tray.slot} ${tray.empty ? "empty" : `${colorName(tray.color)} ${tray.name}`}`),
    ];
    return this.sourceTile({
      name: unit.label,
      spoken,
      spools: unit.trays,
      feeding: !!active,
      drying: unit.drying,
      state: unit.drying ? "Drying" : undefined,
      humidity: unit.drying ? "" : damp,
    });
  }

  private spoolTile(spool: ExternalSpool, feeds: string, several: boolean, printer: PrinterEntities): TemplateResult {
    const active = this.feeding(printer) && spool.active;
    const remain = spool.remainEnabled && spool.remain !== null && spool.remain >= 0
      ? formatPercent(Math.min(100, spool.remain), this.context.format()) : null;
    const state = spool.empty ? "Empty" : [spool.type || spool.name, remain].filter(Boolean).join(" · ");
    return this.sourceTile({
      name: several && spool.nozzle ? `External ${spool.nozzle === "left" ? "L" : "R"}` : "External",
      spoken: ["external spool", feeds, active ? "printing from this spool" : "", spool.empty ? "" : colorName(spool.color), spool.empty ? "empty" : state],
      spools: [spool],
      feeding: active,
      drying: false,
      state,
    });
  }

  private sourceTile(options: {
    name: string;
    spoken: string[];
    spools: (AmsTray | ExternalSpool)[];
    feeding: boolean;
    drying: boolean;
    state?: string;
    humidity?: string;
  }): TemplateResult {
    const tone = options.drying ? "heat" : "active";
    const on = options.drying || options.feeding;
    return html`<div class="family-tile-wrap" data-source=${options.name}>
      ${tileGlow(buildGlow(GLOW_COLORS[tone], "static", on))}
      <button
        class="family-device-face ${on ? "on" : ""}"
        type="button"
        aria-haspopup="dialog"
        aria-label=${`${options.name}: ${options.spoken.filter(Boolean).join(", ")}. Open filament`}
        @click=${(event: Event) => this.context.open("ams", opener(event))}
      >
        ${deviceTile({
          name: options.name,
          icon: ICONS.filament,
          on,
          tone,
          state: options.state,
          body: html`<span class="spool-dots">${options.spools.map((spool) => html`<span
              class="spool-dot ${spool.empty ? "empty" : spool.colors.length ? "" : "none"} ${options.feeding && spool.active ? "active" : ""}"
              style=${swatchStyle(spool.empty ? [] : spool.colors)}
            ></span>`)}</span>
            ${options.humidity
              ? html`<span class="humidity"><ha-icon icon="mdi:water-percent" aria-hidden="true"></ha-icon>${options.humidity}</span>`
              : nothing}`,
        })}
      </button>
    </div>`;
  }

  // Reminders and navigation ----------------------------------------------------

  private maintenance(): TemplateResult | typeof nothing {
    const messages = maintenanceMessages(this.printer);
    if (!messages.length) return nothing;
    return navigationRow({
      label: messages.length === 1 ? "1 maintenance reminder" : `${messages.length} maintenance reminders`,
      secondary: messages[0].message,
      icon: ICONS.reminder,
      tone: "warning",
      className: "maintenance",
      onClick: (event) => this.context.open("details", opener(event)),
    });
  }

  private navigation(): TemplateResult {
    const items: { page: DialogPage; label: string; icon: string; show: boolean }[] = [
      { page: "prints", label: "Prints", icon: "mdi:view-grid-outline", show: !!this.printer.helper },
      { page: "control", label: "Control", icon: "mdi:tune", show: this.showControls },
      { page: "ams", label: "Filament", icon: ICONS.filament, show: this.context.config()?.show_ams !== false },
    ];
    return navigationTiles({
      label: "Printer sections",
      items: items.filter((item) => item.show).map((item) => ({
        id: item.page,
        label: item.label,
        icon: item.icon,
        onClick: (event) => this.context.open(item.page, opener(event)),
      })),
    });
  }
}

/** "black PETG", or the materials of a print with several filaments. */
function material(print: SavedPrint | null): string | null {
  if (!print?.filaments.length) return null;
  const [first, ...rest] = print.filaments;
  if (!rest.length) return `${colorName(first.color)} ${first.type}`.trim();
  return [...new Set(print.filaments.map((item) => item.type))].join(" and ");
}
