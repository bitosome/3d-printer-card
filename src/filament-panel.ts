import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import {
  UI_ICONS,
  actionPill,
  asyncState,
  controlRow,
  levelMeter,
  metricTile,
  notice,
  rowDisc,
  stateChip,
  switchRow,
  valueStepper,
} from "@bitosome/ha-card-ui";
import {
  MAX_DRY_HOURS,
  MIN_DRY_TEMPERATURE,
  canEditFilament,
  canLoad,
  canMove,
  canStartDrying,
  canUnload,
  changesFilament,
  controlState,
  dryingBlockedReasons,
  dryingDefaults,
  loadCommand,
  loadProblem,
  maxDryTemperature,
  nozzleFedBy,
  nozzleHolding,
  parseFilaments,
  readTagCommand,
  setFilamentCommand,
  spools,
  startDryingCommand,
  stopDryingCommand,
  unloadCommand,
  unloadProblem,
  type DryingPlan,
  type FilamentChoice,
  type PrinterCommand,
  type Spool,
} from "./commands";
import { errorText } from "./error-text";
import { ICONS } from "./icons";
import {
  available,
  colorName,
  entityNumber,
  formatDuration,
  formatNumber,
  formatPercent,
  humanize,
  isPrintingStatus,
  printerStatus,
  unitOf,
} from "./model";
import { nozzleLayout, onTrackSwitch, type Nozzle } from "./nozzles";
import {
  fireReason,
  idleReason,
  noPrinter,
  offNotice,
  offReason,
  showsControls,
  type FilamentContext,
  type FilamentPage,
  type PanelView,
} from "./panels";
import { isCalibrating } from "./prints";
import { swatch } from "./tiles";
import type { AmsUnit, ExternalSpool, PrinterEntities } from "./types";

const DRYING_REASONS: Record<string, string> = {
  task_occupied: "a print or another task is running",
  insufficient_power: "there is not enough power",
  insufficient_power_need_plugin_power: "the AMS needs its own power adapter",
  ams_busy: "the AMS is busy",
  filament_at_ams_outlet: "filament is in the AMS outlet; unload it first",
  filament_at_ams_outlet_manual_unload: "filament is in the AMS outlet; pull it out by hand",
  initiating_drying: "drying is already starting",
  drying_in_progress: "it is already drying",
  closing_drying: "drying is still stopping",
  not_supported_in_2d_mode: "drying is not available in 2D mode",
  upgrading: "a firmware update is running",
};

const dryingText = (reasons: string[]) => reasons.map((reason) => DRYING_REASONS[reason] ?? "unknown reason").join("; ");

/** Percent left, or null when the printer does not know. */
const remaining = ({ remain, remainEnabled }: Spool) =>
  remainEnabled && remain !== null && remain >= 0 ? Math.min(100, remain) : null;

/** There is a spool, but the printer does not know at what temperature it melts. */
const needsFilament = (spool: Spool) => spool.nozzleMin === null || spool.nozzleMax === null;

/** "Gray PLA": what someone looking at the spool would call it. */
const spoolName = (spool: Spool) => spool.unknown || !spool.type ? spool.name
  : `${colorName(spool.color)} ${spool.type}`.trim().replace(/^./, (first) => first.toUpperCase());

/** The filament page and the pages it opens: one spool, its filament settings, and drying. */
export class FilamentPanel {
  private spoolId = "";
  /** The spool the current filament command is for; its other pages stay quiet. */
  private filamentTarget = "";
  private dryingUnit?: { index: number; deviceId: string | null };
  private dryingPlan?: DryingPlan;
  private filaments?: FilamentChoice[];
  private filamentsLoading = false;
  private filamentsError = "";
  private filamentDraft?: { id: string; color: string; dirty: boolean };

  constructor(
    private host: Pick<ReactiveControllerHost, "requestUpdate">,
    private context: FilamentContext,
  ) {}

  /** The printer or its configuration changed: forget everything that belonged to the old one. */
  reset(): void {
    this.closed();
    this.filaments = undefined;
    this.filamentsError = "";
    this.filamentsLoading = false;
  }

