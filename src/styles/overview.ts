import { css } from "lit";

/** The overview: job tile with cost, metrics, telemetry, switches and the AMS summary. */
export const overviewSheet = css`
  /* Job tile and cost --------------------------------------------------- */
  .overview-grid {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  @container (min-width: 560px) {
    .overview-grid {
      grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
      align-items: stretch;
    }
  }
  .hero-wrap {
    min-width: 0;
  }
  /* Not a stacking context: its tile faces (z-index 1) and glows share the root's one. */
  printer-accessory-controls {
    min-width: 0;
  }
  .hero {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 20px;
    height: 100%;
    border-radius: var(--tile-border-radius, 16px);
  }
  .hero-top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 10px;
    align-items: start;
    min-width: 0;
  }
  .hero-copy {
    min-width: 0;
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--secondary-text-color);
    font-size: 11.5px;
    font-weight: 650;
    line-height: 1.3;
  }
  .hero-task {
    margin: 5px 0 0;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.25;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .hero-task.muted {
    color: var(--secondary-text-color);
    font-weight: 600;
    font-size: 18px;
  }
  .hero-progress-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-top: 12px;
  }
  .hero-percent {
    font-size: clamp(38px, 10cqw, 46px);
    line-height: 1;
    font-weight: 550;
    letter-spacing: -0.055em;
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--hero-accent, var(--family-active)) 65%, var(--primary-text-color));
  }
  .hero-percent small {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0;
    margin-left: 1px;
    color: var(--secondary-text-color);
  }
  .hero-eta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    min-width: 0;
    color: var(--secondary-text-color);
    font-size: 11.5px;
    line-height: 1.35;
    text-align: right;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .hero-ready {
    color: var(--primary-text-color);
    font-size: 12px;
    font-weight: 600;
  }
  .progress-meter {
    margin-top: 9px;
    --family-level-color: var(--hero-accent, var(--family-active));
  }
  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    margin-top: 9px;
    color: var(--secondary-text-color);
    font-size: 11.5px;
    line-height: 1.45;
    font-variant-numeric: tabular-nums;
  }
  .hero-meta span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .hero-art {
    position: relative;
    width: 84px;
    height: 84px;
    flex: 0 0 84px;
    border-radius: 14px;
    overflow: hidden;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 5%,
      transparent
    );
    border: 1px solid
      color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    display: grid;
    place-items: center;
    color: var(--secondary-text-color);
  }
  .hero-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.2s ease;
  }
  button.hero-art {
    padding: 0;
    cursor: pointer;
  }
  .hero-art-expand {
    position: absolute;
    right: 5px;
    bottom: 5px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: #fff;
    background: rgba(5, 8, 12, 0.58);
    backdrop-filter: blur(4px);
  }
  .hero-art-expand ha-icon {
    width: 13px;
    height: 13px;
    --mdc-icon-size: 13px;
    opacity: 1;
  }
  @media (hover: hover) {
    button.hero-art:hover img {
      transform: scale(1.04);
    }
  }
  .hero-art > ha-icon {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 28px;
    opacity: 0.65;
  }
  .cost-panel {
    margin-top: auto;
    padding-top: 14px;
  }
  .cost-button {
    display: grid;
    grid-template-columns: 34px minmax(0, 1fr) 18px;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 58px;
    padding: 10px;
    border-radius: 13px;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 4%,
      transparent
    );
    text-align: start;
  }
  @media (hover: hover) {
  .cost-button:hover {
    background: color-mix(
      in srgb,
      var(--primary-text-color) 7%,
      transparent
    );
  }
  }
  .cost-icon {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: var(--family-active);
    background: color-mix(
      in srgb,
      var(--family-active) 12%,
      transparent
    );
  }
  .cost-icon ha-icon {
    width: 19px;
    height: 19px;
    --mdc-icon-size: 19px;
  }
  .cost-copy {
    min-width: 0;
    display: grid;
    gap: 1px;
  }
  .cost-label {
    font-size: 12px;
    color: var(--family-muted-active);
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .cost-value {
    font-size: 17px;
    font-weight: 650;
    letter-spacing: -0.02em;
    line-height: 1.25;
    font-variant-numeric: tabular-nums;
  }
  .cost-value.muted {
    font-size: 13px;
    font-weight: 600;
    color: var(--family-muted-active);
    letter-spacing: 0;
  }
  .cost-note {
    font-size: 12px;
    color: var(--family-muted-active);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .cost-chevron {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    opacity: 0.7;
  }

  /* Metrics ------------------------------------------------------------- */
  .metrics {
    --family-metric-columns: 2;
  }
  @container (min-width: 560px) {
    .metrics {
      --family-metric-columns: 4;
    }
  }
  /* Shared metric geometry, with one printer-specific target/hint row. */
  .metric { text-align: start; }
  .metric-sub {
    font-size: 12px;
    line-height: 1.35;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  /* Telemetry ----------------------------------------------------------- */
  .telemetry { --family-telemetry-columns: 2; }
  .telemetry-cell:nth-child(2n) { border-inline-end: 0; }
  @container (min-width: 560px) {
    .telemetry { --family-telemetry-columns: 4; }
    .telemetry-cell:nth-child(2) { border-inline-end: 1px solid var(--divider-color); }
  }

  /* AMS summary --------------------------------------------------------- */
  .ams-summary {
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  .ams-all {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    min-height: 44px;
    padding: 8px 6px 8px 10px;
    border-radius: 9px;
    background: transparent;
    color: var(--family-accent-text);
    font-size: 11.5px;
    font-weight: 600;
  }
  .ams-all ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
  }
  .ams-summary-grid {
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  @container (min-width: 560px) {
    .ams-summary-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .ams-summary-tile {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 7px;
    min-height: 92px;
    padding: 12px;
    border: 0;
    border-radius: var(--tile-border-radius, 14px);
    text-align: start;
    color: inherit;
    cursor: pointer;
  }
  @media (hover: hover) {
    .ams-summary-tile:hover {
      --secondary-text-color: var(--family-muted-active);
      background: color-mix(
        in srgb,
        var(--primary-text-color) 5%,
        var(--family-tile)
      );
    }
  }
  .ams-summary-head {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 5px 8px;
    min-width: 0;
  }
  .ams-summary-head .ams-name {
    font-size: 12.5px;
  }
  .ams-summary-tray {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .ams-summary-tray .tray-swatch {
    width: 24px;
    height: 24px;
    flex: 0 0 24px;
    border-radius: 7px;
  }
  .ams-summary-copy {
    display: grid;
    gap: 1px;
    min-width: 0;
  }
  .ams-summary-copy strong {
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ams-summary-copy small {
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ams-summary-dots {
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
  }
  .ams-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1px solid rgba(0, 0, 0, 0.2);
    background-color: color-mix(
      in srgb,
      var(--primary-text-color) 12%,
      transparent
    );
    flex: 0 0 10px;
  }
  .ams-dot.none {
    background-image: repeating-linear-gradient(
      45deg,
      transparent 0 2px,
      rgba(127, 127, 127, 0.3) 2px 4px
    );
  }
  .ams-dot.active {
    outline: 2px solid var(--family-active);
    outline-offset: 1px;
  }
  .ams-dot.empty {
    opacity: 0.35;
  }
  .ams-summary-loaded {
    margin-left: auto;
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.3;
    white-space: nowrap;
  }

  @container (max-width: 420px) {
    .hero {
      padding: 16px;
    }
    .hero-art {
      width: 68px;
      height: 68px;
      flex-basis: 68px;
    }
    .cost-label {
      white-space: normal;
    }
  }
  @container (max-width: 340px) {
    .hero-art {
      width: 56px;
      height: 56px;
      flex-basis: 56px;
    }
    .hero-task {
      font-size: 19px;
    }
    .hero-percent {
      font-size: 38px;
    }
  }
`;
