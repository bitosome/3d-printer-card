import { css } from "lit";

/** What the dialog pages are made of: groups of rows, hints, footers; and the print preview. */
export const dialogSheet = css`
  /* Image preview ------------------------------------------------------- */
  .preview-dialog {
    display: grid;
    gap: 10px;
    min-width: 0;
  }
  .preview-large {
    display: block;
    width: 100%;
    height: auto;
    max-height: 70vh;
    object-fit: contain;
    border-radius: 12px;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 4%,
      transparent
    );
  }
  .preview-caption {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: 11.5px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  /* Dialog -------------------------------------------------------------- */
  .family-dialog-body {
    container-type: inline-size;
  }
  .modal-content {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .tile-section { display: grid; gap: 8px; min-width: 0; }
  /* "Unavailable" and the like: said quietly, in the place of a number. */
  .in-words .family-device-value {
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .group {
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .group h3 {
    margin: 0 0 10px;
    font-size: 12.5px;
    font-weight: 650;
    line-height: 1.3;
  }
  .rows {
    display: grid;
    gap: 0;
  }
  .data-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    min-height: 44px;
    padding: 7px 0;
    border-bottom: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font-size: 12px;
    line-height: 1.45;
  }
  .data-row:last-child {
    border-bottom: 0;
  }
  .data-row span {
    color: var(--secondary-text-color);
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .data-row b {
    /* At the end of the row, also where an arrow follows. */
    margin-inline-start: auto;
    text-align: end;
    font-weight: 550;
    max-width: 62%;
    overflow-wrap: anywhere;
    font-variant-numeric: tabular-nums;
  }
  .data-row ha-icon {
    width: 16px;
    height: 16px;
    --mdc-icon-size: 16px;
    flex: 0 0 16px;
    color: var(--secondary-text-color);
    opacity: 0.6;
  }
  .problem-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-height: 48px;
    padding: 4px 0;
    color: inherit;
    background: transparent;
    font-size: 14px;
    line-height: 1.4;
    text-align: start;
    text-decoration: none;
  }
  .problem-copy { display: grid; flex: 1; gap: 1px; min-width: 0; overflow-wrap: anywhere; }
  .problem-copy small { color: var(--secondary-text-color); font-size: 12px; }
  .problem-row > ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
    color: var(--secondary-text-color);
  }
  .hint {
    margin: 0;
    padding: 0 6px;
    font-size: 11.5px;
    line-height: 1.6;
    color: var(--secondary-text-color);
  }
  .hint strong {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  .dialog-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    flex-wrap: wrap;
  }
  .dialog-footer small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
  }
  .family-dialog-header h2 {
    overflow-wrap: anywhere;
  }
  .family-dialog-header h2:focus,
  .family-dialog-header h2:focus-visible {
    outline: none;
  }
  .group.collapsible {
    padding: 0;
  }
  .group.collapsible > summary {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 8px 12px;
    list-style: none;
    cursor: pointer;
  }
  .group.collapsible > summary::-webkit-details-marker {
    display: none;
  }
  .fold-copy { display: grid; flex: 1; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
  .fold-copy h3 { margin: 0; font-size: 14px; font-weight: 600; }
  .fold-copy small { color: var(--secondary-text-color); font-size: 12px; line-height: 1.4; }
  .group.collapsible > summary > ha-icon {
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
    transition: transform 0.2s ease;
  }
  .group.collapsible[open] > summary {
    border-bottom: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .group.collapsible[open] > summary > ha-icon {
    transform: rotate(180deg);
  }
  .group.collapsible > .rows {
    padding: 0 12px 8px;
  }

  @container (min-width: 600px) {
    .rows { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px; }
    .rows > .data-row:nth-last-child(2):nth-child(odd) { border-bottom: 0; }
    .rows > .problem-row { grid-column: 1 / -1; }
  }
  @container (max-width: 340px) {
    .modal-content {
      --family-row-disc-size: 32px;
      --family-row-icon-size: 18px;
    }
    .data-row b {
      max-width: 55%;
    }
  }
`;