  closed(): void {
    this.dryingPlan = undefined;
    this.filamentDraft = undefined;
  }

  /** Asked before the dialog leaves the filament page. */
  guard() {
    return this.filamentDraft?.dirty
      ? {
          dirty: true,
          message: "Discard the filament changes?",
          discard: () => { this.filamentDraft = undefined; },
        }
      : undefined;
  }

  view(page: FilamentPage): PanelView {
    const printer = this.context.printer();
    if (page === "ams") return { title: "Filament", content: printer ? this.filamentPage(printer) : noPrinter(), wide: true };
    if (!printer) return { title: "Printer", content: noPrinter() };
    switch (page) {
      case "tray":
        return this.spoolView(printer);
      case "drying":
        return this.dryingView(printer);
      default:
        return this.filamentView(printer);
    }
  }

  // Filament page -------------------------------------------------------------

  private filamentPage(printer: PrinterEntities): TemplateResult {
    if (this.context.config()?.show_ams === false) {
      return html`<div class="empty-state">
        <strong>AMS is hidden</strong>
        <span>Set <code>show_ams: true</code> in the card editor to show AMS units.</span>
      </div>`;
    }
    const { nozzles, units, spools: external } = nozzleLayout(printer);
    const controls = showsControls(this.context.config());
    const ready = controlState(printer) === "ready";
    // An empty external spool is where its filament gets set, so it shows once that is possible.
    const visible = (list: ExternalSpool[]) => list.filter((spool) => !spool.empty || spool.active || (controls && ready && !!spool.deviceId));
    const others = visible(external);
    const reason = controls && ready ? this.changeReason(printer) : null;
    const tiles = [
      ...nozzles.map((nozzle) => {
        const list = visible(nozzle.spools);
        return this.tile(printer, {
          key: nozzle.side ?? "single", title: nozzle.label, icon: ICONS.nozzle, units: nozzle.units, spools: list,
          note: this.nozzleNote(nozzle, units.length + others.length > 0),
          chip: nozzle.loaded === null ? stateChip({ label: "Nothing loaded" }) : nothing,
        });
      }),
      ...units.map((unit) => this.tile(printer, {
        key: `ams-${unit.index}`, title: onTrackSwitch(unit) ? `${unit.label} · Track switch` : unit.label, icon: ICONS.filament,
        units: [unit], spools: [], note: onTrackSwitch(unit) ? "Feeds both nozzles" : "Nozzle unknown",
      })),
      ...(others.length ? [this.tile(printer, { key: "external", title: "External spools", icon: ICONS.filament, units: [], spools: others, note: "Nozzle unknown" })] : []),
    ];
    return html`<div class="modal-content family-tile-group">
      ${controls ? offNotice(printer) : nothing} ${controls ? this.context.question() : nothing}
      ${reason ? html`<p class="family-hint">${reason}</p>` : nothing}
      ${tiles.length ? html`<div class="feeds">${tiles}</div>` : html`<div class="empty-state">
        <strong>No AMS detected</strong>
        <span>This printer has not reported an AMS unit or an external spool.</span>
      </div>`}
      ${printer.ams.some(({ trays }) => trays.some((tray) => !tray.empty && remaining(tray) === 0))
        ? html`<p class="family-hint">The AMS estimates how much is left. 0% does not mean that the tray is empty.</p>` : nothing}
    </div>`;
  }

  /** Why no spool at all can be loaded or unloaded now. */
  private changeReason(printer: PrinterEntities): string | null {
    if (!changesFilament(printer)) {
      return "Home Assistant cannot load or unload filament on this printer model. Use the printer's screen.";
    }
    const reason = idleReason(printer);
    return reason && `Load and unload: ${reason.charAt(0).toLowerCase()}${reason.slice(1)}`;
  }

  /** What a nozzle without an AMS or spool of its own works with. */
  private nozzleNote({ units, spools: external, loaded }: Nozzle, elsewhere: boolean): string {
    if (loaded && "unit" in loaded && !units.includes(loaded.unit)) return `Loaded from ${loaded.unit.label}, tray ${loaded.tray.slot}`;
    return units.length || external.length || elsewhere ? "" : "No AMS connected";
  }

