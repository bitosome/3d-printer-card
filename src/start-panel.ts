import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import { live } from "lit/directives/live.js";
import {
  UI_ICONS,
  actionPill,
  asyncState,
  controlRow,
  levelMeter,
  notice,
  segmentedControl,
  stateChip,
  switchRow,
} from "@bitosome/ha-card-ui";
import {
  cancelStartCommand,
  fetchPlan,
  helperReason,
  isStarting,
  type PlanTray,
  type PlateFilament,
  type SavedPrint,
  type StartPlan,
} from "./bambu-control";
import type { PrinterCommand } from "./commands";
import { errorText } from "./error-text";
import { colorName, formatDuration, formatNumber, formatPercent, formatReadyAt, humanize, swatchStyle } from "./model";
import { noPrinter, showsControls, startsPrints, type PanelView, type PrintContext } from "./panels";
import {
  fittingTrays,
  formatGrams,
  hasBegun,
  isAbout,
  planKey,
  planWarnings,
  startOutcome,
  startPrintCommand,
  startStep,
  type Switch,
} from "./prints";
import { PRINT_ICON, printArt } from "./prints-panel";
import type { PrinterEntities } from "./types";

const SWITCHES: { value: Switch; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "on", label: "On" },
  { value: "off", label: "Off" },
];

const EXTERNAL = "External spool";

const capital = (text: string) => text.replace(/^./, (first) => first.toUpperCase());

/** "Black PETG" */
const filamentName = ({ type, color }: Pick<PlateFilament, "type" | "color">) => capital(`${colorName(color)} ${type}`.trim());

/** Its file will never print here as the printer is now, whatever happens to the trays. */
const neverFits = ({ problem }: SavedPrint) => !!problem && problem.code !== "not_ready";

const caution = (message: string) => html`<p class="start-line warning">
  <ha-icon icon="mdi:alert-outline" aria-hidden="true"></ha-icon><span>${message}</span>
</p>`;

/** How far a start is and the way out of it, on the main view and on the start page. */
export function startProgress(printer: PrinterEntities, context: PrintContext): TemplateResult {
  const { commands } = context;
  const step = startStep(printer.helper?.start, context.format());
  const cancel = showsControls(context.config()) ? cancelStartCommand(printer) : null;
  return html`${levelMeter({
      value: step.value, label: "Start of the print", valueText: step.text, role: "progressbar", className: "progress-meter",
    })}
    ${cancel || commands.pending("start.cancel")
      ? html`<div class="hero-actions">${actionPill({
          label: "Cancel", ariaLabel: "Cancel the start",
          pending: commands.pending("start.cancel"), pendingLabel: "Cancelling…",
          onClick: () => void commands.send(cancel),
        })}</div>`
      : nothing}`;
}

const LOOK_AGAIN_MS = 5_000;

/** The page of one saved print: what it needs, the trays it prints from, and its start. */
export class StartPanel {
  /** Routes carry no parameters, so the page remembers which print it is about. */
  private print: SavedPrint | null = null;
  private plan: StartPlan | null = null;
  private error = "";
  private loading = false;
  private generation = 0;
  /** The state of the printer that the plan, or the wait for it, belongs to. */
  private plannedFor = "";
  private plannedAt = 0;
  /** The last start that was over before this page had anything to do with it. */
  private earlierStart = "";

  private trays = new Map<number, string>();
  /** Filaments whose tray no longer fitted. */
  private moved = new Set<number>();
  private bedLeveling: Switch = "auto";
  private flowCalibration: Switch = "auto";
  private timelapse = true;
  private plateIsEmpty = false;
  /** The confirmation was withdrawn: the plan has been asked for again since. */
  private confirmAgain = false;

  constructor(
    private host: Pick<ReactiveControllerHost, "requestUpdate">,
    private context: PrintContext,
  ) {}

  choose(print: SavedPrint): void {
    this.closed();
    // What became of the last attempt was about another page.
    this.context.commands.dismiss("start.print");
    this.print = print;
    const printer = this.context.printer();
    const start = printer?.helper?.start;
    this.earlierStart = !start || (isStarting(start) && !hasBegun(printer!)) ? "" : start.id;
  }

