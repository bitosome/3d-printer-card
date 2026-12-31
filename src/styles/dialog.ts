import { css } from "lit";

/** What the dialog pages have beside the library's groups, facts and rows: what the printer complains about, and the print preview. */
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
  .tile-section { display: grid; gap: var(--tile-gap); min-width: 0; }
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
  .family-dialog-header h2 {
    overflow-wrap: anywhere;
  }
  .family-dialog-header h2:focus,
  .family-dialog-header h2:focus-visible {
    outline: none;
  }
`;