  /** What feeds one nozzle, or an AMS or spools without a nozzle of their own. */
  private tile(printer: PrinterEntities, options: {
    key: string;
    title: string;
    icon: string;
    units: AmsUnit[];
    spools: ExternalSpool[];
    note: string;
    chip?: TemplateResult | typeof nothing;
  }): TemplateResult {
    const { units, spools: external } = options;
    const [only, ...others] = units;
    // The only AMS is named under the nozzle; several have a heading each.
    const single = only && !others.length ? only : null;
    const from = single && !options.title.startsWith(single.label) ? `From ${single.label}` : "";
    const about = [options.note, from, ...(single ? this.climate(single) : [])].filter(Boolean).join(" · ");
    const mine = (id: string) => [...external, ...units.flatMap(({ trays }) => trays)].some((spool) => spool.id === id);
    const problems = this.problems(printer, [...units.flatMap(({ trays }) => trays), ...external]);
    return html`<section class="feed family-surface family-group" data-feed=${options.key} aria-label=${options.title}>
      <div class="feed-head">
        ${rowDisc({ icon: options.icon })}
        <div class="feed-title"><h3>${options.title}</h3>${about ? html`<small>${about}</small>` : nothing}</div>
        ${options.chip ?? nothing}
      </div>
      ${problems.map((problem) => html`<p class="family-hint">${problem}</p>`)}
      ${units.map((unit) => html`
        ${single ? nothing : html`<small class="feed-unit">${[unit.label, ...this.climate(unit)].join(" · ")}</small>`}
        <div class="spool-list">${unit.trays.map((tray) => this.spoolRow(printer, tray, `${unit.label} tray ${tray.slot}`))}</div>
        ${this.dryingRow(printer, unit)}`)}
      ${external.length
        ? html`<div class="spool-list ${units.length ? "more" : ""}">${external.map((spool) => this.spoolRow(printer, spool, spool.label))}</div>`
        : nothing}
      ${mine(this.filamentTarget) ? this.context.feedback("filament") : nothing}
      ${units.some((unit) => this.isDryingUnit(unit)) ? this.context.feedback("drying") : nothing}
    </section>`;
  }

  private climate(unit: AmsUnit): string[] {
    const format = this.context.format();
    const temperature = entityNumber(unit.temperature);
    const humidity = entityNumber(unit.humidity);
    const status = available(unit.status) && unit.status?.state !== "idle" ? humanize(unit.status?.state) : "";
    return [
      temperature === null ? "" : `${formatNumber(temperature, 0, format)} ${unitOf(unit.temperature) || "°C"}`,
      humidity === null ? "" : `${formatPercent(humidity, format)} humidity`,
      status,
    ].filter(Boolean);
  }

  /** What keeps these spools from being loaded or unloaded, beyond what the printer is doing. */
  private problems(printer: PrinterEntities, list: Spool[]): string[] {
    if (!showsControls(this.context.config()) || !canMove(printer) || !changesFilament(printer)) return [];
    return [...new Set(list.filter((spool) => !needsFilament(spool))
      .map((spool) => spool.loaded ? unloadProblem(printer, spool) : loadProblem(printer, spool))
      .filter((problem): problem is string => !!problem))];
  }

