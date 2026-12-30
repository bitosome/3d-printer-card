import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  FamilyFlowController,
  actionPill,
  buildGlow,
  componentStyles,
  deviceTile,
  dialogStyles,
  familyStyles,
  glowStyles,
  notice,
  renderFamilyDialog,
  tileGlow,
  tileStyles,
} from "@bitosome/ha-card-ui";
import { errorText } from "./error-text.js";
import type { HomeAssistant, PrinterStatus } from "./types";

type Accessory = "printer" | "purifier" | "light";
const ACCESSORIES = ["printer", "light", "purifier"] as const;
type SwitchState = "on" | "off" | "unavailable";
interface Request {
  entityId: string;
  target: "on" | "off";
  acknowledged: boolean;
  timer?: ReturnType<typeof setTimeout>;
}

/** Optional external plugs and the chamber light, independent of whether the printer itself is online. */
@customElement("printer-accessory-controls")
export class PrinterAccessoryControls extends LitElement {
  static styles = [familyStyles, componentStyles, dialogStyles, glowStyles, tileStyles, css`
    :host { display: block; color: var(--primary-text-color); }
    :host([hidden]), :host(:not([configured])) { display: none; }
    .controls { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: var(--family-grid-gap); }
    /* No z-index here: a stacking context would lift this tile's glow over the next one. */
    .family-tile-wrap { min-width: 0; }
    .errors { display: grid; gap: 8px; }
    .errors:not(:empty) { margin-top: 8px; }
    .family-notice { margin: 0; }
    .family-dialog-body p { margin: 0; font-size: 14px; line-height: 1.5; }
    .family-dialog-body p + p { margin-top: 12px; }
  `];

  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) printerPowerEntity?: string;
  @property({ attribute: false }) airPurifierEntity?: string;
  @property({ attribute: false }) lightEntity?: string;
  /** Watts now, shown on the power tile while it is on. */
  @property({ attribute: false }) powerReading?: string;
  @property({ attribute: false }) printerStatus?: PrinterStatus;
  @property({ type: Boolean, reflect: true }) configured = false;
  @state() private pending: Partial<Record<Accessory, Request>> = {};
  @state() private errors: Partial<Record<Accessory, string>> = {};
  private confirmationEntity?: string;
  private flow = new FamilyFlowController<"power-off">(this, {
    onClose: () => { this.confirmationEntity = undefined; },
  });

  protected willUpdate(changed: PropertyValues): void {
    this.configured = ACCESSORIES.some((kind) => !!this.entityId(kind));
    for (const kind of ACCESSORIES) {
      const prop = kind === "printer" ? "printerPowerEntity" : kind === "light" ? "lightEntity" : "airPurifierEntity";
      if (changed.has(prop)) {
        this.clearRequest(kind);
        this.errors = { ...this.errors, [kind]: undefined };
        if (kind === "printer") this.flow.forceClose(false);
      }
      this.finishReportedRequest(kind);
    }
    // A different client already switched it off. Do not leave a stale destructive CTA.
    if (this.flow.active && this.switchState("printer") === "off") {
      this.flow.forceClose();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    for (const kind of ACCESSORIES) this.clearRequest(kind);
    this.confirmationEntity = undefined;
  }

  private entityId(kind: Accessory): string | undefined {
    const entity = kind === "printer" ? this.printerPowerEntity : kind === "light" ? this.lightEntity : this.airPurifierEntity;
    const pattern = kind === "light" ? /^light\.[a-z0-9_]+$/ : /^switch\.[a-z0-9_]+$/;
    return entity && pattern.test(entity) ? entity : undefined;
  }

  private switchState(kind: Accessory): SwitchState {
    const id = this.entityId(kind);
    const value = id ? this.hass?.states[id]?.state : undefined;
    return value === "on" || value === "off" ? value : "unavailable";
  }

  private label(kind: Accessory): string {
    return kind === "printer" ? "Printer power" : kind === "light" ? "Chamber light" : "Air purifier";
  }

  /** Three tiles share a phone's width; the full name stays in the spoken one. */
  private shortLabel(kind: Accessory): string {
    return kind === "printer" ? "Power" : kind === "light" ? "Light" : "Purifier";
  }

  private clearRequest(kind: Accessory): void {
    const pending = this.pending[kind];
    if (!pending) return;
    if (pending.timer) clearTimeout(pending.timer);
    this.pending = { ...this.pending, [kind]: undefined };
  }

  private finishReportedRequest(kind: Accessory): void {
    const request = this.pending[kind];
    if (request?.acknowledged && this.entityId(kind) === request.entityId &&
        this.switchState(kind) === request.target) {
      this.clearRequest(kind);
    }
  }

  private toggle(kind: Accessory, opener: HTMLElement): void {
    if (this.pending[kind] || !this.isConnected) return;
    const state = this.switchState(kind);
    if (state === "unavailable") return;
    this.errors = { ...this.errors, [kind]: undefined };
    if (kind === "printer" && state === "on") {
      this.confirmationEntity = this.entityId(kind);
      this.flow.open("power-off", opener);
      return;
    }
    void this.send(kind, state === "on" ? "off" : "on");
  }

  private confirmPowerOff = (): void => {
    // Never retarget a confirmation after a config change or toggle an already-off plug.
    if (!this.flow.active || !this.confirmationEntity ||
        this.confirmationEntity !== this.entityId("printer") ||
        this.switchState("printer") !== "on" || this.pending.printer) return;
    this.flow.forceClose();
    void this.send("printer", "off");
  };

  private async send(kind: Accessory, target: "on" | "off"): Promise<void> {
    const entityId = this.entityId(kind);
    const current = this.switchState(kind);
    if (!this.isConnected || !this.hass || !entityId || this.pending[kind] ||
        current === "unavailable" || current === target) return;
    const request: Request = { entityId, target, acknowledged: false };
    this.pending = { ...this.pending, [kind]: request };
    this.errors = { ...this.errors, [kind]: undefined };
    // Bound both a lost service response and a missing state update. Never retry automatically.
    request.timer = setTimeout(() => {
      if (this.pending[kind] !== request) return;
      this.clearRequest(kind);
      if (this.switchState(kind) !== target) {
        this.errors = { ...this.errors,
          [kind]: `${this.label(kind)}: Home Assistant has not confirmed the change. Check the switch before trying again.`,
        };
      }
    }, 15_000);
    try {
      await this.hass.callService(kind === "light" ? "light" : "switch", target === "on" ? "turn_on" : "turn_off", {
        entity_id: entityId,
      });
      if (!this.isConnected || this.pending[kind] !== request) return;
      request.acknowledged = true;
      this.finishReportedRequest(kind);
      this.requestUpdate();
    } catch (error) {
      if (!this.isConnected || this.pending[kind] !== request) return;
      this.clearRequest(kind);
      this.errors = { ...this.errors, [kind]: `${this.label(kind)}: ${errorText(error)}` };
    }
  }

  private renderControl(kind: Accessory) {
    if (!this.entityId(kind)) return nothing;
    if (kind === "purifier" && this.entityId(kind) === this.entityId("printer")) return nothing;
    const value = this.switchState(kind);
    const pending = this.pending[kind];
    const unavailable = value === "unavailable";
    const label = this.label(kind);
    const on = value === "on";
    const state = unavailable ? "Unavailable" : on ? "On" : "Off";
    const reading = kind === "printer" && on && this.powerReading ? `, ${this.powerReading}` : "";
    const action = unavailable ? `${label}: unavailable` :
      `${label}: ${state.toLowerCase()}${reading}. Turn ${on ? "off" : "on"}${kind === "printer" && on ? "; confirmation required" : ""}`;
    const glow = buildGlow(
      {
        weak: "color-mix(in srgb, var(--switch-on-color, #ffc107) 16%, transparent)",
        strong: "color-mix(in srgb, var(--switch-on-color, #ffc107) 30%, transparent)",
      },
      "static",
      on,
    );
    // On and off are said by the disc, the glow and aria-checked; only other states need a word.
    return html`<div class="family-tile-wrap">${tileGlow(glow)}<button
      class=${`family-device-face accessory ${on ? "on" : ""}`.trim()}
      type="button"
      data-accessory=${kind}
      role=${unavailable ? "button" : "switch"}
      aria-checked=${unavailable ? nothing : String(on)}
      aria-label=${action}
      aria-busy=${String(!!pending)}
      title=${action}
      ?disabled=${unavailable || !!pending}
      @click=${(event: Event) => this.toggle(kind, event.currentTarget as HTMLElement)}
    >
      ${deviceTile({
        name: this.shortLabel(kind),
        icon: kind === "printer" ? "mdi:power" : kind === "light" ? "mdi:lightbulb-outline" : "mdi:air-filter",
        on,
        state: pending ? "Updating…" : kind === "printer" && on ? this.powerReading : undefined,
        pending: !!pending,
        unavailable,
      })}
    </button><span class="family-visually-hidden" aria-live="polite">${label}: ${state}${pending ? ", updating" : ""}</span></div>`;
  }

  render() {
    if (!ACCESSORIES.some((kind) => this.entityId(kind))) return nothing;
    const activeJob = ["printing", "preparing", "paused"].includes(this.printerStatus || "");
    return html`
      <div class="controls">${ACCESSORIES.map((kind) => this.renderControl(kind))}</div>
      <div class="errors">${ACCESSORIES.map((kind) => this.errors[kind]
        ? notice({ message: this.errors[kind]!, tone: "error", action: {
          label: "Dismiss", onClick: () => { this.errors = { ...this.errors, [kind]: undefined }; },
        } }) : nothing)}</div>
      ${renderFamilyDialog(this.flow, {
        title: "Turn off printer?",
        footerLayout: "equal",
        ariaDescribedBy: "power-off-description",
        content: html`<p id="power-off-description">This cuts power to the printer.${activeJob
          ? " A print is in progress or paused and will be interrupted."
          : " Make sure printing and cooling have finished."}</p>
          ${this.switchState("printer") === "unavailable" ? html`<p>Printer power is unavailable. Wait for it to reconnect.</p>` : nothing}`,
        // Destructive: Cancel takes first focus so Enter cannot cut power.
        footer: html`${actionPill({ label: "Cancel", onClick: this.flow.close, initialFocus: true })}
          ${actionPill({ label: "Turn off printer", icon: "mdi:power", emphasis: "destructive",
            disabled: this.switchState("printer") !== "on" || !!this.pending.printer,
            onClick: this.confirmPowerOff })}`,
      })}
    `;
  }
}
