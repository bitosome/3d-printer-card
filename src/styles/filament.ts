import { css } from "lit";

/** AMS units, trays and spools. */
export const filamentSheet = css`
  /* AMS ----------------------------------------------------------------- */
  .ams-section {
    display: grid;
    gap: 10px;
    min-width: 0;
  }
  .ams-grid {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  @container (min-width: 560px) {
    .ams-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
    }
  }
  .ams-card {
    position: relative;
    z-index: 1;
    padding: 13px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .ams-head {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 5px 8px;
    min-width: 0;
  }
  .ams-name {
    font-size: 13px;
    font-weight: 650;
    line-height: 1.3;
  }
  .ams-env {
    margin-left: auto;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .ams-drying {
    margin-top: 7px;
  }
  .trays {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 7px;
    margin-top: 10px;
  }
  .tray {
    position: relative;
    display: grid;
    grid-template-columns: 26px minmax(0, 1fr);
    align-items: center;
    gap: 8px;
    min-height: 64px;
    padding: 8px;
    border-radius: 11px;
    border: 1px solid
      color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    background: color-mix(
      in srgb,
      var(--primary-text-color) 2.5%,
      transparent
    );
    text-align: start;
    color: inherit;
    min-width: 0;
  }
  .tray.active {
    border-color: color-mix(
      in srgb,
      var(--family-active) 52%,
      transparent
    );
    background: color-mix(
      in srgb,
      var(--family-active) 7%,
      transparent
    );
  }
  .tray.empty {
    opacity: 0.55;
  }
  @media (hover: hover) {
  .tray:hover {
    --secondary-text-color: var(--family-muted-active);
    background: color-mix(
      in srgb,
      var(--primary-text-color) 6%,
      transparent
    );
  }
  }
  .tray-swatch {
    width: 26px;
    height: 26px;
    border-radius: 7px;
    border: 1px solid rgba(0, 0, 0, 0.18);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
    flex: 0 0 26px;
    background-color: color-mix(
      in srgb,
      var(--primary-text-color) 12%,
      transparent
    );
  }
  .tray-swatch.none {
    background-image: repeating-linear-gradient(
      45deg,
      transparent 0 4px,
      rgba(127, 127, 127, 0.25) 4px 6px
    );
  }
  .tray-copy {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .tray-name {
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tray-meta {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    line-height: 1.35;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tray-meta .active-label {
    color: var(--family-active-text);
    font-weight: 650;
  }
  .tray-bar {
    grid-column: 1 / -1;
    height: 3px;
    margin-top: 1px;
    border-radius: 999px;
    overflow: hidden;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 8%,
      transparent
    );
  }
  .tray-bar > span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 38%,
      transparent
    );
  }
  .external-card {
    padding: 13px;
  }
  .external-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 7px;
    margin-top: 10px;
  }

  .ams-page {
    display: grid;
    gap: 10px;
    min-width: 0;
  }

  /* Unit details and the spool page ------------------------------------- */
  .ams-details {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 8px;
  }
  .ams-facts { color: var(--secondary-text-color); font-size: 12px; line-height: 1.5; }
  .spool-head {
    display: grid;
    grid-template-columns: 26px minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    padding: 0 4px;
  }
  .spool-head strong { font-size: 15px; font-weight: 650; overflow-wrap: anywhere; }
  .spool-head small { color: var(--secondary-text-color); font-size: 12px; }
  .spool-details { justify-self: start; }

  @container (max-width: 340px) {
    .trays,
    .external-grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .tray {
      min-height: 58px;
    }
  }
`;