  /** Two buttons side by side: the spool with all its settings, and the one action most used. */
  private spoolRow(printer: PrinterEntities, spool: Spool, label: string): TemplateResult {
    const controls = showsControls(this.context.config());
    const commands = controls && controlState(printer) === "ready";
    const format = this.context.format();
    const remain = spool.empty ? null : remaining(spool);
    const printing = spool.active && isPrintingStatus(printerStatus(printer)) && !isCalibrating(printer);
    // Under a nozzle's own heading the side goes without saying.
    const place = "slot" in spool ? `Tray ${spool.slot}` : spool.nozzle ? "External spool" : spool.label;
    const name = spool.empty ? place : spoolName(spool);
    const amount = remain === null ? "Amount unknown" : `${formatPercent(remain, format)} left`;
    const note = spool.empty
      ? "slot" in spool || !commands ? "Empty" : "Set its filament before you load it"
      : [
          printing ? "Printing" : spool.loaded ? "In the nozzle" : "",
          "slot" in spool ? "" : place,
          commands && needsFilament(spool) ? "Set its filament first" : amount,
        ].filter(Boolean).join(" · ");
    const busy = this.context.commands.pending("filament");
    const pending = this.filamentTarget === spool.id &&
      (this.context.commands.pending("filament.load") || this.context.commands.pending("filament.unload"));
    return html`<div class="spool-row ${spool.loaded ? "loaded" : ""}">
      <button
        class="spool-open"
        type="button"
        title=${spool.empty ? label : `${label}: ${spool.name}`}
        aria-label=${`${label}: ${spool.empty ? "empty" : `${name}, ${spool.name}`}. ${note}. Open filament details`}
        aria-haspopup="dialog"
        @click=${() => controls ? this.openSpool(spool.id) : this.context.moreInfo(spool.id)}
      >
        ${swatch(spool)}
        <span class="tray-copy"><strong>${name}</strong><small>${note}</small></span>
      </button>
      ${!commands || !changesFilament(printer) || (spool.empty && !spool.loaded) ? nothing : spool.loaded
        ? actionPill({
            label: "Unload", ariaLabel: `Unload ${label}`, hasPopup: "dialog",
            pending, pendingLabel: "Unloading…", disabled: busy || !canUnload(printer, spool),
            onClick: () => this.askUnload(spool, label),
          })
        : actionPill({
            label: "Load", ariaLabel: `Load ${label}`, hasPopup: "dialog",
            pending, pendingLabel: "Loading…", disabled: busy || !canLoad(printer, spool),
            onClick: () => this.askLoad(spool, label),
          })}
    </div>`;
  }

  private isDryingUnit(unit: AmsUnit): boolean {
    return this.dryingUnit?.index === unit.index && this.dryingUnit.deviceId === unit.deviceId;
  }

  private dryingRow(printer: PrinterEntities, unit: AmsUnit): TemplateResult | typeof nothing {
    const dries = showsControls(this.context.config()) && !!unit.deviceId && maxDryTemperature(unit) !== null &&
      controlState(printer) === "ready";
    if (!dries && !unit.drying) return nothing;
    const { commands } = this.context;
    const heat = entityNumber(unit.dryingTemperature) ?? entityNumber(unit.temperature);
    const left = unit.dryingRemaining && unit.dryingRemaining > 0 ? `${formatDuration(unit.dryingRemaining * 60_000)} left` : "";
    const reasons = dryingBlockedReasons(unit);
    const note = unit.drying
      ? [heat === null ? "" : `${formatNumber(heat, 0, this.context.format())} ${unitOf(unit.dryingTemperature ?? unit.temperature) || "°C"}`, left]
          .filter(Boolean).join(", ")
      : reasons.length ? `Cannot dry: ${dryingText(reasons)}` : "";
    const mine = this.isDryingUnit(unit);
    return controlRow({
      label: unit.drying ? "Drying" : "Not drying",
      icon: ICONS.drying,
      on: unit.drying,
      activeTone: "heat",
      secondary: note,
      className: "drying-row",
      control: !dries ? nothing : unit.drying
        ? actionPill({
            label: "Stop drying", ariaLabel: `Stop drying ${unit.label}`,
            pending: mine && commands.pending("drying.stop"), pendingLabel: "Stopping…", disabled: commands.pending("drying"),
            onClick: () => {
              this.dryingUnit = { index: unit.index, deviceId: unit.deviceId };
              void commands.send(stopDryingCommand(unit));
            },
          })
        : actionPill({
            label: "Dry", ariaLabel: `Dry filament in ${unit.label}`, hasPopup: "dialog",
            pending: mine && commands.pending("drying.start"), pendingLabel: "Starting…",
            disabled: commands.pending("drying") || !canStartDrying(printer, unit),
            onClick: () => this.openDrying(unit),
          }),
    });
  }

