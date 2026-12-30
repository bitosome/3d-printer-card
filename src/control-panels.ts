import { html, nothing, type TemplateResult } from "lit";
import {
  FamilyFlowController,
  actionPill,
  controlRow,
  notice,
  rangeControl,
  togglePill,
  valueStepper,
} from "@bitosome/ha-card-ui";
import { CommandController, type CommandHost } from "./command-controller";
import {
  JOG_STEPS,
  MAX_Z_JOG_MM,
  MIN_EXTRUDE_TEMPERATURE,
  awaitingFilamentAnswer,
  canExtrude,
  canMove,
  canSkip,
  controlState,
  extrudeCommand,
  fanCommand,
  fanPercent,
  filamentAnswerCommand,
  heatingOff,
  homeCommand,
  jobCommand,
  machineCommand,
  moveCommand,
  numberCommand,
  optionCommand,
  options,
  printObjects,
  reached,
  skipCommand,
  targetBounds,
  toggleCommand,
  usable,
  type PrinterCommand,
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
  printerStatus,
  unitOf,
} from "./model";
import {
  idleReason,
  noPrinter,
  offReason,
  type Confirmation,
  type ControlPage,
  type PanelContext,
  type PanelView,
} from "./panels";
import type { HassEntity, NamedEntity, PrinterEntities } from "./types";

const SPEED_NOTES: Record<string, string> = {
  silent: "50%",
  standard: "100%",
  sport: "124%",
  ludicrous: "166%",
};

const wholeWithin = (value: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(value)));

/** The control, speed and skip pages, the job buttons, and the command queue and confirmation page every panel shares. */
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
  private skipIds = new Set<string>();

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
  }

  closed(): void {
    this.confirmation = undefined;
    this.targets.clear();
    this.targetsSent.clear();
    this.fans.clear();
    this.fansSent.clear();
    this.skipIds.clear();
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

  /** Pause or Resume, and Stop. `more` adds the speed and skipping a part, each with a page of its own. */
  jobRow(options: { feedback?: boolean; more?: boolean } = {}): TemplateResult | typeof nothing {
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
        ${options.more && controls.speed
          ? actionPill({
              label: usable(controls.speed) ? humanize(controls.speed.state) : "Speed",
              ariaLabel: usable(controls.speed) ? `Print speed: ${humanize(controls.speed.state)}` : "Print speed",
              icon: "mdi:speedometer", hasPopup: "dialog",
              pending: this.commands.pending("job.speed"), pendingLabel: "Changing…",
              disabled: !usable(controls.speed),
              onClick: (event?: Event) => this.context.open("speed", event?.currentTarget as HTMLElement | undefined),
            })
          : nothing}
        ${options.more && canSkip(printer)
          ? actionPill({
              label: "Skip a part", icon: "mdi:layers-remove", hasPopup: "dialog",
              pending: this.commands.pending("job.skip"), pendingLabel: "Skipping…",
              disabled: busy,
              onClick: (event?: Event) => this.openSkip(event),
            })
          : nothing}
      </div>
      ${feedback}`;
  }

  private openSkip(event?: Event): void {
    this.skipIds.clear();
    this.context.open("skip", event?.currentTarget as HTMLElement | undefined);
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

  // Views -------------------------------------------------------------------

  view(page: ControlPage): PanelView {
    const printer = this.context.printer();
    if (!printer) {
      return {
        title: page === "control" ? "Printer control" : "Printer",
        content: noPrinter(),
      };
    }
    switch (page) {
      case "confirm":
        return this.confirmView(printer);
      case "skip":
        return this.skipView(printer);
      case "speed":
        return this.speedView(printer);
      default:
        return { title: "Printer control", content: this.controlContent(printer), wide: true };
    }
  }

  confirm(confirmation: Confirmation, opener?: HTMLElement): void {
    this.confirmation = confirmation;
    this.context.open("confirm", opener);
  }

  leave(pages = 1): void {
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

  feedback(...sections: string[]): TemplateResult | typeof nothing {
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
            message: offReason(printer),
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

  private speedChoice(printer: PrinterEntities, speed: HassEntity): TemplateResult {
    return this.choice("Print speed", speed, "job.speed",
      (option) => optionCommand("job.speed", `${humanize(option)} speed`, "speed", option, printer),
      (option) => SPEED_NOTES[option]);
  }

  private speedView(printer: PrinterEntities): PanelView {
    const { speed } = printer.controls;
    return {
      title: "Print speed",
      content: html`<div class="modal-content">
        ${usable(speed) && controlState(printer) === "ready"
          ? html`<div class="speed-choice">${this.speedChoice(printer, speed)}</div>
              <p class="hint">100% is the speed the print was sliced for. Faster is louder and can look rougher.</p>`
          : notice({ message: "Speed can be changed while the printer is printing.", tone: "neutral" })}
        ${this.feedback("job")}
      </div>`,
    };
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
              ${this.speedChoice(printer, speed)}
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
              onClick: () => this.openSkip(),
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
    const reason = idleReason(printer);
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
