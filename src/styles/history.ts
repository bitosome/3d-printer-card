import { css } from "lit";

/** The 24 h power chart's launcher and the print history page. */
export const historySheet = css`
  /* Chart --------------------------------------------------------------- */
  /* The shared chart frame draws the panel; it stays above the glows around it, with the inset of the other groups. */
  .chart-panel {
    z-index: 1;
    padding: 8px 12px;
  }
  /* The history launcher sits in the frame's title slot. The shared head wraps
     the readout onto its own row on a narrow card and never clips the focus
     ring; only the launcher's own title stays on one line. */
  .chart-title {
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }
  .chart-head {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    padding: 0;
    border-radius: 8px;
    background: transparent;
    text-align: start;
  }
  .chart-head-copy {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .chart-sub {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  /* Print history page -------------------------------------------------- */
  .history-list {
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  /* In progress is blue, as on the main view. */
  .print-record [data-tone="accent"] { --family-tone: var(--family-active); }
  .print-record .family-row-trailing > * { display: block; font-size: 14px; line-height: 1.35; }
  .print-record .family-row-trailing > strong { font-weight: 600; }
  .print-record .family-row-trailing > small { color: var(--secondary-text-color); font-size: 12px; line-height: 1.5; }
  .print-record .family-hint { padding: 4px 0 0; }
`;