  // Load and unload -----------------------------------------------------------

  private send(spool: Spool, command: PrinterCommand | null): void {
    this.filamentTarget = spool.id;
    void this.context.commands.send(command);
  }

  private askLoad(spool: Spool, label: string): void {
    const printer = this.context.printer();
    const command = printer && loadCommand(printer, spool, label);
    if (!printer || !command) return;
    const nozzle = nozzleFedBy(printer, spool);
    const now = nozzle?.loaded;
    this.context.confirm({
      title: `Load ${spoolName(spool)}?`,
      body: [
        `The ${(nozzle?.label ?? "Nozzle").toLowerCase()} heats up, and the filament from ${"slot" in spool ? label : `the ${label.toLowerCase()}`} goes in. It takes a few minutes.`,
        !now ? "" : "unit" in now
          ? `${spoolName(now.tray)} from ${now.unit.label} tray ${now.tray.slot} comes out first.`
          : `${spoolName(now.spool)} comes out first. Someone has to pull it out at the printer.`,
        "slot" in spool ? "" : "Someone has to be at the printer and feed it in.",
      ].filter(Boolean).join(" "),
      action: "Load", icon: ICONS.load, command,
      onSend: () => { this.filamentTarget = spool.id; },
    });
  }

  private askUnload(spool: Spool, label: string): void {
    const printer = this.context.printer();
    const command = printer && unloadCommand(printer, spool, label);
    if (!printer || !command) return;
    const nozzle = nozzleHolding(printer, spool) ?? nozzleFedBy(printer, spool);
    this.context.confirm({
      title: `Unload the ${(nozzle?.label ?? "Nozzle").toLowerCase()}?`,
      body: `The nozzle heats up, and ${spoolName(spool)} ${"slot" in spool
        ? `goes back to ${label}. It takes a few minutes.`
        : "comes loose. Someone has to be at the printer and pull it out."}`,
      action: "Unload", icon: ICONS.unload, command,
      onSend: () => { this.filamentTarget = spool.id; },
    });
  }

  // Spool ---------------------------------------------------------------------

  private openSpool(id: string): void {
    this.spoolId = id;
    this.context.open("tray");
  }

  private spool(): { spool: Spool; label: string } | null {
    const printer = this.context.printer();
    const spool = printer && spools(printer).find((item) => item.id === this.spoolId);
    if (!printer || !spool) return null;
    const unit = printer.ams.find((item) => item.trays.some((tray) => tray.id === spool.id));
    return {
      spool,
      label: "slot" in spool ? `${unit?.label ?? "AMS"} tray ${spool.slot}` : spool.label,
    };
  }