  /** The dialog has closed. */
  closed(): void {
    this.generation++;
    this.print = null;
    this.plan = null;
    this.error = "";
    this.loading = false;
    this.plannedFor = "";
    this.trays.clear();
    this.moved.clear();
    this.bedLeveling = "auto";
    this.flowCalibration = "auto";
    this.timelapse = true;
    this.plateIsEmpty = false;
    this.confirmAgain = false;
  }

  /** Call after each update while the page is open: it keeps the plan current and leaves once the print runs. */
  settle(): void {
    const printer = this.context.printer();
    if (!printer || !this.print) return;
    if (this.mine(printer) && hasBegun(printer)) {
      this.context.leave(Infinity);
      return;
    }
    if (!startsPrints(printer, this.context.config()) || this.underWay(printer)) return;
    const key = planKey(printer);
    if (key !== this.plannedFor || this.contradicted(printer)) void this.load(printer, key);
  }

  /** A plan made in a short gap of the connection says that the printer is away, and the control sensor may never notice the gap. */
  private contradicted(printer: PrinterEntities): boolean {
    return !this.loading && printer.helper?.state === "ready" && Date.now() - this.plannedAt > LOOK_AGAIN_MS &&
      !!this.plan?.blocked.some(({ code }) => code === "not_ready");
  }

  /** The printer's last start is about this plate, and happened on this page or was under way when it opened. */
  private mine(printer: PrinterEntities): boolean {
    const start = printer.helper?.start;
    return !!start && !!this.print && isAbout(start, this.print) && start.id !== this.earlierStart;
  }

  private underWay(printer: PrinterEntities): boolean {
    return this.context.commands.pending("start.print") || (this.mine(printer) && isStarting(printer.helper?.start));
  }

  private async load(printer: PrinterEntities, key: string): Promise<void> {
    const hass = this.context.hass();
    const { print } = this;
    if (!hass || !printer.helper || !print) return;
    const generation = ++this.generation;
    this.plannedFor = key;
    this.plannedAt = Date.now();
    this.loading = true;
    this.error = "";
    // Whatever has changed, a print may have come and gone since someone looked at the plate.
    if (this.plateIsEmpty) this.confirmAgain = true;
    this.plateIsEmpty = false;
    this.host.requestUpdate();
    try {
      const plan = await fetchPlan(hass, printer.helper, print);
      if (generation === this.generation) this.apply(plan);
    } catch (error) {
      if (generation === this.generation) this.error = errorText(error);
    }
    if (generation !== this.generation) return;
    this.loading = false;
    this.host.requestUpdate();
  }

  private apply(plan: StartPlan): void {
    this.plan = plan;
    const chosen = this.trays;
    this.trays = fittingTrays(plan, chosen);
    for (const [filament, tray] of chosen) if (this.trays.get(filament) !== tray) this.moved.add(filament);
  }

  /** The plan is about the printer as it is this moment. */
  private isCurrent(printer: PrinterEntities): boolean {
    return !!this.plan && !this.loading && !this.error && this.plannedFor === planKey(printer);
  }

  private command(printer: PrinterEntities): PrinterCommand | null {
    const { plan } = this;
    if (!plan) return null;
    const { trays, bedLeveling, flowCalibration, timelapse, plateIsEmpty } = this;
    return startPrintCommand(printer, plan.print, { trays, bedLeveling, flowCalibration, timelapse, plateIsEmpty }, (now) =>
      this.isCurrent(now) && this.plan === plan && !plan.blocked.length && this.plateIsEmpty &&
      plan.filaments.every(({ filament }) => trays.has(filament)));
  }

  private send(): void {
    const printer = this.context.printer();
    const command = printer && this.command(printer);
    if (!printer || !command?.allowed(printer)) return;
    this.earlierStart = printer.helper!.start.id;
    void this.context.commands.send(command);
    // What follows is another start: it needs a new look at the plate, and a new plan.
    this.plateIsEmpty = false;
    this.confirmAgain = false;
    this.plannedFor = "";
  }

  // View --------------------------------------------------------------------------

