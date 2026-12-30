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
  .dialog-intro {
    display: grid;
    justify-items: start;
    gap: 6px;
    padding: 0 4px;
  }
  .dialog-intro p {
    margin: 0;
    font-size: 12px;
    line-height: 1.6;
    color: var(--secondary-text-color);
  }
  .group {
    padding: 16px;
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
  a.data-row {
    box-sizing: border-box;
    text-decoration: none;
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
    justify-content: space-between;
    gap: 8px;
    min-height: 52px;
    padding: 0 16px;
    list-style: none;
    cursor: pointer;
  }
  .group.collapsible > summary::-webkit-details-marker {
    display: none;
  }
  .group.collapsible > summary h3 {
    margin: 0;
  }
  .group.collapsible > summary ha-icon {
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
  .group.collapsible[open] > summary ha-icon {
    transform: rotate(180deg);
  }
  .group.collapsible > .rows {
    padding: 0 16px 12px;
  }

  @container (max-width: 340px) {
    .data-row b {
      max-width: 55%;
    }
  }
`;