  private spoolView(printer: PrinterEntities): PanelView {
    const found = this.spool();
    if (!found) {
      return { title: "Filament", content: notice({ message: "This spool is no longer reported by the printer.", tone: "warning" }) };
    }
    const { spool, label } = found;
    const format = this.context.format();
    const remain = remaining(spool);
    const ready = controlState(printer) === "ready";
    const reason = idleReason(printer);
    const range = spool.nozzleMin === null || spool.nozzleMax === null ? null
      : [spool.nozzleMin, spool.nozzleMax].map((value) => formatNumber(value, 0, format));
    const dry = "dryTemperature" in spool ? spool.dryTemperature : null;
    const facts = spool.empty ? [] : [
      metricTile({ label: "Type", icon: ICONS.filament, value: spool.type || "Not set" }),
      ...(range === null ? [] : [metricTile({
        label: "Nozzle temperature", shortLabel: "Nozzle", icon: ICONS.nozzle, value: range[0], unit: "°C", note: `to ${range[1]} °C`,
      })]),
      ...(dry === null ? [] : [metricTile({
        label: "Drying advice", icon: ICONS.drying, value: formatNumber(dry, 0, format), unit: "°C",
        note: "dryHours" in spool && spool.dryHours ? `for ${spool.dryHours} h` : undefined,
      })]),
      metricTile({ label: "Bambu tag", icon: "mdi:nfc-variant", value: spool.tagged ? "Yes" : "No" }),
    ];
    const hint = !ready
      ? controlState(printer) === "offline" ? "The printer is offline. Commands return when it reconnects." : offReason(printer)
      : reason ?? (!changesFilament(printer)
        ? "Home Assistant cannot load or unload filament on this printer model. Use the printer's screen."
        : spool.loaded ? unloadProblem(printer, spool) : loadProblem(printer, spool));
    return {
      title: label,
      content: html`<div class="modal-content family-tile-group">
        <section class="spool-hero family-surface" aria-label=${label}>
          <div class="spool-head">
            ${swatch({ colors: spool.colors, empty: spool.empty, className: "family-device-disc large" })}
            <span class="tray-copy"><strong>${spool.empty ? "No filament" : spool.name}</strong>
              ${remain !== null ? html`<small>${formatNumber(remain, 0, format)}% left</small>` : nothing}</span>
            ${spool.active ? stateChip({ label: "Active", tone: "accent" }) : spool.loaded ? stateChip({ label: "In nozzle", tone: "neutral" }) : nothing}
            <button
              class="family-icon-button" type="button" title="Entity details" aria-label="Entity details"
              @click=${() => this.context.moreInfo(spool.id)}
            ><ha-icon .icon=${UI_ICONS.details} aria-hidden="true"></ha-icon></button>
          </div>
          ${remain !== null ? levelMeter({ value: remain, label: "Filament left", valueText: `${remain}%` }) : nothing}
          ${ready ? html`<div class="spool-actions">${this.spoolActions(printer, spool, label)}</div>` : nothing}
        </section>
        ${facts.length ? html`<div class="family-tile-grid">${facts}</div>` : nothing}
        ${hint ? html`<p class="family-hint">${hint}</p>` : nothing}
        ${ready && !spool.empty && !spool.loaded && !hint
          ? html`<p class="family-hint">Loading heats the nozzle${nozzleFedBy(printer, spool)?.loaded ? " and swaps out the filament that is in it now" : ""}. It takes a few minutes.</p>` : nothing}
        ${this.context.feedback("filament")}
      </div>`,
    };
  }

  private spoolActions(printer: PrinterEntities, spool: Spool, label: string): unknown[] {
    const busy = this.context.commands.pending("filament");
    const mine = (id: string) => this.filamentTarget === spool.id && this.context.commands.pending(id);
    return [
      spool.loaded
        ? actionPill({
            label: "Unload", icon: ICONS.unload, hasPopup: "dialog", pending: mine("filament.unload"),
            pendingLabel: "Unloading…", disabled: busy || !canUnload(printer, spool),
            onClick: () => this.askUnload(spool, label),
          })
        : actionPill({
            label: "Load", icon: ICONS.load, emphasis: "primary", hasPopup: "dialog", pending: mine("filament.load"),
            pendingLabel: "Loading…", disabled: busy || !canLoad(printer, spool),
            onClick: () => this.askLoad(spool, label),
          }),
      "slot" in spool && !spool.empty
        ? actionPill({
            label: "Read tag", icon: "mdi:nfc-variant", pending: mine("filament.tag"), pendingLabel: "Sending…",
            disabled: busy || !canMove(printer) || spool.loaded,
            onClick: () => this.send(spool, readTagCommand(spool, label)),
          })
        : nothing,
      !spool.tagged && printer.deviceId && !("slot" in spool && spool.empty)
        ? actionPill({
            label: "Set filament", icon: UI_ICONS.edit, hasPopup: "dialog",
            pending: mine("filament.set"), pendingLabel: "Saving…",
            disabled: busy || !canEditFilament(printer, spool),
            onClick: () => this.openFilament(spool),
          })
        : nothing,
    ];
  }

  private openFilament(spool: Spool): void {
    this.filamentDraft = { id: spool.filamentId, color: spool.color || "#ffffff", dirty: false };
    this.context.open("filament");
    void this.loadFilaments();
  }

