import { css } from "lit";

/** The card itself and what its pages share: buttons, icons, header, notices, section titles, empty and setup states. */
export const baseSheet = css`
  :host {
    display: block;
    color: var(--primary-text-color, #1b1b1b);
    font-family: var(--family-font);
    scroll-margin-top: 56px;
  }
  :host([hidden]) {
    display: none;
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    display: block;
    padding: 12px;
    background: var(--family-surface);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
    border-radius: var(--ha-card-border-radius, 24px);
    /* Bound the activation halo at the dashboard card, never at a tile. */
    overflow: clip;
  }
  .outer {
    container-type: inline-size;
    min-width: 0;
  }
  .root {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .panel {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled {
    cursor: default;
    opacity: 0.45;
  }
  button:focus-visible,
  a.data-row:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--primary-color, var(--family-active));
    outline-offset: 3px;
  }
  /* Pictures of prints. Light in both themes: they are transparent, and dark filament must stay visible. */
  .hero-art,
  .print-art {
    background: linear-gradient(160deg, #b7bdd6, #8088a8);
    color: #3b415a;
  }
  ha-icon {
    display: inline-flex;
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }

  /* Header -------------------------------------------------------------- */
  .family-title-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 8px;
    min-width: 0;
  }
  .family-title { margin: 0; }
  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex: 0 0 6px;
  }

  /* Notices ------------------------------------------------------------- */
  .notices {
    display: grid;
    gap: 8px;
  }

  /* Section titles ------------------------------------------------------ */
  .section-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 2px 6px 0;
    min-width: 0;
  }
  .section-title h2,
  .section-title h3 {
    margin: 0;
    font-size: 15px;
    font-weight: 650;
    letter-spacing: -0.02em;
    line-height: 1.3;
  }
  .section-chip {
    flex: 0 0 auto;
    white-space: nowrap;
  }

  /* Empty and setup states ---------------------------------------------- */
  .empty-state {
    display: grid;
    gap: 8px;
    padding: 18px;
    border-radius: var(--tile-border-radius, 16px);
    text-align: center;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 3%,
      transparent
    );
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.6;
  }
  .empty-state strong {
    color: var(--primary-text-color);
    font-size: 13px;
    font-weight: 650;
  }
  .setup {
    display: grid;
    gap: 10px;
    padding: 24px 18px;
    text-align: center;
    justify-items: center;
  }
  .setup ha-icon {
    width: 34px;
    height: 34px;
    --mdc-icon-size: 34px;
    color: var(--secondary-text-color);
  }
  .setup h2 {
    margin: 0;
    font-size: 18px;
    letter-spacing: -0.02em;
  }
  .setup p {
    margin: 0;
    max-width: 44ch;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.65;
  }
  .setup code {
    font-size: 11px;
    padding: 2px 5px;
    border-radius: 5px;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 7%,
      transparent
    );
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`;
