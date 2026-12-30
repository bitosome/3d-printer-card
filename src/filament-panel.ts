import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import {
  UI_ICONS,
  actionPill,
  asyncState,
  controlRow,
  levelMeter,
  notice,
  stateChip,
  togglePill,
  valueStepper,
} from "@bitosome/ha-card-ui";
import { errorText } from "./command-controller";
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
  maxDryTemperature,
  parseFilaments,
  readTagCommand,
  setFilamentCommand,
  spools,
  startDryingCommand,
  stopDryingCommand,
  unloadCommand,
  unloadReachesSpool,
  type DryingPlan,
  type FilamentChoice,
  type PrinterCommand,
  type Spool,
} from "./commands";
import {
  available,
  entityNumber,
  formatDuration,
  formatNumber,
  formatPercent,
  formatTemperature,
  humanize,
  swatchStyle,
} from "./model";
import {
  idleReason,
  noPrinter,
  offReason,
  showsControls,
  type CommandContext,
  type FilamentPage,
  type PanelView,
} from "./panels";
import type { AmsTray, AmsUnit, ExternalSpool, PrinterEntities } from "./types";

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

/** The AMS page and the pages it opens: one spool, its filament settings, and drying. */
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
    private context: CommandContext,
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
    if (page === "ams") return { title: "AMS", content: printer ? this.amsPage() : noPrinter(), wide: true };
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

  // AMS page ------------------------------------------------------------------

  private amsPage(): TemplateResult {
    if (this.context.config()?.show_ams === false) {
      return html`<div class="empty-state">
        <strong>AMS is hidden</strong>
        <span>Set <code>show_ams: true</code> in the card editor to show AMS units.</span>
      </div>`;
    }
    const controls = showsControls(this.context.config());
    const ams = this.ams();
    return html`<div class="ams-page">
      ${ams === nothing
        ? html`<div class="empty-state">
            <strong>No AMS detected</strong>
            <span
              >This printer has not reported an AMS unit. Loaded external spools
              would appear here.</span
            >
          </div>`
        : ams}
      ${controls ? this.context.feedback("drying", "filament") : nothing}
      <p class="hint">
        ${controls
          ? this.trayHint()
          : "Tap a tray for its Home Assistant entity details."}
        Remaining filament is reported by the AMS; a 0% estimate is not the same as an empty tray.
      </p>
    </div>`;
  }

  /** What tapping a tray offers right now. */
  private trayHint(): string {
    const printer = this.context.printer();
    return printer && controlState(printer) === "ready"
      ? "Tap a tray to load, unload or set its filament."
      : "Tap a tray for its details.";
  }

  private ams(): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!this.context.config()?.show_ams || !printer) return nothing;
    const format = this.context.format();
    const controls = showsControls(this.context.config());
    const units = printer.ams;
    // An empty external spool is where its filament gets set, so it shows once that is possible.
    const editable = controls && controlState(printer) === "ready";
    const visibleExternal = printer.external.filter(
      (spool) => !spool.empty || spool.active || (editable && !!spool.deviceId),
    );
    if (!units.length && !visibleExternal.length) return nothing;
    const slots = units.reduce((total, unit) => total + unit.trays.length, 0);
    const summary =
      units.length > 0
        ? `${units.length} unit${units.length > 1 ? "s" : ""} · ${slots} slot${slots === 1 ? "" : "s"}`
        : "External filament";
    return html`<section class="ams-section">
      <div class="section-title">
        <h2>AMS</h2>
        ${stateChip({ label: summary, className: "section-chip" })}
      </div>
      <div class="ams-grid">
        ${units.map((unit) => {
          const temperature = formatTemperature(
            entityNumber(unit.temperature), format,
          );
          const humidity = formatPercent(entityNumber(unit.humidity), format);
          const environment = [
            unit.temperature ? temperature : null,
            unit.humidity ? humidity : null,
          ]
            .filter((value): value is string => !!value)
            .join(" · ");
          return html`<section
            class="ams-card family-surface"
            aria-label=${unit.label}
          >
            <div class="ams-head">
              <span class="ams-name">${unit.label}</span>
              ${unit.active
                ? stateChip({ label: "Active", tone: "accent", className: "ams-state" })
                : nothing}
              ${environment
                ? html`<span class="ams-env">${environment}</span>`
                : nothing}
            </div>
            ${unit.drying
              ? stateChip({
                  label: `Drying${unit.dryingRemaining && unit.dryingRemaining > 0
                    ? ` · ${formatDuration(unit.dryingRemaining * 60_000)}`
                    : ""}`,
                  icon: "mdi:hair-dryer-outline",
                  tone: "warning",
                  className: "ams-drying",
                })
              : nothing}
            ${this.unitDetails(unit, controls)}
            <div class="trays">
              ${unit.trays.map((tray) => this.trayButton(tray, unit.label))}
            </div>
          </section>`;
        })}
        ${visibleExternal.length
          ? html`<section
              class="ams-card family-surface external-card"
              aria-label="External filament"
            >
              <div class="ams-head">
                <span class="ams-name"
                  >${visibleExternal.length > 1
                    ? "External spools"
                    : "External spool"}</span
                >
                <span class="ams-env"
                  >${visibleExternal.filter((spool) => spool.active).length
                    ? "Active"
                    : visibleExternal.some((spool) => !spool.empty) ? "Loaded" : "Empty"}</span
                >
              </div>
              <div class="external-grid">
                ${visibleExternal.map((spool) => this.externalButton(spool))}
              </div>
            </section>`
          : nothing}
      </div>
    </section>`;
  }

  /** Status, nozzle and drying of one unit, below its header. */
  private unitDetails(unit: AmsUnit, controls: boolean): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!printer) return nothing;
    const status = unit.status && available(unit.status) && unit.status.state !== "idle" ? humanize(unit.status.state) : null;
    const nozzle = unit.connectedNozzle && available(unit.connectedNozzle)
      ? unit.connectedNozzle.state === "track_switch" ? "Track switch" : `${humanize(unit.connectedNozzle.state)} nozzle`
      : null;
    const facts = [nozzle, status].filter((value): value is string => !!value).join(" · ");
    const dries = controls && !!unit.deviceId && maxDryTemperature(unit) !== null && controlState(printer) === "ready";
    if (!facts && !dries) return nothing;
    const mine = this.dryingUnit?.index === unit.index;
    return html`<div class="ams-details">
      ${facts ? html`<span class="ams-facts">${facts}</span>` : nothing}
      ${dries
        ? unit.drying
          ? actionPill({
              label: "Stop drying", icon: "mdi:stop", ariaLabel: `Stop drying ${unit.label}`,
              pending: mine && this.context.commands.pending("drying.stop"), pendingLabel: "Stopping…",
              disabled: this.context.commands.pending("drying"),
              onClick: () => {
                this.dryingUnit = { index: unit.index, deviceId: unit.deviceId };
                void this.context.commands.send(stopDryingCommand(unit));
              },
            })
          : actionPill({
              label: "Dry filament", icon: "mdi:hair-dryer-outline", ariaLabel: `Dry filament in ${unit.label}`,
              hasPopup: "dialog",
              pending: mine && this.context.commands.pending("drying.start"), pendingLabel: "Starting…",
              disabled: this.context.commands.pending("drying"),
              onClick: () => this.openDrying(unit),
            })
        : nothing}
    </div>`;
  }

  private spoolButton(options: {
    id: string;
    label: string;
    name: string;
    type: string;
    colors: string[];
    remain: number | null;
    remainEnabled: boolean;
    empty: boolean;
    active: boolean;
  }): TemplateResult {
    const format = this.context.format();
    const remain =
      options.remainEnabled && options.remain !== null && options.remain >= 0
        ? Math.min(100, options.remain)
        : null;
    const meta = [
      options.empty ? "No filament" : options.type || null,
      remain !== null ? `${formatNumber(remain, 0, format)}%` : null,
      options.active ? "Active" : null,
    ].filter((value): value is string => !!value);
    const aria = [
      options.label,
      options.empty ? "empty" : options.name,
      remain !== null ? `${formatNumber(remain, 0, format)} percent remaining` : null,
      options.active ? "active" : null,
    ]
      .filter((value): value is string => !!value)
      .join(", ");
    return html`<button
      class="tray ${options.active ? "active" : ""} ${options.empty ? "empty" : ""}"
      type="button"
      title=${aria}
      aria-label=${`${aria}. Open filament details`}
      aria-haspopup="dialog"
      @click=${() => showsControls(this.context.config()) ? this.openSpool(options.id) : this.context.moreInfo(options.id)}
    >
      <span
        class="tray-swatch ${options.colors.length ? "" : "none"}"
        style=${swatchStyle(options.colors)}
        aria-hidden="true"
      ></span>
      <span class="tray-copy">
        <span class="tray-name">${options.name}</span>
        <span class="tray-meta">${meta.join(" · ")}</span>
      </span>
      ${remain !== null
        ? html`<span class="tray-bar" aria-hidden="true"
            ><span style=${`width:${remain}%`}></span
          ></span>`
        : nothing}
    </button>`;
  }

  private trayButton(tray: AmsTray, unitLabel: string): TemplateResult {
    return this.spoolButton({
      id: tray.id,
      label: `${unitLabel} tray ${tray.slot}`,
      name: tray.name,
      type: tray.type,
      colors: tray.colors,
      remain: tray.remain,
      remainEnabled: tray.remainEnabled,
      empty: tray.empty,
      active: tray.active,
    });
  }

  private externalButton(spool: ExternalSpool): TemplateResult {
    return this.spoolButton({
      id: spool.id,
      label: spool.label,
      name: spool.name,
      type: spool.type,
      colors: spool.colors,
      remain: spool.remain,
      remainEnabled: spool.remainEnabled,
      empty: spool.empty,
      active: spool.active,
    });
  }

  // Spool ---------------------------------------------------------------------

  private openSpool(id: string): void {
    this.spoolId = id;
    this.context.open("tray");
  }

  private spool(): { spool: Spool; label: string; unit?: AmsUnit } | null {
    const printer = this.context.printer();
    const spool = printer && spools(printer).find((item) => item.id === this.spoolId);
    if (!printer || !spool) return null;
    const unit = printer.ams.find((item) => item.trays.some((tray) => tray.id === spool.id));
    return {
      spool,
      unit,
      label: "slot" in spool ? `${unit?.label ?? "AMS"} tray ${spool.slot}` : spool.label,
    };
  }

  private spoolView(printer: PrinterEntities): PanelView {
    const found = this.spool();
    if (!found) {
      return { title: "Filament", content: notice({ message: "This spool is no longer reported by the printer.", tone: "warning" }) };
    }
    const { spool, label, unit } = found;
    const format = this.context.format();
    const remain = spool.remainEnabled && spool.remain !== null && spool.remain >= 0 ? Math.min(100, spool.remain) : null;
    const ready = controlState(printer) === "ready";
    const busy = this.context.commands.pending("filament");
    const mine = (id: string) => this.filamentTarget === spool.id && this.context.commands.pending(id);
    const send = (command: PrinterCommand) => {
      this.filamentTarget = spool.id;
      void this.context.commands.send(command);
    };
    const reason = idleReason(printer);
    const described = spool.nozzleMin !== null && spool.nozzleMax !== null;
    const device = "deviceId" in spool ? spool.deviceId : unit?.deviceId ?? null;
    const facts: [string, string][] = [
      ["Type", spool.empty ? "Empty" : spool.type || "Not set"],
      ...(spool.nozzleMin !== null && spool.nozzleMax !== null && !spool.empty
        ? [["Nozzle temperature", `${formatNumber(spool.nozzleMin, 0, format)}–${formatNumber(spool.nozzleMax, 0, format)} °C`] as [string, string]]
        : []),
      ...("dryTemperature" in spool && spool.dryTemperature !== null && !spool.empty
        ? [["Drying advice", `${formatNumber(spool.dryTemperature, 0, format)} °C${spool.dryHours ? ` · ${spool.dryHours} h` : ""}`] as [string, string]]
        : []),
      ...(spool.empty ? [] : [["Bambu tag", spool.tagged ? "Yes" : "No"] as [string, string]]),
    ];
    const hint = !ready
      ? controlState(printer) === "offline" ? "The printer is offline. Commands return when it reconnects." : offReason(printer)
      : reason ?? (!changesFilament(printer)
        ? "Home Assistant cannot load or unload filament on this printer model. Use the printer's screen."
        : spool.loaded
        ? unloadReachesSpool(spool) ? null
          : "Unload this spool on the printer's screen. Home Assistant would unload the right nozzle instead."
        : spool.empty && "slot" in spool ? "Put a spool in this tray to load it."
        : spool.empty || !described ? "Set the filament first, then load it."
        : null);
    return {
      title: label,
      content: html`<div class="modal-content">
        <div class="spool-head">
          <span class="tray-swatch ${spool.colors.length ? "" : "none"}" style=${swatchStyle(spool.colors)} aria-hidden="true"></span>
          <span class="tray-copy"><strong>${spool.empty ? "No filament" : spool.name}</strong>
            ${remain !== null ? html`<small>${formatNumber(remain, 0, format)}% left</small>` : nothing}</span>
          ${spool.active ? stateChip({ label: "Active", tone: "accent" }) : spool.loaded ? stateChip({ label: "In nozzle", tone: "neutral" }) : nothing}
        </div>
        ${remain !== null ? levelMeter({ value: remain, label: "Filament left", valueText: `${remain}%` }) : nothing}
        <section class="group family-surface"><h3>Filament</h3><div class="rows">
          ${facts.map(([name, value]) => html`<div class="data-row"><span>${name}</span><b>${value}</b></div>`)}
        </div></section>
        ${ready ? html`<div class="choice">
          ${spool.loaded
            ? actionPill({
                label: "Unload", icon: "mdi:arrow-up-bold-outline", pending: mine("filament.unload"),
                pendingLabel: "Unloading…", disabled: busy || !device || !canUnload(printer, spool),
                onClick: () => { if (device) send(unloadCommand(spool, device, label)); },
              })
            : actionPill({
                label: "Load", icon: "mdi:arrow-down-bold-outline", emphasis: "primary", pending: mine("filament.load"),
                pendingLabel: "Loading…", disabled: busy || !canLoad(printer, spool),
                onClick: () => send(loadCommand(spool, label)),
              })}
          ${"slot" in spool && !spool.empty
            ? actionPill({
                label: "Read tag", icon: "mdi:nfc-variant", pending: mine("filament.tag"), pendingLabel: "Sending…",
                disabled: busy || !canMove(printer) || spool.loaded,
                onClick: () => send(readTagCommand(spool, label)),
              })
            : nothing}
          ${!spool.tagged && printer.deviceId && !("slot" in spool && spool.empty)
            ? actionPill({
                label: "Set filament", icon: UI_ICONS.edit, hasPopup: "dialog",
                pending: mine("filament.set"), pendingLabel: "Saving…",
                disabled: busy || !canEditFilament(printer, spool),
                onClick: () => this.openFilament(spool),
              })
            : nothing}
        </div>` : nothing}
        ${hint ? html`<p class="hint">${hint}</p>` : nothing}
        ${ready && !spool.empty && !spool.loaded && !hint
          ? html`<p class="hint">Loading heats the nozzle and swaps out the filament that is in it now. It takes a few minutes.</p>` : nothing}
        ${this.context.feedback("filament")}
        ${actionPill({ label: "Entity details", icon: UI_ICONS.details, className: "spool-details", onClick: () => this.context.moreInfo(spool.id) })}
      </div>`,
    };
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
      content: html`<div class="modal-content">
        ${allowed ? nothing : notice({ message: "Filament can be set when no print or filament change is running.", tone: "warning" })}
        ${this.filamentsError
          ? asyncState({ state: "error", message: this.filamentsError, onRetry: () => void this.loadFilaments() })
          : !this.filaments
            ? asyncState({ state: "loading", message: "Loading filaments…" })
            : html`<div class="form-field">
                <label for="filament-choice">Filament</label>
                <select id="filament-choice" @change=${(event: Event) => change({ id: (event.target as HTMLSelectElement).value })}>
                  ${choice ? nothing : html`<option value="" selected disabled>Choose a filament</option>`}
                  ${types.map((type) => html`<optgroup label=${type}>
                    ${this.filaments!.filter((item) => item.type === type).map((item) =>
                      html`<option value=${item.id} ?selected=${item.id === draft.id}>${item.name}</option>`)}
                  </optgroup>`)}
                </select>
              </div>
              <div class="form-field">
                <label for="filament-color">Colour</label>
                <input id="filament-color" type="color" .value=${draft.color}
                  @input=${(event: Event) => change({ color: (event.target as HTMLInputElement).value })} />
              </div>
              ${choice ? html`<p class="hint">${choice.type} · nozzle ${choice.min}–${choice.max} °C</p>` : nothing}`}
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
            this.filamentTarget = spool.id;
            void this.context.commands.send(command);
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
      content: html`<div class="modal-content">
        ${unit.drying
          ? notice({ message: `${unit.label} is already drying.`, tone: "neutral" })
          : reasons.length
            ? notice({
                title: "Drying cannot start",
                message: `Reported by the AMS: ${reasons.map((reason) => DRYING_REASONS[reason] ?? "unknown reason").join("; ")}.`,
                tone: "warning",
              })
            : nothing}
        <section class="group family-surface control-group">
          ${controlRow({
            label: "Temperature", secondary: `${MIN_DRY_TEMPERATURE}–${max} °C for this unit`,
            control: valueStepper({
              label: "Drying temperature", value: String(plan.temperature), unit: "°C",
              canDecrease: plan.temperature > MIN_DRY_TEMPERATURE, canIncrease: plan.temperature < max,
              onStep: (direction) => update({ temperature: clamp(plan.temperature + direction * 5, MIN_DRY_TEMPERATURE, max) }),
              field: { value: plan.temperature, min: MIN_DRY_TEMPERATURE, max, step: 1,
                onChange: (value) => update({ temperature: clamp(value, MIN_DRY_TEMPERATURE, max) }) },
            }),
          })}
          ${controlRow({
            label: "Time", secondary: `Up to ${MAX_DRY_HOURS} hours`,
            control: valueStepper({
              label: "Drying time", value: String(plan.hours), unit: "h",
              canDecrease: plan.hours > 1, canIncrease: plan.hours < MAX_DRY_HOURS,
              onStep: (direction) => update({ hours: clamp(plan.hours + direction, 1, MAX_DRY_HOURS) }),
            }),
          })}
          ${controlRow({
            label: "Turn spools", secondary: "Dries more evenly. Spools must be free to turn.",
            control: togglePill({
              label: plan.rotate ? "On" : "Off", ariaLabel: "Turn spools while drying", pressed: plan.rotate,
              onClick: () => update({ rotate: !plan.rotate }),
            }),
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
          ? html`<p class="hint">No drying advice for ${unadvised.map((tray) => `${tray.name} in tray ${tray.slot}`).join(", ")}, so this starts at the lowest temperature. Check the spool label before raising it.</p>`
          : limit && !tooHot
            ? html`<p class="hint">Starts from the loaded spools: ${limit.name} in tray ${limit.slot} sets the ${limit.dryTemperature} °C limit.</p>`
            : nothing}
      </div>`,
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.context.leave() })}
        ${actionPill({
          label: "Start drying", icon: "mdi:hair-dryer-outline", emphasis: "primary",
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