  private async loadFilaments(): Promise<void> {
    const hass = this.context.hass();
    const deviceId = this.context.printer()?.deviceId;
    if (!hass || !deviceId || this.filaments || this.filamentsLoading) return;
    this.filamentsLoading = true;
    this.filamentsError = "";
    this.host.requestUpdate();
    try {
      const result = await hass.callService("bambu_lab", "get_filament_data", { device_id: deviceId }, undefined, false, true);
      if (this.context.printer()?.deviceId !== deviceId) return;
      const list = parseFilaments((result as { response?: unknown } | undefined)?.response);
      if (list.length) this.filaments = list;
      else this.filamentsError = "The Bambu Lab integration returned no filaments.";
    } catch (error) {
      this.filamentsError = errorText(error);
    } finally {
      this.filamentsLoading = false;
      this.host.requestUpdate();
    }
  }

  private filamentView(printer: PrinterEntities): PanelView {
    const found = this.spool();
    const draft = this.filamentDraft;
    if (!found || !draft) return { title: "Set filament", content: notice({ message: "This spool is no longer reported by the printer.", tone: "warning" }) };
    const { spool, label } = found;
    const choice = this.filaments?.find((item) => item.id === draft.id);
    const types = [...new Set((this.filaments ?? []).map((item) => item.type))];
    const allowed = canEditFilament(printer, spool);
    const change = (patch: Partial<{ id: string; color: string }>) => {
      this.filamentDraft = { ...draft, ...patch, dirty: true };
      this.host.requestUpdate();
    };
    return {
      title: `Set filament · ${label}`,
      equalFooter: true,
      content: html`<div class="modal-content family-tile-group">
        ${allowed ? nothing : notice({ message: "Filament can be set when no print or filament change is running.", tone: "warning" })}
        ${this.filamentsError
          ? asyncState({ state: "error", message: this.filamentsError, onRetry: () => void this.loadFilaments() })
          : !this.filaments
            ? asyncState({ state: "loading", message: "Loading filaments…" })
            : html`<section class="family-surface family-group" aria-label="Filament in the tray">
                <label class="family-field">Filament
                  <select id="filament-choice" class="family-input"
                    @change=${(event: Event) => change({ id: (event.target as HTMLSelectElement).value })}>
                    ${choice ? nothing : html`<option value="" selected disabled>Choose a filament</option>`}
                    ${types.map((type) => html`<optgroup label=${type}>
                      ${this.filaments!.filter((item) => item.type === type).map((item) =>
                        html`<option value=${item.id} ?selected=${item.id === draft.id}>${item.name}</option>`)}
                    </optgroup>`)}
                  </select>
                </label>
                <label class="family-field">Colour
                  <input id="filament-color" class="family-input" type="color" .value=${draft.color}
                    @input=${(event: Event) => change({ color: (event.target as HTMLInputElement).value })} />
                </label>
              </section>
              ${choice ? html`<p class="family-hint">${choice.type} · nozzle ${choice.min}–${choice.max} °C</p>` : nothing}`}
      </div>`,
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.context.leave() })}
        ${actionPill({
          label: "Save", icon: UI_ICONS.check, emphasis: "primary",
          disabled: !choice || !allowed || !(draft.dirty || !spool.filamentId),
          onClick: () => {
            const command = choice && setFilamentCommand(spool, choice, draft.color, label);
            if (!command) return;
            this.filamentDraft = { ...draft, dirty: false };
            this.context.leave();
            this.send(spool, command);
          },
        })}`,
    };
  }

  // Drying --------------------------------------------------------------------

  private openDrying(unit: AmsUnit): void {
    this.dryingUnit = { index: unit.index, deviceId: unit.deviceId };
    const { temperature, hours, rotate } = dryingDefaults(unit);
    this.dryingPlan = { temperature, hours, rotate };
    this.context.open("drying");
  }

  private dryingView(printer: PrinterEntities): PanelView {
    const wanted = this.dryingUnit;
    const unit = printer.ams.find((item) => item.index === wanted?.index && item.deviceId === wanted?.deviceId);
    const plan = this.dryingPlan;
    const max = unit ? maxDryTemperature(unit) : null;
    if (!unit || !plan || max === null) {
      return { title: "Dry filament", content: notice({ message: "This AMS is no longer reported by the printer.", tone: "warning" }) };
    }
    const reasons = dryingBlockedReasons(unit);
    const fire = fireReason(printer);
    const { limit, unadvised } = dryingDefaults(unit);
    const tooHot = limit?.dryTemperature != null && plan.temperature > limit.dryTemperature;
    const update = (patch: Partial<DryingPlan>) => {
      this.dryingPlan = { ...plan, ...patch };
      this.host.requestUpdate();
    };
    const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, Math.round(value)));
    return {
      title: `Dry filament · ${unit.label}`,
      equalFooter: true,
      content: html`<div class="modal-content family-tile-group">
        ${fire ? notice({ message: fire, tone: "warning" }) : unit.drying
          ? notice({ message: `${unit.label} is already drying.`, tone: "neutral", icon: ICONS.drying })
          : reasons.length
            ? notice({
                title: "Drying cannot start",
                message: `Reported by the AMS: ${dryingText(reasons)}.`,
                tone: "warning",
              })
            : nothing}
        <section class="family-surface family-group" aria-label="Drying">
          ${controlRow({
            label: "Temperature", icon: "mdi:thermometer", secondary: `${MIN_DRY_TEMPERATURE}–${max} °C for this unit`,
            control: valueStepper({
              label: "Drying temperature", value: String(plan.temperature), unit: "°C",
              canDecrease: plan.temperature > MIN_DRY_TEMPERATURE, canIncrease: plan.temperature < max,
              onStep: (direction) => update({ temperature: clamp(plan.temperature + direction * 5, MIN_DRY_TEMPERATURE, max) }),
              field: { value: plan.temperature, min: MIN_DRY_TEMPERATURE, max, step: 1,
                onChange: (value) => update({ temperature: clamp(value, MIN_DRY_TEMPERATURE, max) }) },
            }),
          })}
          ${controlRow({
            label: "Time", icon: "mdi:timer-outline", secondary: `Up to ${MAX_DRY_HOURS} hours`,
            control: valueStepper({
              label: "Drying time", value: String(plan.hours), unit: "h",
              canDecrease: plan.hours > 1, canIncrease: plan.hours < MAX_DRY_HOURS,
              onStep: (direction) => update({ hours: clamp(plan.hours + direction, 1, MAX_DRY_HOURS) }),
            }),
          })}
          ${switchRow({
            label: "Turn spools while drying", icon: "mdi:rotate-right", secondary: "Dries more evenly. Spools must be free to turn.",
            checked: plan.rotate, surface: false, onChange: (rotate) => update({ rotate }),
          })}
        </section>
        ${tooHot
          ? notice({
              title: "Hotter than advised",
              message: `${limit!.name} in tray ${limit!.slot} should be dried at ${limit!.dryTemperature} °C or less. It can soften and stick.`,
              tone: "warning",
            })
          : nothing}
        ${unadvised.length
          ? html`<p class="family-hint">No drying advice for ${unadvised.map((tray) => `${tray.name} in tray ${tray.slot}`).join(", ")}, so this starts at the lowest temperature. Check the spool label before raising it.</p>`
          : limit && !tooHot
            ? html`<p class="family-hint">Starts from the loaded spools: ${limit.name} in tray ${limit.slot} sets the ${limit.dryTemperature} °C limit.</p>`
            : nothing}
      </div>`,
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.context.leave() })}
        ${actionPill({
          label: "Start drying", icon: ICONS.drying, emphasis: "primary",
          disabled: !canStartDrying(printer, unit) || this.context.commands.pending("drying"),
          onClick: () => {
            const command = startDryingCommand(unit, plan);
            if (!command) return;
            this.context.leave();
            void this.context.commands.send(command);
          },
        })}`,
    };
  }
}
