import { html, nothing, type TemplateResult } from "lit";
import {
  FamilyFlowController,
  UI_ICONS,
  actionPill,
  asyncState,
  controlRow,
  levelMeter,
  notice,
  rangeControl,
  stateChip,
  togglePill,
  valueStepper,
} from "@bitosome/ha-card-ui";
import { CommandController, errorText, type CommandHost } from "./command-controller";
import {
  JOG_STEPS,
  MAX_DRY_HOURS,
  MAX_Z_JOG_MM,
  MIN_DRY_TEMPERATURE,
  MIN_EXTRUDE_TEMPERATURE,
  awaitingFilamentAnswer,
  canEditFilament,
  canExtrude,
  canLoad,
  canMove,
  canSkip,
  canStartDrying,
  canUnload,
  changesFilament,
  controlState,
  dryingBlockedReasons,
  dryingDefaults,
  extrudeCommand,
  fanCommand,
  fanPercent,
  filamentAnswerCommand,
  filamentBusy,
  heatingOff,
  homeCommand,
  jobCommand,
  loadCommand,
  machineCommand,
  maxDryTemperature,
  moveCommand,
  numberCommand,
  optionCommand,
  options,
  parseFilaments,
  printObjects,
  reached,
  readTagCommand,
  setFilamentCommand,
  skipCommand,
  spools,
  startDryingCommand,
  stopDryingCommand,
  targetBounds,
  toggleCommand,
  unloadCommand,
  unloadReachesSpool,
  usable,
  type DryingPlan,
  type FilamentChoice,
  type PrinterCommand,
  type Spool,
  type TemperatureTarget,
} from "./commands";
import {
  available,
  entityNumber,
  formatDuration,
  formatNumber,
  formatTemperature,
  humanize,
  isActiveStatus,
  isIdleStatus,
  isPrintingStatus,
  localeContext,
  printerStatus,
  swatchStyle,
  unitOf,
} from "./model";
import type { AmsUnit, HassEntity, HomeAssistant, NamedEntity, PrinterEntities } from "./types";

export type ControlPage = "control" | "confirm" | "tray" | "drying" | "skip" | "filament";

export interface PanelContext {
  hass(): HomeAssistant | undefined;
  printer(): PrinterEntities | null;
  format(): ReturnType<typeof localeContext>;
  open(page: ControlPage, opener?: HTMLElement): void;
  moreInfo(entityId: string): void;
}

export interface PanelView {
  title: string;
  content: unknown;
  footer?: unknown;
  equalFooter?: boolean;
  wide?: boolean;
  describedBy?: string;
}

interface Confirmation {
  title: string;
  body: string;
  action: string;
  icon?: string;
  destructive?: boolean;
  command: PrinterCommand;
  onSend?: () => void;
  /** Pages to leave after sending; the confirmation itself is one. */
  back?: number;
}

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

const SPEED_NOTES: Record<string, string> = {
  silent: "50%",
  standard: "100%",
  sport: "124%",
  ludicrous: "166%",
};

const wholeWithin = (value: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(value)));

/** Everything that commands the printer: templates, drafts and confirmations. */
export class PrinterControlPanels {
  readonly commands: CommandController;
  private confirmation?: Confirmation;
  /** Numbers being entered, and the ones last sent. */
  private targets = new Map<TemperatureTarget | "snapshotInterval", number>();
  private targetsSent = new Map<TemperatureTarget | "snapshotInterval", number>();
  /** Slider positions while dragging, and the speed last sent. */
  private fans = new Map<string, number>();
  private fansSent = new Map<string, number>();
  private nozzleSide?: string;
  private jogStep: number = 10;
  private spoolId = "";
  /** The spool the current filament command is for; its other pages stay quiet. */
  private filamentTarget = "";
  private dryingUnit?: { index: number; deviceId: string | null };
  private dryingPlan?: DryingPlan;
  private skipIds = new Set<string>();
  private filaments?: FilamentChoice[];
  private filamentsLoading = false;
  private filamentsError = "";
  private filamentDraft?: { id: string; color: string; dirty: boolean };

  constructor(
    private host: CommandHost,
    private flow: FamilyFlowController<any>,
    private context: PanelContext,
  ) {
    this.commands = new CommandController(host, () => ({
      hass: context.hass(),
      printer: context.printer(),
    }));
  }

  /** The printer or its configuration changed: forget everything that belonged to the old one. */
  reset(): void {
    this.commands.reset();
    this.closed();
    this.filaments = undefined;
    this.filamentsError = "";
    this.filamentsLoading = false;
  }

  closed(): void {
    this.confirmation = undefined;
    this.targets.clear();
    this.targetsSent.clear();
    this.fans.clear();
    this.fansSent.clear();
    this.dryingPlan = undefined;
    this.skipIds.clear();
    this.filamentDraft = undefined;
  }

