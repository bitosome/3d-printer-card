import { html, nothing, type TemplateResult } from "lit";
import {
  FamilyFlowController,
  UI_ICONS,
  actionPill,
  actionTile,
  controlRow,
  navigationTiles,
  notice,
  rangeControl,
  segmentedControl,
  togglePill,
  valueStepper,
} from "@bitosome/ha-card-ui";
import { answerQuestion, helperReason, supports, type Side } from "./bambu-control";
import { CommandController, type CommandHost } from "./command-controller";
import {
  CALIBRATIONS,
  JOG_STEPS,
  MAX_Z_JOG_MM,
  MIN_EXTRUDE_TEMPERATURE,
  awaitingFilamentAnswer,
  calibrateCommand,
  canExtrude,
  canMove,
  canSelectNozzle,
  canSkip,
  controlState,
  extrudeCommand,
  fanCommand,
  fanPercent,
  filamentAnswerCommand,
  filamentInNozzle,
  homeCommand,
  jobCommand,
  machineCommand,
  moveCommand,
  numberCommand,
  optionCommand,
  options,
  printObjects,
  reached,
  selectNozzleCommand,
  showsJobControls,
  skipCommand,
  targetBounds,
  toggleCommand,
  usable,
  type Calibration,
  type PrinterCommand,
  type TemperatureTarget,
} from "./commands";
import {
  HEAT_PRESETS,
  allOff,
  heatCommands,
  heatQuestion,
  heatStep,
  heatWithin,
  heaters,
  presetTargets,
  type HeatChanges,
  type Heater,
  type Zone,
} from "./heat";
import { ICONS } from "./icons";
import {
  available,
  entityNumber,
  formatDuration,
  formatNumber,
  humanize,
  isActiveStatus,
  isIdleStatus,
  onFire,
  parseTime,
  printerStatus,
  unitOf,
} from "./model";
import {
  fireReason,
  idleReason,
  noPrinter,
  offNotice,
  type Confirmation,
  type ControlPage,
  type PanelContext,
  type PanelView,
} from "./panels";
import { isCalibrating } from "./prints";
import { checkRow } from "./tiles";
import type { HassEntity, NamedEntity, PrinterEntities } from "./types";

const SPEEDS: Record<string, [note: string, icon: string]> = {
  silent: ["50%", "mdi:speedometer-slow"],
  standard: ["100%", "mdi:speedometer-medium"],
  sport: ["124%", "mdi:speedometer"],
  ludicrous: ["166%", "mdi:rocket-launch-outline"],
};

const HEAT_ICONS: Record<TemperatureTarget, string> = {
  nozzleTarget: ICONS.nozzle,
  bedTarget: ICONS.bed,
  chamberTarget: ICONS.chamber,
};

/** The printer's lights and switches by their key; any other one gets the plain icon of its kind. */
const DEVICE_ICONS: Record<string, string> = {
  heatbed_light: "mdi:led-strip-variant",
  prompt_sound: "mdi:volume-high",
  enable_camera: ICONS.camera,
  image_sensor_camera: "mdi:camera-outline",
};

/** What each calibration is for. */
const CALIBRATION_TEXTS: Record<Calibration, [label: string, purpose: string, icon: string]> = {
  bed_leveling: ["Bed levelling", "Measures the plate, for an even first layer.", ICONS.leveling],
  vibration: ["Vibration", "Less ripple next to sharp corners. The head shakes and is loud.", "mdi:vibrate"],
  motor_noise: ["Motor noise", "Quieter motors.", "mdi:volume-low"],
  nozzle_offset: ["Nozzle offset", "Lines up the left and the right nozzle.", "mdi:arrow-left-right"],
  high_temperature_bed: ["High-temperature bed", "Measures the plate while it is hot, for materials that need it.", ICONS.bed],
};

const wholeWithin = (value: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(value)));

