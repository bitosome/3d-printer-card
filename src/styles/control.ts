import { css } from "lit";

/** Pages and rows that command the printer: choices, confirmations, movement, form fields, skip list. */
export const controlSheet = css`
  .job-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .job-controls > * { flex: 1 1 120px; }
  .feedback { display: grid; gap: 8px; }
  .feedback .family-notice { margin: 0; }
  .control-group { display: grid; gap: 12px; padding: 12px; }
  .control-group h3 { margin: 0; }
  .control-hint {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .control-tiles { display: grid; gap: var(--tile-gap); min-width: 0; }
  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 32px;
  }
  /* The button keeps its size without making the heading line taller. */
  .group-head > .family-action { margin-block: -6px; }

  /* Rows with a disc that the library has no row for: a slider, a check box. */
  .fan-row,
  .check-row { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .fan-row + .fan-row { margin-top: -8px; }
  .fan-row > :last-child,
  .check-row > .check-copy { flex: 1; min-width: 0; }
  .check-row > input { width: 22px; height: 22px; }
  .check-copy { font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
  .check-copy small {
    margin-top: 2px;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
  }

  /* Heat ---------------------------------------------------------------- */
  .heat-presets,
  .equal-actions {
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: 8px;
  }
  .heat-presets .family-action,
  .equal-actions .family-action { justify-content: center; padding-inline: 8px; }
  /* The disc, the name and the stepper share one line, also on a phone. */
  .stepper-row { column-gap: 8px; }
  .stepper-row .family-control-copy { flex-basis: 76px; }
  .heat-row .family-stepper-field { min-width: 64px; }
  .heat-row .family-stepper-field input { width: 3.2ch; min-width: 0; }
  /* As wide as the number, so that number and unit are centred together. */
  @supports (field-sizing: content) {
    .family-stepper .family-stepper-field input { width: auto; min-width: 1ch; field-sizing: content; }
  }
  /* "Off" takes the place of the number; the field stays under it, for typing one. */
  .family-stepper.off .family-stepper-field { position: relative; align-items: center; min-height: 44px; }
  .family-stepper.off .family-stepper-field input { position: absolute; inset: 0; width: 100%; text-align: center; }
  .family-stepper.off .family-stepper-field span {
    color: var(--primary-text-color);
    font-size: 14px;
    font-weight: 650;
    pointer-events: none;
  }
  .heat-set {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .heat-set .family-action { flex: none; min-width: 96px; justify-content: center; }

  .choice-row .family-control-copy { flex-basis: 64px; }

  /* Move ---------------------------------------------------------------- */
  .pill-choice { --family-segmented-radius: 999px; }
  .jog-step { flex: 0 1 200px; }
  .jog-step .family-segment-label { white-space: nowrap; }
  .control-part {
    display: grid;
    gap: 12px;
    padding-top: 14px;
    border-top: 1px solid var(--divider-color);
  }
  .confirm-copy { display: grid; gap: 12px; }
  .confirm-copy p { margin: 0; font-size: 14px; line-height: 1.5; }
  .confirm-copy .family-notice { margin: 0; }
  .jog {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-evenly;
    gap: 16px;
  }
  /* Left and right are the printer's, in every language. */
  .jog-pad {
    direction: ltr;
    display: grid;
    grid-template-areas: ". back ." "left home right" ". front .";
    grid-template-columns: repeat(3, 48px);
    gap: 6px;
  }
  .jog-z {
    display: grid;
    grid-template-areas: "up" "." "down";
    grid-template-rows: 48px 48px 48px;
    align-items: center;
    justify-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
  }
  .jog-z small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
  }
  .jog-button {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: 0;
    border-radius: 14px;
    color: inherit;
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    cursor: pointer;
  }
  .jog-button.home { background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
  .jog-button[aria-disabled="true"], .jog-button:disabled { cursor: default; opacity: 0.45; }
  .snapshot-row .family-control-end { justify-content: flex-end; }
  .jog-button:focus-visible,
  .form-field select:focus-visible,
  .form-field input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .check-list { display: grid; gap: 4px; padding: 8px 12px; }
  .check-list .family-check { padding-block: 4px; }
  .check-list .family-check:has(input:disabled) .check-copy { color: var(--secondary-text-color); }
  .form-field { display: grid; gap: 6px; }
  .form-field label { font-size: 13px; font-weight: 600; }
  .form-field select,
  .form-field input {
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    padding: 0 12px;
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    color: var(--primary-text-color);
    background: var(--family-surface);
    font: inherit;
    font-size: 16px;
  }
  .form-field input[type="color"] { width: 72px; padding: 4px; cursor: pointer; }
  @container (min-width: 600px) {
    .control-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
  }
`;
