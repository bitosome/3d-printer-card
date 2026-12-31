import { html, type TemplateResult } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { live } from "lit/directives/live.js";
import {
  GLOW_COLORS,
  UNAVAILABLE_TEXT,
  buildGlow,
  deviceTile,
  tileGlow,
  type DeviceTileTone,
  type MetricTileOptions,
  type Tone,
} from "@bitosome/ha-card-ui";

/** The disc at the start of a row that the library has no row for, such as a slider or a check box. */
export const rowDisc = (icon: string, tone: Tone = "neutral") => html`<span class="family-row-disc" data-tone=${tone}
  ><ha-icon .icon=${icon} aria-hidden="true"></ha-icon></span>`;

/** Something to tick: disc, name with a line about it, and the box where other rows have their control. */
export function checkRow(options: {
  icon: string;
  label: string;
  note?: unknown;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}): TemplateResult {
  return html`<label class="family-check check-row">
    ${rowDisc(options.icon)}<span class="check-copy">${options.label}${options.note ? html`<small>${options.note}</small>` : ""}</span>
    <input
      type="checkbox"
      .checked=${live(options.checked)}
      ?disabled=${options.disabled}
      @change=${(event: Event) => options.onChange((event.target as HTMLInputElement).checked)}
    />
  </label>`;
}

/** An action, a switch or one of a few choices, as a tile of `.family-tile-grid`. */
export function actionTile(options: {
  label: string;
  icon: string;
  /** For a switch or a choice: a lit disc, and said to a screen reader. */
  pressed?: boolean;
  tone?: DeviceTileTone;
  state?: string;
  /** The command is on its way: a second press is ignored and the focus stays. */
  pending?: boolean;
  pendingLabel?: string;
  disabled?: boolean;
  unavailable?: boolean;
  hasPopup?: "dialog";
  ariaLabel?: string;
  title?: string;
  onClick: (event: Event) => void;
}): TemplateResult {
  const { label, icon, pressed, tone = "on", pending, unavailable } = options;
  const on = !!pressed && !unavailable;
  return html`<div class="family-tile-wrap">
    ${tileGlow(buildGlow(GLOW_COLORS[tone], "static", on))}
    <button
      class="family-device-face ${on ? "on" : ""}"
      type="button"
      title=${options.title ?? label}
      aria-label=${ifDefined(options.ariaLabel)}
      aria-pressed=${ifDefined(pressed === undefined ? undefined : String(pressed))}
      aria-haspopup=${ifDefined(options.hasPopup)}
      aria-busy=${pending ? "true" : "false"}
      aria-disabled=${pending || options.disabled || unavailable ? "true" : "false"}
      ?disabled=${(!!options.disabled || !!unavailable) && !pending}
      @click=${(event: Event) => {
        if (!pending) options.onClick(event);
      }}
    >
      ${deviceTile({ name: label, icon, on, tone, pending, unavailable, state: pending ? options.pendingLabel : options.state })}
    </button>
  </div>`;
}

/**
 * A formatted reading for a tile: "14 W" with its unit apart. A missing one says so quietly, because
 * many printers lack some of the sensors.
 */
export function measured(text: string): Pick<MetricTileOptions, "value" | "unit" | "className"> {
  if (text === "—") return { value: UNAVAILABLE_TEXT, className: "in-words" };
  const [, value, unit] = /^(.*\d)\s(\D+)$/.exec(text) ?? [];
  return value ? { value, unit } : { value: text };
}