/** The control pages, the job buttons, and the command queue and confirmation page every panel shares. */
export class PrinterControlPanels {
  readonly commands: CommandController;
  private confirmation?: Confirmation;
  /** When the last print seen running began. */
  private began: number | null = null;
  /** Nothing ran since, so what runs next is another print. */
  private rested = false;
  /** Temperatures being chosen, and the ones last sent. Nothing here heats anything before Set. */
  private heat = new Map<Zone, number>();
  private heatSent = new Map<Zone, number>();
  /** The temperature field with the cursor in it. */
  private typing?: Zone;
  private snapshotDraft?: number;
  /** The last choice or on/off command: its button shows as pending and keeps the keyboard focus. */
  private pressed = "";
  /** Slider positions while dragging, and the speed last sent. */
  private fans = new Map<string, number>();
  private fansSent = new Map<string, number>();
  private jogStep: number = 10;
  private calibrations = new Set<Calibration>();
  private plateIsEmpty = false;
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
    this.heat.clear();
    this.heatSent.clear();
    this.typing = undefined;
    this.snapshotDraft = undefined;
    this.clearCalibration();
    this.fans.clear();
    this.fansSent.clear();
    this.skipIds.clear();
  }

  settle(): void {
    this.commands.settle();
    const printer = this.context.printer();
    if (!printer) return;
    const rows = heaters(printer);
    for (const [zone, value] of this.heat) {
      const row = rows.find((item) => item.zone === zone);
      // Gone when its nozzle can no longer be set: it must not become the other nozzle's target.
      // Close enough counts only for a value that was sent: 427 typed over a reported 428 is a
      // change the user is still making.
      if (!row || row.target === value || (this.heatSent.get(zone) === value && reached(row.report, value))) {
        this.heat.delete(zone);
        this.heatSent.delete(zone);
      }
    }
    if (entityNumber(printer.controls.snapshotInterval) === this.snapshotDraft) this.snapshotDraft = undefined;
    const status = printerStatus(printer);
    if (isIdleStatus(status)) this.rested = true;
    if (!isActiveStatus(status)) return;
    // Whatever ran in between may have left something on the plate.
    this.plateIsEmpty = false;
    const began = parseTime(printer.start?.state);
    // What became of an answer or of a Pause was about the print before.
    if (this.rested || (began !== null && this.began !== null && began !== this.began)) this.dismiss("error", "job", "answer");
    this.rested = false;
    if (began !== null) this.began = began;
  }

  private dismiss(...sections: string[]): void {
    for (const [id] of sections.flatMap((section) => this.commands.sectionOutcomes(section))) this.commands.dismiss(id);
  }

  // Overview ----------------------------------------------------------------

  /** The printer has stopped to ask whether filament came out of the nozzle. */
  filamentQuestion(): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!printer || (!awaitingFilamentAnswer(printer) && !this.commands.pending("answer"))) return nothing;
    if (this.commands.pending("answer")) {
      return notice({ title: "Loading filament", message: "Waiting for the printer…", tone: "neutral", icon: ICONS.load });
    }
    return notice({
      title: "Is filament coming out of the nozzle?",
      message: "The printer is waiting for an answer. Look at the nozzle first.",
      tone: "warning",
      action: { label: "Yes, it is out", onClick: () => void this.commands.send(filamentAnswerCommand(printer, "done")) },
      actions: [{ label: "No, retry", onClick: () => void this.commands.send(filamentAnswerCommand(printer, "retry")) }],
    });
  }

  /** Pause or Resume, and Stop. `more` adds the speed and skipping objects, each with a page of its own. */
  jobRow(options: { feedback?: boolean; more?: boolean } = {}): TemplateResult | typeof nothing {
    const printer = this.context.printer();
    if (!printer) return nothing;
    const { controls } = printer;
    const status = printerStatus(printer);
    const feedback = options.feedback === false ? nothing : this.feedback("job", "answer");
    if (!showsJobControls(printer)) return feedback;
    // Nothing unanswered may hold back Stop, except a Stop that is already on its way.
    const busy = ["job.pause", "job.resume", "job.stop"].some((id) => this.commands.pending(id));
    const paused = status === "paused";
    const calibrating = isCalibrating(printer);
    const more = options.more && !calibrating;
    return html`<div class="job-controls">
        ${paused
          ? actionPill({
              label: "Resume", icon: "mdi:play", emphasis: "primary",
              hasPopup: printer.helper?.error ? "dialog" : undefined,
              pending: this.commands.pending("job.resume"), pendingLabel: "Resuming…",
              disabled: busy || !usable(controls.resume) || onFire(printer),
              onClick: (event?: Event) => this.resume(event),
            })
          : actionPill({
              label: "Pause", icon: "mdi:pause", hasPopup: "dialog",
              pending: this.commands.pending("job.pause"), pendingLabel: "Pausing…",
              disabled: busy || !usable(controls.pause),
              onClick: (event?: Event) => this.confirmJob("pause", event),
            })}
        ${actionPill({
          label: "Stop", icon: "mdi:stop", emphasis: "destructive", hasPopup: "dialog",
          ariaLabel: calibrating ? "Stop calibration" : "Stop print",
          pending: this.commands.pending("job.stop"), pendingLabel: "Stopping…",
          disabled: this.commands.pending("job.stop") || !usable(controls.stop),
          onClick: (event?: Event) => this.confirmJob("stop", event),
        })}
        ${more && controls.speed
          ? actionPill({
              label: usable(controls.speed) ? humanize(controls.speed.state) : "Speed",
              ariaLabel: usable(controls.speed) ? `Print speed: ${humanize(controls.speed.state)}` : "Print speed",
              icon: "mdi:speedometer", hasPopup: "dialog",
              pending: this.commands.pending("job.speed"), pendingLabel: "Changing…",
              disabled: !usable(controls.speed),
              onClick: (event?: Event) => this.context.open("speed", event?.currentTarget as HTMLElement | undefined),
            })
          : nothing}
        ${more && canSkip(printer)
          ? actionPill({
              label: "Skip objects", icon: "mdi:layers-remove", hasPopup: "dialog",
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

  /** While the printer reports an error, Resume is one more answer to it and asks like one. */
  private resume(event?: Event): void {
    const printer = this.context.printer();
    const command = printer && jobCommand(printer, "resume");
    if (!printer || !command) return;
    const error = printer.helper?.error;
    const question = error && answerQuestion(error,
      error.answers.find(({ action }) => action === "resume") ?? { action: "resume", atPrinter: true });
    if (!question) {
      void this.commands.send(command);
      return;
    }
    this.confirm({
      ...question, action: "Resume", icon: "mdi:play",
      command: { ...command, allowed: (now) => now.helper?.error?.code === error.code && command.allowed(now) },
    }, event?.currentTarget as HTMLElement | undefined);
  }

  private confirmJob(action: "pause" | "stop", event?: Event): void {
    const printer = this.context.printer();
    const command = printer && jobCommand(printer, action);
    if (!printer || !command) return;
    const opener = event?.currentTarget as HTMLElement | undefined;
    if (isCalibrating(printer)) {
      this.confirm(action === "stop"
        ? {
            title: "Stop calibration?",
            body: "The calibration ends unfinished. You can start it again.",
            action: "Stop calibration", icon: "mdi:stop", destructive: true, command: { ...command, label: "Stop calibration" },
          }
        : {
            title: "Pause calibration?",
            body: "The calibration waits until you resume it.",
            action: "Pause calibration", icon: "mdi:pause", command,
          }, opener);
      return;
    }
    const title = available(printer.task) && this.context.printTitle(printer.task!.state, parseTime(printer.start?.state));
    const task = title ? `“${title}”` : "The current print";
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
        }, opener);
  }

  // Views -------------------------------------------------------------------

  view(page: ControlPage): PanelView {
    const printer = this.context.printer();
    if (!printer) {
      return {
        title: page === "control" ? "Control" : "Printer",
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
      case "device":
        return { title: "Fans, sound and camera", content: this.deviceContent(printer) };
      case "calibrate":
        return this.calibrateView(printer);
      default:
        return { title: "Control", content: this.controlContent(printer), wide: true };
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
    const commands = [confirmation.command, ...(confirmation.more ?? [])];
    const allowed = commands.every((command) => command.allowed(printer));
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
            for (const command of commands) void this.commands.send(command);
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
        icon: outcome.tone === "neutral" ? UI_ICONS.details : undefined,
        action: { label: "Dismiss", onClick: () => this.commands.dismiss(id) },
      }))}
    </div>`;
  }

  private section(title: string, content: unknown[]): TemplateResult | typeof nothing {
    const visible = content.filter((item) => item !== nothing);
    return visible.length
      ? html`<section class="family-surface family-group"><h3>${title}</h3>${visible}</section>`
      : nothing;
  }

  /** One of the printer's own few options. A press sends it at once, so an arrow key only moves the focus. */
  private choiceRow(
    label: string,
    icon: string,
    entity: HassEntity,
    id: string,
    pick: (option: string) => PrinterCommand | null,
    name = label,
  ): TemplateResult {
    return controlRow({
      label,
      icon,
      className: "choice-row",
      control: segmentedControl({
        label: name,
        value: entity.state,
        activation: "manual",
        className: "pill-choice",
        pending: this.commands.pending(id) && this.pressed,
        disabled: !usable(entity),
        options: options(entity).map((option) => ({ value: option, label: humanize(option) })),
        onChange: (option) => {
          this.pressed = option;
          void this.commands.send(pick(option));
        },
      }),
    });
  }

  // Control page ------------------------------------------------------------

  private controlContent(printer: PrinterEntities): TemplateResult {
    const ready = controlState(printer) === "ready";
    const { lights, switches, fans } = printer.controls;
    const starting = this.commands.pending("calibrate");
    const pages = [
      ...(ready || lights.length || switches.length || fans.length
        ? [{ label: "Fans, sound and camera", icon: ICONS.fan, onClick: (event: Event) => this.openPage("device", event) }]
        : []),
      ...(ready && CALIBRATIONS.some((name) => supports(printer, `calibrate_${name}`))
        ? [{
            label: "Calibrate", icon: "mdi:tune-vertical", pending: starting, secondary: starting ? "Starting…" : undefined,
            onClick: (event: Event) => {
              this.clearCalibration();
              this.openPage("calibrate", event);
            },
          }]
        : []),
    ];
    const reason = ready && printer.helper ? helperReason(printer.helper) : null;
    return html`<div class="modal-content family-tile-group">
      ${offNotice(printer)}
      ${reason ? notice({ title: "Some commands are off", message: reason, tone: "warning" }) : nothing}
      ${this.filamentQuestion()}
      ${ready
        ? html`<div class="control-tiles">
            ${this.heatSection(printer)} ${printer.deviceId ? this.motionSection(printer) : nothing}
          </div>`
        : nothing}
      ${pages.length ? navigationTiles({ label: "More control", items: pages }) : nothing}
      ${this.feedback("calibrate")}
    </div>`;
  }

  private openPage(page: ControlPage, event: Event): void {
    this.context.open(page, event.currentTarget as HTMLElement);
  }

  private speedView(printer: PrinterEntities): PanelView {
    const { speed } = printer.controls;
    return {
      title: "Print speed",
      content: html`<div class="modal-content family-tile-group">
        ${usable(speed) && controlState(printer) === "ready"
          ? html`<div class="family-tile-grid" role="group" aria-label="Print speed">
                ${options(speed).map((option) => this.speedTile(printer, speed, option))}
              </div>
              <p class="family-hint">100% is the speed the print was sliced for. Faster is louder and can look rougher.</p>`
          : notice({ message: "Speed can be changed while the printer is printing.", tone: "neutral", icon: "mdi:speedometer" })}
        ${this.feedback("job")}
      </div>`,
    };
  }

  private speedTile(printer: PrinterEntities, speed: HassEntity, option: string): TemplateResult {
    const [note, icon] = SPEEDS[option] ?? ["", "mdi:speedometer"];
    const label = humanize(option);
    const busy = this.commands.pending("job.speed");
    return actionTile({
      label, icon, state: note, tone: "active", ariaLabel: `${label} ${note}`.trim(), title: `${label} ${note}`.trim(),
      pressed: speed.state === option,
      pending: busy && this.pressed === option, pendingLabel: "Changing…",
      disabled: busy,
      onClick: () => {
        if (speed.state === option) return;
        this.pressed = option;
        void this.commands.send(optionCommand("job.speed", `${label} speed`, "speed", option, printer));
      },
    });
  }

  // Heat --------------------------------------------------------------------

  private degrees(value: number | null, unit: string): string {
    return `${formatNumber(value, 0, this.context.format())} ${unit}`;
  }

  /** The drafts that would change something. */
  private heatChanges(rows: readonly Heater[]): Map<Zone, number> {
    return new Map(rows.flatMap((row) => {
      const draft = this.heat.get(row.zone);
      return draft === undefined || draft === row.target ? [] : [[row.zone, draft] as const];
    }));
  }

  private heatSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const rows = heaters(printer);
    if (!rows.length) return nothing;
    const changes = this.heatChanges(rows);
    const sending = this.commands.pending("temperature");
    const on = allOff(rows);
    const nozzle = rows.find(({ key, selected }) => key === "nozzleTarget" && selected);
    const shown = ({ zone, target }: Heater) => this.heat.get(zone) ?? target;
    const fire = rows.some(({ zone, off }) => (changes.get(zone) ?? off) > off) ? fireReason(printer) : null;
    return html`<section class="family-surface family-group" aria-labelledby="heat-heading">
      <div class="group-head">
        <h3 id="heat-heading">Heat</h3>
        ${on.size
          ? actionPill({
              label: "All off", ariaLabel: "Turn all heating off", hasPopup: "dialog", disabled: sending,
              onClick: (event?: Event) => this.setHeat(on, event, true),
            })
          : nothing}
      </div>
      ${nozzle
        ? html`<div class="heat-presets" role="group" aria-label="Fill in temperatures">
            ${HEAT_PRESETS.map((preset) => {
              const targets = presetTargets(rows, preset);
              return togglePill({
                label: preset.name,
                ariaLabel: `${preset.name}: fill in ${rows.filter(({ zone }) => targets.has(zone)).map((row) =>
                  `${row.label.toLowerCase()} ${this.target(row, targets.get(row.zone)!)}`).join(", ")}`,
                pressed: rows.every((row) => !targets.has(row.zone) || targets.get(row.zone) === shown(row)),
                disabled: sending,
                onClick: () => {
                  for (const [zone, value] of targets) this.heat.set(zone, value);
                  this.host.requestUpdate();
                },
              });
            })}
          </div>`
        : nothing}
      ${rows.map((row) => this.heatRow(row, sending))}
      ${nozzle && nozzle.zone !== "nozzle" && !nozzle.feature
        ? html`<p class="family-hint">Only the active nozzle can be set, now the ${nozzle.label.toLowerCase()}.</p>`
        : nothing}
      ${changes.size
        ? html`<div class="heat-set">
            <p class="family-hint">${fire ?? "Not sent to the printer yet."}</p>
            ${actionPill({
              label: "Set", primary: true, pending: sending, pendingLabel: "Setting…", disabled: !!fire,
              ariaLabel: `Set ${rows.filter(({ zone }) => changes.has(zone)).map((row) =>
                `${row.label.toLowerCase()} to ${this.target(row, changes.get(row.zone)!)}`).join(", ")}`,
              onClick: (event?: Event) => this.setHeat(changes, event),
            })}
          </div>`
        : nothing}
      ${this.feedback("temperature")}
    </section>`;
  }

  private target({ off, unit }: Heater, value: number): string {
    return value <= off ? "off" : this.degrees(value, unit);
  }

  private heatRow(row: Heater, sending: boolean): TemplateResult {
    const { zone, label, current, target, off, unit, max } = row;
    const draft = this.heat.get(zone);
    const value = draft ?? target ?? off;
    const setDraft = (next: number) => {
      this.heat.set(zone, next);
      this.host.requestUpdate();
    };
    const now = entityNumber(current);
    const heating = target !== null && target > off;
    const state = target === null ? "target unavailable"
      : value !== target ? `target ${this.target(row, target)}`
        : heating && now !== null && now < target - 3 ? "heating" : "";
    // "Off" stands where the number would, but not under the cursor.
    const isOff = value <= off && this.typing !== zone;
    return controlRow({
      label,
      icon: HEAT_ICONS[row.key],
      on: heating,
      activeTone: "heat",
      secondary: `${now === null ? "Temperature unavailable" : `Now ${this.degrees(now, unitOf(current) || "°C")}`}${state ? `, ${state}` : ""}`,
      className: "heat-row",
      control: valueStepper({
        label: `${label} target`,
        value: String(value),
        unit: isOff ? "Off" : unit,
        className: isOff ? "off" : "",
        canDecrease: value > off,
        canIncrease: value < max,
        disabled: target === null,
        pending: sending && this.heatSent.has(zone),
        onStep: (direction) => setDraft(heatStep(row, value, direction)),
        field: {
          value: isOff ? undefined : value, min: off, max, step: 1,
          // Typing is not limited: the first digit of 392 is below the minimum in °F.
          onInput: (next) => {
            this.typing = zone;
            setDraft(next);
          },
          onChange: (next) => {
            this.typing = undefined;
            setDraft(heatWithin(row, next));
          },
        },
      }),
    });
  }

  private setHeat(wanted: HeatChanges, event?: Event, everything = false): void {
    const printer = this.context.printer();
    if (!printer) return;
    const changes = new Map(wanted);
    const [command, ...more] = heatCommands(printer, changes);
    if (!command) return;
    const onSend = () => {
      if (everything) this.heat.clear();
      this.heatSent.clear();
      // Shown while the command runs. A cancelled question leaves the fields alone.
      for (const row of heaters(printer)) {
        if (!changes.has(row.zone)) continue;
        const value = heatWithin(row, changes.get(row.zone)!);
        this.heat.set(row.zone, value);
        this.heatSent.set(row.zone, value);
      }
      this.typing = undefined;
    };
    const question = heatQuestion(printer, changes, everything);
    if (question) {
      this.confirm({ ...question, command, more, onSend }, event?.currentTarget as HTMLElement | undefined);
      return;
    }
    onSend();
    for (const item of [command, ...more]) void this.commands.send(item);
  }

  // Fans, sound and camera --------------------------------------------------

  private deviceContent(printer: PrinterEntities): TemplateResult {
    const ready = controlState(printer) === "ready";
    const { lights, switches } = printer.controls;
    const devices = [
      ...lights.map((item) => ({ kind: "lights" as const, item })),
      ...switches.map((item) => ({ kind: "switches" as const, item })),
    ];
    // Without a reported state there is nothing to switch over: such a device has a button for each.
    const silent = ({ item: { entity } }: { item: NamedEntity }) => usable(entity) && entity.state !== "on" && entity.state !== "off";
    const tiles = [
      ...devices.filter((device) => !silent(device)).map(({ kind, item }) => this.deviceTile(kind, item)),
      ...(ready ? this.machineTiles(printer) : []),
    ];
    return html`<div class="modal-content family-tile-group">
      ${offNotice(printer)}
      ${tiles.length ? html`<div class="family-tile-grid">${tiles}</div>` : nothing}
      ${devices.some(silent)
        ? html`<section class="family-surface family-group" aria-label="Without a reported state">
            ${devices.filter(silent).map(({ kind, item }) => this.silentRow(kind, item))}
          </section>`
        : nothing}
      ${this.feedback("device", "machine")}
      ${ready ? html`${this.airSection(printer)} ${this.cameraSection(printer)}` : nothing}
    </div>`;
  }

  private airSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const { airduct, fans } = printer.controls;
    return this.section("Fans and air", [
      ...fans.map((fan) => this.fanRow(fan)),
      !airduct ? nothing : usable(airduct)
        ? this.choiceRow("Air path", "mdi:weather-windy", airduct, "air.duct",
            (option) => optionCommand("air.duct", `Air path ${option}`, "airduct", option, printer))
        : controlRow({
            label: "Air path", icon: "mdi:weather-windy", secondary: "The printer controls the air path in this mode.", control: nothing,
          }),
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
    return html`<div @pointerup=${release} @pointercancel=${release} @focusout=${release}>
      ${rangeControl({
        label: fan.label,
        icon: ICONS.fan,
        on: !!value && usable(fan.entity),
        activeTone: "active",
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
      })}
    </div>`;
  }

  private deviceIcon(kind: "lights" | "switches", { key }: NamedEntity): string {
    return DEVICE_ICONS[key] ?? (kind === "lights" ? ICONS.light : "mdi:toggle-switch-outline");
  }

  private deviceTile(kind: "lights" | "switches", item: NamedEntity): TemplateResult {
    const { entity, label } = item;
    const on = entity.state === "on";
    return actionTile({
      label, icon: this.deviceIcon(kind, item), pressed: on, unavailable: !usable(entity),
      pending: this.commands.pending(`device.${item.key}`), pendingLabel: "Updating…",
      title: `Turn ${label.toLowerCase()} ${on ? "off" : "on"}`,
      onClick: () => void this.commands.send(toggleCommand(kind, item, !on)),
    });
  }

  private silentRow(kind: "lights" | "switches", item: NamedEntity): TemplateResult {
    const { label } = item;
    const id = `device.${item.key}`;
    const pending = this.commands.pending(id);
    return controlRow({
      label,
      icon: this.deviceIcon(kind, item),
      secondary: "The printer does not report its state",
      control: html`${[true, false].map((on) => actionPill({
        label: on ? "On" : "Off", ariaLabel: `Turn ${on ? "on" : "off"} ${label.toLowerCase()}`,
        pending: pending && this.pressed === `${id} ${on}`, disabled: pending,
        onClick: () => {
          this.pressed = `${id} ${on}`;
          void this.commands.send(toggleCommand(kind, item, on));
        },
      }))}`,
    });
  }

  private cameraSection(printer: PrinterEntities): TemplateResult | typeof nothing {
    const { liveView, snapshotInterval } = printer.controls;
    return this.section("Camera", [
      usable(liveView)
        ? this.choiceRow("Live view", ICONS.camera, liveView, "camera.live",
            (option) => optionCommand("camera.live", "Live view", "liveView", option, printer), "Live view camera")
        : nothing,
      snapshotInterval ? this.snapshotRow(printer, snapshotInterval) : nothing,
      this.feedback("camera"),
    ]);
  }

  private snapshotRow(printer: PrinterEntities, entity: HassEntity): TemplateResult {
    const current = entityNumber(entity) ?? 0;
    const { min, max } = targetBounds(entity);
    const value = this.snapshotDraft ?? current;
    const pending = this.commands.pending("camera.snapshot");
    const draftTo = (next: number) => {
      this.snapshotDraft = next;
      this.host.requestUpdate();
    };
    const setDraft = (next: number) => draftTo(wholeWithin(next, min, max));
    return controlRow({
      label: "Print snapshots",
      icon: "mdi:camera-timer",
      secondary: current ? `Every ${formatDuration(current * 1000)} while printing` : "Off. Set the seconds between pictures.",
      className: "snapshot-row",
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
            numberCommand("camera.snapshot", "Print snapshot interval", "snapshotInterval", wholeWithin(value, min, max), printer)),
        })}`,
    });
  }

  // Move --------------------------------------------------------------------

  private motionSection(printer: PrinterEntities): TemplateResult {
    const allowed = canMove(printer);
    const busy = this.commands.pending("move");
    const reason = idleReason(printer);
    // A1-type printers move the head in Z; the others move the bed.
    const vertical = /^A\d/i.test(printer.model) ? "nozzle" : "bed";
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
    const extrude = canExtrude(printer);
    const side = printer.activeNozzle?.state;
    const active = side === "left" || side === "right" ? `the ${side} nozzle` : "the nozzle";
    return html`<section class="family-surface family-group" aria-labelledby="move-heading">
      <div class="group-head">
        <h3 id="move-heading">Move</h3>
        ${segmentedControl({
          label: "Movement step", value: String(this.jogStep), disabled: !allowed, className: "pill-choice jog-step",
          options: JOG_STEPS.map((step, index) => ({
            value: String(step), label: index === JOG_STEPS.length - 1 ? `${step} mm` : String(step),
          })),
          onChange: (value) => {
            this.jogStep = Number(value);
            this.host.requestUpdate();
          },
        })}
      </div>
      ${reason ? html`<p class="family-hint">${reason}</p>` : nothing}
      <div class="jog">
        <div class="jog-pad">
          ${jog("Y", 1, "Move back", "mdi:chevron-up", "back")}
          ${jog("X", -1, "Move left", "mdi:chevron-left", "left")}
          <button
            type="button" class="jog-button home" style="grid-area:home" data-jog="home" aria-label="Home all axes" title="Home all axes"
            aria-haspopup="dialog" ?disabled=${!allowed || busy}
            @click=${() => this.confirmHome(printer)}
          ><ha-icon icon="mdi:home-outline" aria-hidden="true"></ha-icon></button>
          ${jog("X", 1, "Move right", "mdi:chevron-right", "right")}
          ${jog("Y", -1, "Move forward", "mdi:chevron-down", "front")}
        </div>
        <div class="jog-z" role="group" aria-label=${`Move ${vertical} up or down`}>
          ${jog("Z", -1, `Move ${vertical} up`, "mdi:chevron-up", "up")}
          <span>${humanize(vertical)}${zStep < this.jogStep ? html`<small>${zStep} mm at most</small>` : nothing}</span>
          ${jog("Z", 1, `Move ${vertical} down`, "mdi:chevron-down", "down")}
        </div>
      </div>
      ${allowed ? html`<p class="family-hint">Home first if the printer was switched off.</p>` : nothing}
      <div class="control-part">
        ${this.nozzleChoice(printer, side)}
        <div class="equal-actions">
          ${([["Extrude", "Push filament", ICONS.load], ["Retract", "Pull back", ICONS.unload]] as const).map(([type, label, icon]) => actionPill({
            label, icon, title: `${label}: 10 mm through ${active}`,
            pending: this.commands.pending(`move.${type.toLowerCase()}`), pendingLabel: "Sending…",
            disabled: !extrude || busy,
            onClick: () => void this.commands.send(extrudeCommand(printer, type)),
          }))}
        </div>
        <p class="family-hint">${extrude || !allowed ? `10 mm through ${active}.`
          : `Heat ${active} to ${MIN_EXTRUDE_TEMPERATURE} °C or more to move filament.`}</p>
      </div>
      ${this.feedback("move")}
    </section>`;
  }

  /** Two nozzles, one press: the other one takes over. */
  private nozzleChoice(printer: PrinterEntities, side: string | undefined): TemplateResult | typeof nothing {
    if (!supports(printer, "select_nozzle") || !printer.leftNozzle || !printer.rightNozzle) return nothing;
    const pending = (["left", "right"] as const).find((item) => this.commands.pending(`move.nozzle_${item}`));
    return controlRow({
      label: "Nozzle in use",
      icon: ICONS.print,
      control: segmentedControl({
        label: "Nozzle in use", value: side as Side, pending, activation: "manual", className: "pill-choice",
        disabled: !canSelectNozzle(printer) || (!pending && this.commands.pending("move")),
        options: [{ value: "left", label: "Left" }, { value: "right", label: "Right" }],
        onChange: (next) => void this.commands.send(selectNozzleCommand(printer, next)),
      }),
    });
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

  private machineTiles(printer: PrinterEntities): TemplateResult[] {
    const { beep, silence, alarm, refresh } = printer.controls;
    const tile = (action: "beep" | "silence" | "alarm" | "refresh", label: string, icon: string, entity: HassEntity | null, ask?: () => void) =>
      entity
        ? [actionTile({
            label, icon, title: label, hasPopup: ask && "dialog", disabled: !usable(entity),
            pending: this.commands.pending(`machine.${action}`), pendingLabel: "Sending…",
            onClick: ask ?? (() => void this.commands.send(machineCommand(printer, action))),
          })]
        : [];
    return [
      ...tile("beep", "Beep", "mdi:bullhorn-outline", beep),
      ...tile("alarm", "Fire alarm sound", "mdi:alarm-light-outline", alarm, () => {
        const command = machineCommand(printer, "alarm");
        if (command) this.confirm({
          title: "Play the fire alarm sound?",
          body: "The printer sounds its loud fire alarm until you choose Silence. It does not detect or report a fire.",
          action: "Play alarm", icon: "mdi:alarm-light-outline", command,
        });
      }),
      ...tile("silence", "Silence", "mdi:volume-off", silence),
      ...tile("refresh", "Refresh data", "mdi:refresh", refresh),
    ];
  }

  // Calibrate ---------------------------------------------------------------

  private clearCalibration(): void {
    this.calibrations.clear();
    this.plateIsEmpty = false;
  }

  private calibrateView(printer: PrinterEntities): PanelView {
    const offered = CALIBRATIONS.filter((name) => supports(printer, `calibrate_${name}`));
    const loaded = filamentInNozzle(printer);
    const blocked = (name: Calibration) => name === "high_temperature_bed" && loaded;
    const chosen = offered.filter((name) => this.calibrations.has(name) && !blocked(name));
    const command = calibrateCommand(printer, chosen, this.plateIsEmpty);
    const waiting = (printer.helper && helperReason(printer.helper)) ?? idleReason(printer);
    const missing = waiting ?? (!chosen.length ? "Choose what to calibrate."
      : !this.plateIsEmpty ? "Look at the plate, then tick the box." : null);
    return {
      title: "Calibrate",
      equalFooter: true,
      content: html`<div class="modal-content family-tile-group">
        ${waiting ? notice({ message: waiting, tone: "warning" }) : nothing}
        <section class="family-surface family-group" role="group" aria-label="What to calibrate">
          ${offered.map((name) => {
            const [label, purpose, icon] = CALIBRATION_TEXTS[name];
            return checkRow({
              label, icon, checked: chosen.includes(name), disabled: !!waiting || blocked(name),
              note: blocked(name) ? "Unload the filament from both nozzles first." : purpose,
              onChange: (on) => {
                if (on) this.calibrations.add(name);
                else this.calibrations.delete(name);
                this.host.requestUpdate();
              },
            });
          })}
        </section>
        <section class="family-surface family-group">
          ${checkRow({
            label: "The build plate is in place and empty", icon: ICONS.plate, checked: this.plateIsEmpty, disabled: !!waiting,
            note: "The printer does not look. Anything left on the plate can damage it.",
            onChange: (on) => {
              this.plateIsEmpty = on;
              this.host.requestUpdate();
            },
          })}
        </section>
        <p class="family-hint">The printer runs this as a job: it moves and heats, and cannot print until it is done. Stop is on the main view.</p>
        ${missing && !waiting ? html`<p class="family-hint" role="status">${missing}</p>` : nothing}
      </div>`,
      footer: html`${actionPill({ label: "Cancel", onClick: () => this.leave() })}
        ${actionPill({
          label: "Start", ariaLabel: "Start calibration", primary: true, disabled: !!missing || !command?.allowed(printer),
          onClick: () => {
            this.leave();
            this.clearCalibration();
            void this.commands.send(command);
          },
        })}`,
    };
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
      content: html`<div class="modal-content family-tile-group">
        ${allowed ? nothing : notice({ message: "Objects can be skipped while a print with several objects is running.", tone: "warning" })}
        <section class="family-surface family-group" role="group" aria-label="Objects">
          ${objects.map((object) => {
            const checked = object.skipped || this.skipIds.has(object.id);
            return checkRow({
              label: object.name, icon: "mdi:cube-outline", note: object.skipped ? "Already skipped" : `ID ${object.id}`,
              checked, disabled: !allowed || object.skipped || (!checked && last),
              onChange: (on) => {
                if (on) this.skipIds.add(object.id);
                else this.skipIds.delete(object.id);
                this.host.requestUpdate();
              },
            });
          })}
        </section>
        <p class="family-hint">Choose the objects to leave unfinished. At least one must remain; to give up all of them, stop the print.</p>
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