  guard() {
    return this.flow.current === "filament" && this.filamentDraft?.dirty
      ? {
          dirty: true,
          message: "Discard the filament changes?",
          discard: () => { this.filamentDraft = undefined; },
        }
      : undefined;
  }

  settle(): void {
    this.commands.settle();
    const printer = this.context.printer();
    if (!printer) return;
    // A number typed for one nozzle must not become the other nozzle's target.
    const side = printer.activeNozzle?.state;
    if (side !== this.nozzleSide) this.targets.delete("nozzleTarget");
    this.nozzleSide = side;
    // A draft the printer has reached is no longer a draft. Close enough counts only for a value
    // that was sent: 427 typed over a reported 428 is a change the user is still making.
    for (const [key, value] of this.targets) {
      const entity = printer.controls[key];
      if (entityNumber(entity) === value || (this.targetsSent.get(key) === value && reached(entity, value))) {
        this.targets.delete(key);
        this.targetsSent.delete(key);
      }
    }
  }

  // Overview ----------------------------------------------------------------

  /** The printer has stopped to ask whether filament came out of the nozzle. */
  filamentQuestion(): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!printer || (!awaitingFilamentAnswer(printer) && !this.commands.pending("answer"))) return nothing;
    if (this.commands.pending("answer")) {
      return notice({ title: "Loading filament", message: "Waiting for the printer…", tone: "neutral" });
    }
    return notice({
      title: "Is filament coming out of the nozzle?",
      message: "The printer is waiting for an answer. Look at the nozzle first.",
      tone: "warning",
      action: { label: "Yes, it is out", onClick: () => void this.commands.send(filamentAnswerCommand(printer, "done")) },
      actions: [{ label: "No, retry", onClick: () => void this.commands.send(filamentAnswerCommand(printer, "retry")) }],
    });
  }

  jobRow(options: { feedback?: boolean } = {}): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!printer) return nothing;
    const { controls } = printer;
    const status = printerStatus(printer);
    const show = isActiveStatus(status) && controlState(printer) === "ready" && !!(controls.pause || controls.stop);
    const feedback = options.feedback === false ? nothing : this.feedback("job", "answer");
    if (!show) return feedback;
    // Nothing unanswered may hold back Stop, except a Stop that is already on its way.
    const busy = ["job.pause", "job.resume", "job.stop"].some((id) => this.commands.pending(id));
    const paused = status === "paused";
    return html`<div class="job-controls">
        ${paused
          ? actionPill({
              label: "Resume", icon: "mdi:play", emphasis: "primary",
              pending: this.commands.pending("job.resume"), pendingLabel: "Resuming…",
              disabled: busy || !usable(controls.resume),
              onClick: () => void this.commands.send(jobCommand(printer, "resume")),
            })
          : actionPill({
              label: "Pause", icon: "mdi:pause", hasPopup: "dialog",
              pending: this.commands.pending("job.pause"), pendingLabel: "Pausing…",
              disabled: busy || !usable(controls.pause),
              onClick: (event?: Event) => this.confirmJob("pause", event),
            })}
        ${actionPill({
          label: "Stop", icon: "mdi:stop", emphasis: "destructive", hasPopup: "dialog",
          ariaLabel: "Stop print",
          pending: this.commands.pending("job.stop"), pendingLabel: "Stopping…",
          disabled: this.commands.pending("job.stop") || !usable(controls.stop),
          onClick: (event?: Event) => this.confirmJob("stop", event),
        })}
      </div>
      ${feedback}`;
  }

  private confirmJob(action: "pause" | "stop", event?: Event): void {
    const printer = this.context.printer();
    const command = printer && jobCommand(printer, action);
    if (!printer || !command) return;
    const task = available(printer.task) ? `“${printer.task!.state}”` : "The current print";
    this.confirm(action === "stop"
      ? {
          title: "Stop print?",
          body: `${task} will be cancelled. A stopped print cannot be continued.`,
          action: "Stop print", icon: "mdi:stop", destructive: true, command,
        }
      : {
          title: "Pause print?",
          body: `${task} will pause where it is. A long pause can leave a visible line on the part.`,
          action: "Pause print", icon: "mdi:pause", command,
        }, event?.currentTarget as HTMLElement | undefined);
  }

  // AMS ---------------------------------------------------------------------

  /** Status, nozzle and drying of one unit, below its header. */
  unitDetails(unit: AmsUnit, controls: boolean): TemplateResult | typeof nothing {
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
              pending: mine && this.commands.pending("drying.stop"), pendingLabel: "Stopping…",
              disabled: this.commands.pending("drying"),
              onClick: () => {
                this.dryingUnit = { index: unit.index, deviceId: unit.deviceId };
                void this.commands.send(stopDryingCommand(unit));
              },
            })
          : actionPill({
              label: "Dry filament", icon: "mdi:hair-dryer-outline", ariaLabel: `Dry filament in ${unit.label}`,
              hasPopup: "dialog",
              pending: mine && this.commands.pending("drying.start"), pendingLabel: "Starting…",
              disabled: this.commands.pending("drying"),
              onClick: () => this.openDrying(unit),
            })
        : nothing}
    </div>`;
  }

  openSpool(id: string, opener?: HTMLElement): void {
    this.spoolId = id;
    this.context.open("tray", opener);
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

  private openDrying(unit: AmsUnit): void {
    this.dryingUnit = { index: unit.index, deviceId: unit.deviceId };
    const { temperature, hours, rotate } = dryingDefaults(unit);
    this.dryingPlan = { temperature, hours, rotate };
    this.context.open("drying");
  }

  // Views -------------------------------------------------------------------

  view(page: ControlPage): PanelView {
    const printer = this.context.printer();
    if (!printer) {
      return {
        title: page === "control" ? "Printer control" : "Printer",
        content: notice({ message: "Printer data is unavailable. It will return when the entity reconnects.", tone: "warning" }),
      };
    }
    switch (page) {
      case "confirm":
        return this.confirmView(printer);
      case "tray":
        return this.spoolView(printer);
      case "drying":
        return this.dryingView(printer);
      case "skip":
        return this.skipView(printer);
      case "filament":
        return this.filamentView(printer);
      default:
        return { title: "Printer control", content: this.controlContent(printer), wide: true };
    }
  }

  private confirm(confirmation: Confirmation, opener?: HTMLElement): void {
    this.confirmation = confirmation;
    this.context.open("confirm", opener);
  }

  private leave(pages = 1): void {
    for (let index = 0; index < pages; index++) {
      if (this.flow.canBack) this.flow.back();
      else {
        this.flow.close();
        return;
      }
    }
  }

  private confirmView(printer: PrinterEntities): PanelView {
    const confirmation = this.confirmation;
    if (!confirmation) return { title: "Confirm", content: nothing };
    const allowed = confirmation.command.allowed(printer);
    return {
      title: confirmation.title,
      describedBy: "printer-confirm-description",
      equalFooter: true,
      content: html`<div class="confirm-copy">
        <p id="printer-confirm-description">${confirmation.body}</p>
        ${allowed ? nothing : notice({ message: "The printer's state has changed. This action no longer applies.", tone: "warning" })}
      </div>`,
      // Cancel takes first focus so Enter cannot send the command.
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.leave(), initialFocus: true })}
        ${actionPill({
          label: confirmation.action, icon: confirmation.icon, disabled: !allowed,
          emphasis: confirmation.destructive ? "destructive" : "primary",
          onClick: () => {
            if (this.confirmation !== confirmation || this.flow.current !== "confirm") return;
            this.confirmation = undefined;
            this.leave(confirmation.back ?? 1);
            confirmation.onSend?.();
            void this.commands.send(confirmation.command);
          },
        })}`,
    };
  }

  private feedback(...sections: string[]): TemplateResult | typeof nothing {
    const outcomes = sections.flatMap((section) => this.commands.sectionOutcomes(section));
    if (!outcomes.length) return nothing;
    return html`<div class="feedback">
      ${outcomes.map(([id, outcome]) => notice({
        message: outcome.message,
        tone: outcome.tone,
        action: { label: "Dismiss", onClick: () => this.commands.dismiss(id) },
      }))}
    </div>`;
  }

  private section(title: string, content: unknown[], className = ""): TemplateResult | typeof nothing {
    const visible = content.filter((item) => item !== nothing);
    return visible.length
      ? html`<section class="group family-surface control-group ${className}"><h3>${title}</h3>${visible}</section>`
      : nothing;
  }

  private choice(
    label: string,
    entity: HassEntity,
    id: string,
    pick: (option: string) => PrinterCommand | null,
    note?: (option: string) => string | undefined,
  ): TemplateResult {
    return html`<div class="choice" role="group" aria-label=${label}>
      ${options(entity).map((option) => {
        const extra = note?.(option);
        return togglePill({
          label: extra ? `${humanize(option)} ${extra}` : humanize(option),
          pressed: entity.state === option,
          disabled: this.commands.pending(id) || !usable(entity),
          onClick: () => {
            if (entity.state !== option) void this.commands.send(pick(option));
          },
        });
      })}
    </div>`;
  }

  // Control page ------------------------------------------------------------

  private controlContent(printer: PrinterEntities): TemplateResult {
    const state = controlState(printer);
    const ready = state === "ready";
    return html`<div class="modal-content">
      ${state === "missing" || state === "blocked"
        ? notice({
            title: "Printer commands are off",
            message: this.offReason(printer),
            tone: "warning",
          })
        : state === "offline"
          ? notice({ message: "The printer is offline. Commands return when it reconnects.", tone: "warning" })
          : nothing}
      ${this.filamentQuestion()}
      ${ready ? this.jobSection(printer) : nothing}
      ${ready ? this.temperatureSection(printer) : nothing}
      ${ready ? this.airSection(printer) : nothing}
      ${this.deviceSection(printer, ready)}
      ${ready && printer.deviceId ? this.motionSection(printer) : nothing}
      ${ready ? this.machineSection(printer) : nothing}
    </div>`;
  }

  private offReason(printer: PrinterEntities): string {
    if (printer.hybridBlocked?.state === "on") {
      return "The hybrid cloud connection blocks commands. Use the local connection in the Bambu Lab integration.";
    }
    return printer.deviceId
      ? "Turn on Developer LAN mode on the printer, then reload the Bambu Lab integration in Home Assistant."
      : "The status entity is not linked to a printer device in Home Assistant, so the card cannot tell which commands belong to it.";
  }

  /** What tapping a tray offers right now. */
  trayHint(): string {
    const printer = this.context.printer();
    return printer && controlState(printer) === "ready"
      ? "Tap a tray to load, unload or set its filament."
      : "Tap a tray for its details.";
  }

  private jobSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const status = printerStatus(printer);
    const { speed } = printer.controls;
    const job = this.jobRow({ feedback: false });
    const skippable = canSkip(printer);
    const speedReady = usable(speed);
    if (job === nothing && !speed && !this.commands.sectionOutcomes("job").length) return nothing;
    return this.section("Print", [
      job,
      speed
        ? speedReady
          ? html`<div class="control-block">
              <span class="control-label">Speed</span>
              ${this.choice("Print speed", speed, "job.speed",
                (option) => optionCommand("job.speed", `${humanize(option)} speed`, "speed", option, printer),
                (option) => SPEED_NOTES[option])}
            </div>`
          : html`<p class="control-hint">${isActiveStatus(status)
              ? "Speed can be changed once the printer is printing."
              : "Pause, stop and speed appear here while a print is running."}</p>`
        : nothing,
      skippable
        ? controlRow({
            label: "Skip objects",
            secondary: "Leave out failed parts and finish the rest",
            control: actionPill({
              label: "Choose…", ariaLabel: "Choose objects to skip", hasPopup: "dialog",
              pending: this.commands.pending("job.skip"), pendingLabel: "Skipping…",
              disabled: this.commands.pending("job"),
              onClick: () => {
                this.skipIds.clear();
                this.context.open("skip");
              },
            }),
          })
        : nothing,
      this.feedback("job", "answer"),
    ]);
  }

  private reading(entity: HassEntity | null): string {
    const value = entityNumber(entity);
    const unit = unitOf(entity) || "°C";
    return unit === "°C" ? formatTemperature(value, this.context.format()) :
      value === null ? "—" : `${formatNumber(value, 0, this.context.format())} ${unit}`;
  }

  private targetRow(
    printer: PrinterEntities,
    key: TemperatureTarget,
    label: string,
    current: HassEntity | null,
  ): TemplateResult | typeof nothing {
    const entity = printer.controls[key];
    if (!entity) return nothing;
    const id = `temperature.${key}`;
    const target = entityNumber(entity);
    const { min, max } = targetBounds(entity);
    const draft = this.targets.get(key);
    // Whole degrees, which is what the printer takes; °F readings carry decimals.
    const shown = Math.round(target ?? 0);
    const value = draft ?? shown;
    const pending = this.commands.pending(id);
    const changed = value !== shown;
    const heating = !heatingOff(entity, target);
    const disabled = !usable(entity);
    const draftTo = (next: number) => {
      this.targets.set(key, next);
      this.host.requestUpdate();
    };
    const setDraft = (next: number) => draftTo(wholeWithin(next, min, max));
    return controlRow({
      label,
      secondary: html`<span class="reading">Now ${this.reading(current)}</span> · <span class="reading">${
        heating ? `target ${this.reading(entity)}` : "heating off"}</span>`,
      className: "target-row",
      control: html`${valueStepper({
          label: `${label} target`,
          value: formatNumber(value, 0, this.context.format()),
          unit: unitOf(entity) || "°C",
          canDecrease: value > min,
          canIncrease: value < max,
          disabled,
          pending,
          onStep: (direction) => setDraft(direction > 0 ? Math.floor(value / 5) * 5 + 5 : Math.ceil(value / 5) * 5 - 5),
          // Typing is not clamped: the first digit of 392 is below the minimum in °F.
          field: { value, min, max, step: 1, onInput: draftTo, onChange: setDraft },
        })}
        ${actionPill({
          label: "Set", ariaLabel: `Set ${label.toLowerCase()} target to ${value}`, primary: changed,
          pending, pendingLabel: "Setting…", disabled: disabled || !changed,
          onClick: () => this.setTarget(key, label, value),
        })}
        ${heating
          ? actionPill({
              label: "Off", ariaLabel: `Turn off ${label.toLowerCase()} heating`, disabled: disabled || pending,
              onClick: () => this.setTarget(key, label, min),
            })
          : nothing}`,
    });
  }

  private setTarget(key: TemperatureTarget, label: string, entered: number): void {
    const printer = this.context.printer();
    const control = printer?.controls[key];
    if (!printer || !control) return;
    const { min, max } = targetBounds(control);
    const value = wholeWithin(entered, min, max);
    const command = numberCommand(`temperature.${key}`, `${label} target`, key, value, printer);
    if (!command) return;
    const entity = printer.controls[key];
    const target = entityNumber(entity) ?? 0;
    const off = heatingOff(entity, value);
    // Shown while the command runs; a cancelled confirmation leaves the field alone.
    const onSend = () => {
      this.targets.set(key, value);
      this.targetsSent.set(key, value);
    };
    if (key !== "chamberTarget" && isActiveStatus(printerStatus(printer)) && value < target) {
      const unit = unitOf(entity) || "°C";
      this.confirm({
        title: off ? `Turn off ${label.toLowerCase()} heating?` : `Lower ${label.toLowerCase()} target?`,
        body: `A print is in progress. ${!off ? `Going from ${target} to ${value} ${unit}` : "Turning the heating off"} can ${
          key === "nozzleTarget" ? "stop filament from flowing" : "make the part come loose"} and ruin the print.`,
        action: off ? "Turn off heating" : `Lower to ${value} ${unit}`,
        destructive: true,
        command,
        onSend,
      });
      return;
    }
    onSend();
    void this.commands.send(command);
  }

  private temperatureSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const side = printer.activeNozzle && available(printer.activeNozzle) ? printer.activeNozzle.state : null;
    return this.section("Temperatures", [
      // The printer only takes a target for the nozzle that is active now.
      this.targetRow(printer, "nozzleTarget", side ? `${humanize(side)} nozzle` : "Nozzle", printer.nozzle),
      this.targetRow(printer, "bedTarget", "Bed", printer.bed),
      this.targetRow(printer, "chamberTarget", "Chamber", printer.chamber),
      side && printer.controls.nozzleTarget
        ? html`<p class="control-hint">Only the active nozzle can be set, now the ${side} one.</p>`
        : nothing,
      this.feedback("temperature"),
    ]);
  }

  private airSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const { airduct, fans } = printer.controls;
    return this.section("Fans and air", [
      ...fans.map((fan) => this.fanRow(fan)),
      airduct
        ? html`<div class="control-block">
            <span class="control-label">Air path</span>
            ${usable(airduct)
              ? this.choice("Air path", airduct, "air.duct",
                  (option) => optionCommand("air.duct", `Air path ${option}`, "airduct", option, printer))
              : html`<p class="control-hint">The printer controls the air path in this mode.</p>`}
          </div>`
        : nothing,
      this.feedback("air"),
    ]);
  }

  private fanRow(fan: NamedEntity): TemplateResult {
    const actual = fanPercent(fan.entity);
    const id = `air.${fan.key}`;
    const value = this.fans.get(fan.key) ?? (this.commands.pending(id) ? this.fansSent.get(fan.key) : undefined) ?? actual ?? 0;
    // A drag that ends where it began commits nothing, so the draft is dropped on release.
    const release = () => {
      const held = this.fans.get(fan.key);
      if (held === undefined) return;
      setTimeout(() => {
        // Later than the slider's own change event, which must still read the chosen value.
        if (this.fans.get(fan.key) !== held) return;
        this.fans.delete(fan.key);
        this.host.requestUpdate();
      }, 100);
    };
    return html`<div @pointerup=${release} @pointercancel=${release} @focusout=${release}>${rangeControl({
      label: fan.label,
      value,
      step: 10,
      valueText: usable(fan.entity) ? (value ? `${value}%` : "Off") : "Unavailable",
      disabled: !usable(fan.entity),
      pending: this.commands.pending(id),
      onInput: (next) => {
        if (next === actual) this.fans.delete(fan.key);
        else this.fans.set(fan.key, next);
        this.host.requestUpdate();
      },
      onChange: (next) => {
        // Once released, the chosen speed shows only while the command runs; then the fan's own.
        this.fans.delete(fan.key);
        this.fansSent.set(fan.key, next);
        void this.commands.send(fanCommand(fan, next));
        this.host.requestUpdate();
      },
    })}</div>`;
  }

  private toggleRow(kind: "lights" | "switches", item: NamedEntity): TemplateResult {
    const { entity, label } = item;
    const pending = this.commands.pending(`device.${item.key}`);
    const send = (on: boolean) => void this.commands.send(toggleCommand(kind, item, on));
    if (usable(entity) && entity.state !== "on" && entity.state !== "off") {
      return controlRow({
        label,
        secondary: "The printer does not report its state",
        control: html`${actionPill({ label: "On", ariaLabel: `Turn on ${label.toLowerCase()}`, pending, onClick: () => send(true) })}
          ${actionPill({ label: "Off", ariaLabel: `Turn off ${label.toLowerCase()}`, disabled: pending, onClick: () => send(false) })}`,
      });
    }
    const on = entity.state === "on";
    return controlRow({
      label,
      control: togglePill({
        label: !usable(entity) ? "Unavailable" : on ? "On" : "Off",
        ariaLabel: label, pressed: on, pending, disabled: !usable(entity),
        title: `Turn ${label.toLowerCase()} ${on ? "off" : "on"}`,
        onClick: () => send(!on),
      }),
    });
  }

  private deviceSection(printer: PrinterEntities, ready: boolean): TemplateResult | typeof nothing {
    const { lights, switches, liveView, snapshotInterval } = printer.controls;
    return this.section("Lights, camera and sound", [
      ...lights.map((item) => this.toggleRow("lights", item)),
      ...switches.map((item) => this.toggleRow("switches", item)),
      ready && liveView && usable(liveView)
        ? html`<div class="control-block">
            <span class="control-label">Live view</span>
            ${this.choice("Live view camera", liveView, "device.live",
              (option) => optionCommand("device.live", "Live view", "liveView", option, printer))}
          </div>`
        : nothing,
      ready && snapshotInterval ? this.snapshotRow(printer, snapshotInterval) : nothing,
      this.feedback("device"),
    ]);
  }

  private snapshotRow(printer: PrinterEntities, entity: HassEntity): TemplateResult {
    const current = entityNumber(entity) ?? 0;
    const { min, max } = targetBounds(entity);
    const value = this.targets.get("snapshotInterval") ?? current;
    const pending = this.commands.pending("device.snapshot");
    const draftTo = (next: number) => {
      this.targets.set("snapshotInterval", next);
      this.host.requestUpdate();
    };
    const setDraft = (next: number) => draftTo(wholeWithin(next, min, max));
    return controlRow({
      label: "Print snapshots",
      secondary: current ? `Every ${formatDuration(current * 1000)} while printing` : "Off. Set the seconds between pictures.",
      className: "target-row",
      control: html`${valueStepper({
          label: "Print snapshot interval", value: String(value), unit: unitOf(entity) || "s",
          canDecrease: value > min, canIncrease: value < max, disabled: !usable(entity), pending,
          onStep: (direction) => setDraft(value + direction * 30),
          field: { value, min, max, step: 1, onInput: draftTo, onChange: setDraft },
        })}
        ${actionPill({
          label: "Set", ariaLabel: `Set print snapshot interval to ${value} seconds`, primary: value !== current,
          pending, pendingLabel: "Setting…", disabled: !usable(entity) || value === current,
          onClick: () => void this.commands.send(
            numberCommand("device.snapshot", "Print snapshot interval", "snapshotInterval", wholeWithin(value, min, max), printer)),
        })}`,
    });
  }

  private motionSection(printer: PrinterEntities): TemplateResult {
    const allowed = canMove(printer);
    const busy = this.commands.pending("move");
    const reason = this.idleReason(printer);
    // A1-type printers move the head in Z; the others move the bed.
    const headMoves = /^A\d/i.test(printer.model);
    const zStep = Math.min(this.jogStep, MAX_Z_JOG_MM);
    const jog = (axis: "X" | "Y" | "Z", sign: -1 | 1, name: string, icon: string, area: string) => {
      const distance = axis === "Z" ? zStep : this.jogStep;
      return html`<button
        type="button"
        class="jog-button"
        style=${`grid-area:${area}`}
        data-jog=${area}
        aria-label=${`${name} ${distance} mm`}
        title=${`${name} ${distance} mm`}
        ?disabled=${!allowed}
        aria-disabled=${!allowed || busy ? "true" : "false"}
        @click=${() => {
          // Not disabled while sending: that would drop keyboard focus after every step.
          if (!this.commands.pending("move")) void this.commands.send(moveCommand(printer, axis, sign * distance));
        }}
      ><ha-icon .icon=${icon} aria-hidden="true"></ha-icon></button>`;
    };
    const vertical = headMoves ? "nozzle" : "bed";
    const extrude = canExtrude(printer);
    return this.section("Move and extrude", [
      reason ? html`<p class="control-hint">${reason}</p>` : nothing,
      html`<div class="control-block">
        <span class="control-label">Step</span>
        <div class="choice" role="group" aria-label="Movement step">
          ${JOG_STEPS.map((step) => togglePill({
            label: `${step} mm`, pressed: this.jogStep === step, disabled: !allowed,
            onClick: () => {
              this.jogStep = step;
              this.host.requestUpdate();
            },
          }))}
        </div>
      </div>
      <div class="jog">
        <div class="jog-pad">
          ${jog("Y", 1, "Move back", "mdi:arrow-up", "back")}
          ${jog("X", -1, "Move left", "mdi:arrow-left", "left")}
          <button
            type="button" class="jog-button" style="grid-area:home" data-jog="home" aria-label="Home all axes" title="Home all axes"
            aria-haspopup="dialog" ?disabled=${!allowed || busy}
            @click=${() => this.confirmHome(printer)}
          ><ha-icon icon="mdi:home" aria-hidden="true"></ha-icon></button>
          ${jog("X", 1, "Move right", "mdi:arrow-right", "right")}
          ${jog("Y", -1, "Move forward", "mdi:arrow-down", "front")}
        </div>
        <div class="jog-z" role="group" aria-label=${`Move ${vertical} up or down`}>
          ${jog("Z", -1, `Move ${vertical} up`, "mdi:arrow-collapse-up", "up")}
          <span>${humanize(vertical)}<small>${zStep} mm</small></span>
          ${jog("Z", 1, `Move ${vertical} down`, "mdi:arrow-collapse-down", "down")}
        </div>
      </div>
      <p class="control-hint">Home first if the printer was switched off. ${headMoves ? "" : `Bed steps stop at ${MAX_Z_JOG_MM} mm because up brings the plate to the nozzle.`}</p>`,
      controlRow({
        label: "Filament",
        secondary: extrude || !allowed ? "10 mm through the active nozzle"
          : `Heat the nozzle to ${MIN_EXTRUDE_TEMPERATURE} °C or more first`,
        control: html`${(["Extrude", "Retract"] as const).map((type) => actionPill({
          label: type, ariaLabel: `${type} 10 mm of filament`,
          pending: this.commands.pending(`move.${type.toLowerCase()}`), pendingLabel: "Sending…",
          disabled: !extrude || busy,
          onClick: () => void this.commands.send(extrudeCommand(printer, type)),
        }))}`,
      }),
      this.feedback("move"),
    ]) as TemplateResult;
  }

  private confirmHome(printer: PrinterEntities): void {
    const command = homeCommand(printer);
    if (!command) return;
    this.confirm({
      title: "Home the printer?",
      body: "The head and the bed move, and the plate comes up to the nozzle. Take any finished print off the plate and close the door first.",
      action: "Home", icon: "mdi:home", command,
    });
  }

  private idleReason(printer: PrinterEntities): string | null {
    const status = printerStatus(printer);
    if (isPrintingStatus(status) || status === "paused") return "Available when no print is running.";
    if (awaitingFilamentAnswer(printer)) return "Answer the printer's filament question first.";
    if (filamentBusy(printer)) return `Wait for the filament change: ${humanize(printer.filamentChange?.state).toLowerCase()}.`;
    return isIdleStatus(status) ? null : "Available when the printer is idle.";
  }

  private machineSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const { beep, silence, alarm, refresh } = printer.controls;
    const pill = (action: "beep" | "silence" | "refresh", label: string, icon: string, entity: HassEntity | null) =>
      entity ? actionPill({
        label, icon, disabled: !usable(entity), pending: this.commands.pending(`machine.${action}`), pendingLabel: "Sending…",
        onClick: () => void this.commands.send(machineCommand(printer, action)),
      }) : nothing;
    const buttons = [
      pill("beep", "Beep", "mdi:volume-high", beep),
      alarm ? actionPill({
        label: "Fire alarm sound", icon: "mdi:alarm-light-outline", hasPopup: "dialog", disabled: !usable(alarm),
        pending: this.commands.pending("machine.alarm"), pendingLabel: "Sending…",
        onClick: () => {
          const command = machineCommand(printer, "alarm");
          if (command) this.confirm({
            title: "Play the fire alarm sound?",
            body: "The printer sounds its loud fire alarm until you choose Silence. It does not detect or report a fire.",
            action: "Play alarm", icon: "mdi:alarm-light-outline", command,
          });
        },
      }) : nothing,
      pill("silence", "Silence", "mdi:volume-off", silence),
      pill("refresh", "Refresh data", "mdi:refresh", refresh),
    ].filter((item) => item !== nothing);
    return buttons.length
      ? this.section("Buzzer and data", [html`<div class="choice">${buttons}</div>`, this.feedback("machine")])
      : nothing;
  }

  // Spool -------------------------------------------------------------------

  private spoolView(printer: PrinterEntities): PanelView {
    const found = this.spool();
    if (!found) {
      return { title: "Filament", content: notice({ message: "This spool is no longer reported by the printer.", tone: "warning" }) };
    }
    const { spool, label, unit } = found;
    const format = this.context.format();
    const remain = spool.remainEnabled && spool.remain !== null && spool.remain >= 0 ? Math.min(100, spool.remain) : null;
    const ready = controlState(printer) === "ready";
    const busy = this.commands.pending("filament");
    const mine = (id: string) => this.filamentTarget === spool.id && this.commands.pending(id);
    const send = (command: PrinterCommand) => {
      this.filamentTarget = spool.id;
      void this.commands.send(command);
    };
    const reason = this.idleReason(printer);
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
      ? controlState(printer) === "offline" ? "The printer is offline. Commands return when it reconnects." : this.offReason(printer)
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
        ${this.feedback("filament")}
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
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.leave() })}
        ${actionPill({
          label: "Save", icon: UI_ICONS.check, emphasis: "primary",
          disabled: !choice || !allowed || !(draft.dirty || !spool.filamentId),
          onClick: () => {
            const command = choice && setFilamentCommand(spool, choice, draft.color, label);
            if (!command) return;
            this.filamentDraft = { ...draft, dirty: false };
            this.leave();
            this.filamentTarget = spool.id;
            void this.commands.send(command);
          },
        })}`,
    };
  }

  // Drying ------------------------------------------------------------------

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
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.leave() })}
        ${actionPill({
          label: "Start drying", icon: "mdi:hair-dryer-outline", emphasis: "primary",
          disabled: !canStartDrying(printer, unit) || this.commands.pending("drying"),
          onClick: () => {
            const command = startDryingCommand(unit, plan);
            if (!command) return;
            this.leave();
            void this.commands.send(command);
          },
        })}`,
    };
  }

  dryingFeedback(): TemplateResult | typeof nothing {
    return this.feedback("drying", "filament");
  }

  // Skip objects ------------------------------------------------------------

  private skipView(printer: PrinterEntities): PanelView {
    const objects = printObjects(printer);
    const allowed = canSkip(printer);
    const remaining = objects.filter((object) => !object.skipped);
    const chosen = remaining.filter((object) => this.skipIds.has(object.id));
    const last = chosen.length >= remaining.length - 1;
    return {
      title: "Skip objects",
      equalFooter: true,
      content: html`<div class="modal-content">
        ${allowed ? nothing : notice({ message: "Objects can be skipped while a print with several objects is running.", tone: "warning" })}
        <p class="hint">Choose the objects to leave unfinished. At least one must remain; to give up all of them, stop the print.</p>
        <ul class="skip-list">
          ${objects.map((object) => {
            const checked = object.skipped || this.skipIds.has(object.id);
            return html`<li><label class="skip-item">
              <input type="checkbox" .checked=${checked}
                ?disabled=${!allowed || object.skipped || (!checked && last)}
                @change=${(event: Event) => {
                  if ((event.target as HTMLInputElement).checked) this.skipIds.add(object.id);
                  else this.skipIds.delete(object.id);
                  this.host.requestUpdate();
                }} />
              <span>${object.name}<small>${object.skipped ? "Already skipped" : `ID ${object.id}`}</small></span>
            </label></li>`;
          })}
        </ul>
      </div>`,
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.leave() })}
        ${actionPill({
          label: chosen.length > 1 ? `Skip ${chosen.length} objects` : "Skip object", emphasis: "destructive", hasPopup: "dialog",
          disabled: !allowed || !chosen.length,
          onClick: () => {
            const command = skipCommand(printer, chosen.map((object) => object.id));
            if (!command) return;
            this.confirm({
              title: chosen.length > 1 ? `Skip ${chosen.length} objects?` : "Skip this object?",
              body: `${chosen.map((object) => object.name).join(", ")} will stay unfinished. This cannot be undone. ${
                remaining.length - chosen.length === 1 ? "One object keeps printing." : `${remaining.length - chosen.length} objects keep printing.`}`,
              action: chosen.length > 1 ? "Skip objects" : "Skip object",
              destructive: true,
              command,
              back: 2,
            });
          },
        })}`,
    };
  }
}