  view(): PanelView {
    const printer = this.context.printer();
    if (!printer || !this.print) return { title: "Start print", content: noPrinter() };
    const print = this.plan?.print ?? this.print;
    if (this.underWay(printer)) return this.progressView(printer, print);
    if (!startsPrints(printer, this.context.config())) return this.readOnlyView(printer, print);
    const { plan } = this;
    // Trays and doors do not matter to a file that never fits.
    const blocked = plan ? (neverFits(print) ? [print.problem!] : plan.blocked) : [];
    const open = !!plan && !plan.blocked.length;
    // Its trays are then what they last were, or unknown.
    const notAsked = blocked.some(({ code }) => code === "not_ready");
    const command = this.command(printer);
    return {
      title: "Start print",
      equalFooter: true,
      content: html`<div class="modal-content">
        ${this.outcome(printer)} ${this.context.feedback("start")}
        ${this.summary(printer, print)}
        ${this.error
          ? asyncState({ state: "error", message: this.error, retrying: this.loading, onRetry: () => {
              this.plannedFor = "";
              this.host.requestUpdate();
            } })
          : nothing}
        ${blocked.length
          ? notice({
              title: neverFits(print) ? "This file cannot be printed here" : "It cannot start now", tone: "warning",
              message: blocked[0].message,
              body: blocked.length > 1
                ? html`<ul class="reasons">${blocked.slice(1).map(({ message }) => html`<li>${message}</li>`)}</ul>`
                : undefined,
            })
          : nothing}
        ${plan && !neverFits(print) && !notAsked ? this.trayTiles(printer, plan) : this.filamentList(print)}
        ${plan ? nothing : this.error ? nothing : asyncState({ state: "loading", message: "Checking the printer and its trays…" })}
        ${open ? html`${this.options()} ${this.readyTile(printer, plan)}` : nothing}
      </div>`,
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.context.leave() })}
        ${actionPill({
          label: "Start print", icon: "mdi:play", primary: true,
          pending: this.loading, pendingLabel: "Checking…",
          disabled: !command?.allowed(printer),
          onClick: () => this.send(),
        })}`,
    };
  }

  private progressView(printer: PrinterEntities, print: SavedPrint): PanelView {
    return {
      title: "Starting print",
      content: html`<div class="modal-content">
        <section class="group family-surface start-running" aria-label="Start of the print">
          <div class="start-summary">
            ${this.picture(print)}
            <div class="start-copy">
              <strong>${print.title}</strong>
              <small role="status">${startStep(printer.helper?.start, this.context.format()).text}</small>
            </div>
          </div>
          ${startProgress(printer, this.context)}
        </section>
        ${this.context.feedback("start")}
        <p class="hint">You can close this and put the phone away: the start goes on in Home Assistant.</p>
      </div>`,
    };
  }

  /** A card without controls, or a printer that Bambu Control cannot start. */
  private readOnlyView(printer: PrinterEntities, print: SavedPrint): PanelView {
    const reason = showsControls(this.context.config()) && printer.helper ? helperReason(printer.helper) : null;
    return {
      title: "Saved print",
      content: html`<div class="modal-content">
        ${reason ? notice({ message: reason, tone: "warning" }) : nothing}
        ${this.summary(printer, print)} ${this.filamentList(print)}
      </div>`,
    };
  }

  private outcome(printer: PrinterEntities): TemplateResult | typeof nothing {
    const start = printer.helper?.start;
    if (!start || !this.mine(printer)) return nothing;
    if (start.state === "cancelled" && !start.message) return notice({ message: "The start was cancelled." });
    const outcome = startOutcome(start);
    return outcome ? notice(outcome) : nothing;
  }

  private picture(print: SavedPrint): TemplateResult {
    const { library } = this.context;
    return printArt(library, PRINT_ICON, (library.find(print) ?? print).picture);
  }

  private summary(printer: PrinterEntities, print: SavedPrint): TemplateResult {
    const format = this.context.format();
    const duration = print.seconds ? print.seconds * 1000 : 0;
    const ready = duration && this.plan && !this.plan.blocked.length
      ? formatReadyAt(Date.now() + duration, Date.now(), format).replace(/^R/, "r") : "";
    const about = [print.plate_type_name, neverFits(print) ? "" : this.nozzleSize(printer, print)].filter(Boolean).join(", ");
    return html`<section class="group family-surface start-summary" aria-label="Print">
      ${this.picture(print)}
      <div class="start-copy">
        <strong>${print.title}</strong>
        ${print.plate_name ? html`<small>${print.plate_name}</small>` : nothing}
        ${duration ? html`<small>${[formatDuration(duration), ready].filter(Boolean).join(", ")}</small>` : nothing}
        ${print.grams ? html`<small>${formatGrams(print.grams, format)} of filament</small>` : nothing}
        ${about ? html`<small>${about}</small>` : nothing}
      </div>
    </section>`;
  }

  /** The nozzles it prints with. A file for other nozzles is refused, so these are the file's too. */
  private nozzleSize(printer: PrinterEntities, print: SavedPrint): string {
    const nozzles = printer.helper?.nozzles ?? {};
    const sides = [...new Set(print.filaments.map(({ nozzle }) => nozzle))];
    const sizes = [...new Set(sides.map((side) => side && nozzles[side]?.diameter))];
    return sizes.length === 1 && sizes[0]
      ? `${formatNumber(sizes[0], 1, this.context.format())} mm nozzle${sides.length > 1 ? "s" : ""}` : "";
  }

  /** What it was sliced with, while nothing can be chosen. */
  private filamentList(print: SavedPrint): TemplateResult {
    return html`<section class="group family-surface filament-list" aria-label="Filaments">
      ${print.filaments.map((filament) => html`<div class="filament-line">
        <i class="color-dot" style=${swatchStyle(filament.color ? [filament.color] : [])}></i>
        <span>${this.filamentTitle(filament)}</span>
        ${filament.nozzle ? html`<small>${humanize(filament.nozzle)} nozzle</small>` : nothing}
      </div>`)}
    </section>`;
  }

  private filamentTitle(filament: PlateFilament): string {
    return [filamentName(filament), filament.grams ? formatGrams(filament.grams, this.context.format()) : ""].filter(Boolean).join(", ");
  }

  // Trays -------------------------------------------------------------------------

  private trayTiles(printer: PrinterEntities, plan: StartPlan): TemplateResult[] {
    const warnings = planWarnings(plan, this.trays).trays;
    return plan.filaments.map((filament) => {
      const heading = `filament-${filament.filament}`;
      const sources = new Map<string, PlanTray[]>();
      // An empty external spool is always there; it says something only when nothing else feeds the nozzle.
      const filled = filament.trays.filter((tray) => tray.ams !== null || tray.reason !== "empty");
      for (const tray of filled.length ? filled : filament.trays) {
        const source = this.sourceName(printer, tray);
        sources.set(source, [...(sources.get(source) ?? []), tray]);
      }
      const names = [...sources.keys()].map((source) => source === EXTERNAL ? "the external spool" : source);
      const which = filament.nozzle ? "this nozzle" : "the nozzle";
      const feeds = `${new Intl.ListFormat("en").format(names) || "nothing"} ${names.length > 1 ? "feed" : "feeds"} ${which}.`;
      return html`<section class="group family-surface start-filament" data-filament=${filament.filament} aria-labelledby=${heading}>
        <div class="start-filament-head">
          <h3 id=${heading}>${this.filamentTitle(filament)}</h3>
          ${filament.nozzle
            ? stateChip({ label: `${humanize(filament.nozzle)} nozzle`, icon: PRINT_ICON })
            : nothing}
        </div>
        <p class="control-hint">${capital(feeds)} ${filament.trays.some(({ fits }) => fits) ? "Choose a tray." : names.length ? "No tray fits." : ""}</p>
        ${[...sources].map(([source, trays]) => html`
          ${sources.size > 1 ? html`<small class="source-title">${source}</small>` : nothing}
          <div class="tray-choices" role="group" aria-label=${`Tray for the ${this.filamentTitle(filament)}, ${source}`}>
            ${trays.map((tray) => this.trayTile(tray, filament, source))}
          </div>`)}
        ${this.moved.has(filament.filament)
          ? caution(this.trays.has(filament.filament)
              ? "The chosen tray no longer fits, so another one is selected."
              : "The chosen tray no longer fits.")
          : nothing}
        ${(warnings.get(filament.filament) ?? []).map(({ message }) => caution(message))}
      </section>`;
    });
  }

  /** The AMS as the rest of the card calls it. */
  private sourceName(printer: PrinterEntities, tray: PlanTray): string {
    if (tray.ams === null) return EXTERNAL;
    return printer.ams.find(({ trays }) => trays.some(({ id }) => id === tray.entity_id))?.label ?? `AMS ${tray.ams}`;
  }

  private trayTile(tray: PlanTray, filament: PlateFilament, source: string): TemplateResult {
    const chosen = this.trays.get(filament.filament) === tray.entity_id;
    const place = tray.tray === null ? "External" : `Tray ${tray.tray}`;
    const empty = tray.reason === "empty";
    const unknown = tray.reason === "unknown_material" || (!empty && !tray.type);
    const material = empty ? "Empty" : unknown ? "Not set" : tray.type;
    const note = tray.reason === "material"
      // Soft filament, which only an external spool can feed.
      ? tray.type?.toLowerCase() === filament.type.toLowerCase() ? "Not from an AMS" : `Not ${filament.type}`
      : tray.reason === "drying" ? "Drying"
      : tray.fits && tray.remain !== null && tray.remain >= 0 ? `${formatPercent(Math.min(100, tray.remain), this.context.format())} left` : "";
    const name = [
      `${source}${tray.tray === null ? "" : `, tray ${tray.tray}`}`,
      empty || unknown ? material : [filamentName({ type: tray.type!, color: tray.color }), tray.name].filter(Boolean).join(", "),
      note,
    ].filter(Boolean).join(": ");
    return html`<button
      class="tray-choice"
      type="button"
      data-tray=${tray.entity_id}
      aria-pressed=${chosen ? "true" : "false"}
      aria-label=${name}
      title=${name}
      ?disabled=${!tray.fits}
      @click=${() => {
        this.trays = new Map(this.trays).set(filament.filament, tray.entity_id);
        this.moved.delete(filament.filament);
        this.host.requestUpdate();
      }}
    >
      <span
        class="tray-swatch ${empty ? "empty" : tray.color ? "" : "none"}"
        style=${swatchStyle(!empty && tray.color ? [tray.color] : [])}
        aria-hidden="true"
      ></span>
      ${chosen ? html`<ha-icon class="tray-check" .icon=${UI_ICONS.check} aria-hidden="true"></ha-icon>` : nothing}
      <strong>${material}</strong>
      <small>${place}</small>
      ${note ? html`<small class=${tray.fits ? "" : "why"}>${note}</small>` : nothing}
    </button>`;
  }

  // Options and the last look --------------------------------------------------------

  private options(): TemplateResult {
    const choice = (label: string, value: Switch, onChange: (value: Switch) => void) => controlRow({
      label,
      control: segmentedControl({
        label, options: SWITCHES, value, className: "pill-choice start-switch",
        onChange: (next) => {
          onChange(next);
          this.host.requestUpdate();
        },
      }),
    });
    return html`<section class="group family-surface start-options" aria-label="Options">
      ${choice("Level the bed", this.bedLeveling, (value) => { this.bedLeveling = value; })}
      ${choice("Calibrate flow", this.flowCalibration, (value) => { this.flowCalibration = value; })}
      ${switchRow({
        label: "Record a timelapse", checked: this.timelapse, surface: false,
        onChange: (checked) => {
          this.timelapse = checked;
          this.host.requestUpdate();
        },
      })}
    </section>`;
  }

  private readyTile(printer: PrinterEntities, plan: StartPlan): TemplateResult {
    const sensors = [["door", printer.door], ["lid", printer.topCover]] as const;
    const shut = sensors.filter(([, sensor]) => sensor?.state === "off").map(([name]) => name);
    const closed = shut.length && !sensors.some(([, sensor]) => sensor?.state === "on") ? `, ${shut.join(" and ")} closed` : "";
    return html`<section class="group family-surface start-ready" aria-label="Before the start">
      <p class="start-line success">
        <ha-icon icon="mdi:check-circle-outline" aria-hidden="true"></ha-icon><span>Printer is ready${closed}</span>
      </p>
      ${planWarnings(plan, this.trays).other.map(({ message }) => caution(message))}
      <label class="family-check">
        <input
          type="checkbox"
          .checked=${live(this.plateIsEmpty)}
          ?disabled=${!this.isCurrent(printer)}
          @change=${(event: Event) => {
            this.plateIsEmpty = (event.target as HTMLInputElement).checked;
            this.confirmAgain = false;
            this.host.requestUpdate();
          }}
        />
        <span>I checked that the plate is empty${this.confirmAgain
          ? html`<small role="status">Something on the printer has changed. Look through this page and confirm again.</small>`
          : nothing}</span>
      </label>
    </section>`;
  }
}
