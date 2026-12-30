import { css } from "lit";

/** Pages and rows that command the printer: choices, confirmations, movement, form fields, skip list. */
export const controlSheet = css`
  .job-controls,
  .choice {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .job-controls > * { flex: 1 1 120px; }
  .feedback { display: grid; gap: 8px; }
  .feedback .family-notice { margin: 0; }
  .control-group { display: grid; gap: 14px; }
  .control-group h3 { margin: 0; }
  .control-block { display: grid; gap: 8px; min-width: 0; }
  .control-label { font-size: 14px; font-weight: 600; line-height: 1.35; }
  .control-hint {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .reading { white-space: nowrap; }
  .confirm-copy { display: grid; gap: 12px; }
  .confirm-copy p { margin: 0; font-size: 14px; line-height: 1.5; }
  .confirm-copy .family-notice { margin: 0; }
  .jog {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 16px 32px;
  }
  .jog-pad {
    display: grid;
    grid-template-areas: ". back ." "left home right" ". front .";
    grid-template-columns: repeat(3, 48px);
    gap: 6px;
  }
  .jog-z {
    display: grid;
    grid-template-areas: "up" "." "down";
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
  .jog-button[aria-disabled="true"], .jog-button:disabled { cursor: default; opacity: 0.45; }
  .target-row .family-control-end { justify-content: flex-end; }
  .jog-button:focus-visible,
  .form-field select:focus-visible,
  .form-field input:focus-visible,
  .skip-item input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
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
  .skip-list { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
  .skip-item {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    padding: 4px 8px;
    cursor: pointer;
  }
  .skip-item:has(input:disabled) { cursor: default; }
  .skip-item input { flex: none; width: 22px; height: 22px; margin: 0; accent-color: var(--primary-color); }
  .skip-item span { display: grid; min-width: 0; font-size: 14px; overflow-wrap: anywhere; }
  .skip-item small { color: var(--secondary-text-color); font-size: 12px; }
`;
