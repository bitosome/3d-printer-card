import { html, nothing, type TemplateResult } from "lit";
import { live } from "lit/directives/live.js";
import {
  GLOW_COLORS,
  UNAVAILABLE_TEXT,
  buildGlow,
  metricTile,
  rowDisc,
  tileGlow,
  type MetricTileOptions,
} from "@bitosome/ha-card-ui";
import { swatchStyle } from "./model";

/** The colour of a spool as a disc, in a row unless `className` says otherwise. No colours: hatched, and dashed for an empty tray. */
export const swatch = (options: { colors: string[]; empty?: boolean; className?: string; mark?: unknown }): TemplateResult => html`<span
  class="tray-swatch ${options.className ?? "family-row-disc"} ${options.empty ? "empty" : options.colors.length ? "" : "none"}"
  style=${swatchStyle(options.empty ? [] : options.colors)}
  aria-hidden="true"
>${options.mark ?? nothing}</span>`;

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
    ${rowDisc({ icon: options.icon })}<span class="check-copy">${options.label}${options.note ? html`<small>${options.note}</small>` : ""}</span>
    <input
      type="checkbox"
      .checked=${live(options.checked)}
      ?disabled=${options.disabled}
      @change=${(event: Event) => options.onChange((event.target as HTMLInputElement).checked)}
    />
  </label>`;
}

/** A reading with the glow of what is at work. */
export function litTile(options: MetricTileOptions): TemplateResult {
  return html`<div class="family-tile-wrap">
    ${tileGlow(buildGlow(GLOW_COLORS[options.activeTone ?? "on"], "static", !!options.on))}${metricTile(options)}
  </div>`;
}

/**
 * A formatted reading for a tile: "14 W" with its unit apart, and a line about it. A missing one
 * says so quietly, because many printers lack some of the sensors.
 */
export function measured(text: string, note?: string): Pick<MetricTileOptions, "value" | "unit" | "note"> {
  if (text === "—") return { note: [UNAVAILABLE_TEXT, note].filter(Boolean).join(" · ") };
  const [, value, unit] = /^(.*\d)\s(\D+)$/.exec(text) ?? [];
  return value ? { value, unit, note } : { value: text, note };
}
