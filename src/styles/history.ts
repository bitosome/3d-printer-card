import { css } from "lit";

/** The 24 h power chart's launcher and the print history page. */
export const historySheet = css`
  /* Chart --------------------------------------------------------------- */
  /* The shared chart frame draws the panel; it stays above the hero glow. */
  .chart-panel {
    z-index: 1;
  }
  /* The history launcher sits in the frame's title slot. The shared head wraps
     the readout onto its own row on a narrow card and never clips the focus
     ring; only the launcher's own title stays on one line. */
  .chart-title {
    white-space: nowrap;
  }
  .chart-head {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 44px;
    padding: 2px 4px 4px 0;
    border-radius: 8px;
    background: transparent;
    text-align: start;
  }
  .chart-head:focus-visible {
    outline-offset: -3px;
  }
  .chart-head-copy {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .chart-sub {
    font-size: 11px;
    font-weight: 400;
    color: var(--secondary-text-color);
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .chart-head > ha-icon {
    color: var(--secondary-text-color);
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    flex: 0 0 20px;
  }

  /* Print history page -------------------------------------------------- */
  .history-list {
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  .print-record {
    border-radius: var(--tile-border-radius, 12px);
    overflow: hidden;
  }
  /* In progress is blue, as on the main view. */
  .print-record [data-tone="accent"] { --family-tone: var(--family-active); }
  .print-record summary {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 8px 12px;
    cursor: pointer;
    list-style: none;
  }
  .print-record summary::-webkit-details-marker {
    display: none;
  }
  .record-chevron {
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    flex: 0 0 20px;
    color: var(--secondary-text-color);
    transition: transform 0.2s ease;
  }
  .print-record[open] .record-chevron {
    transform: rotate(180deg);
  }
  .record-copy,
  .record-value {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .record-copy {
    flex: 1;
  }
  .record-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .record-copy small,
  .record-value small {
    font-size: 12px;
    line-height: 1.4;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .record-value {
    text-align: end;
    flex: 0 0 auto;
  }
  .record-value strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
  }
  .record-details {
    display: grid;
    gap: 5px;
    padding: 0 12px 12px;
    border-top: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.5;
  }
  .record-details p {
    margin: 6px 0 0;
  }
  .record-details .warn {
    color: var(--family-warning-text);
  }
`;
