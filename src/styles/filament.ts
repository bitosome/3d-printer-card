import { css } from "lit";

/** The filament page: what feeds each nozzle, its spools, and the page of one spool. */
export const filamentSheet = css`
  .feeds {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .feed {
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .feed-head {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .feed-title { display: grid; flex: 1; min-width: 0; }
  .feed-title h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }
  .feed-title small,
  .feed-unit {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .feed-unit { margin-top: 4px; }
  .feed-head .family-chip { flex: none; }
  .spool-list { display: grid; gap: 4px; }
  .spool-list.more,
  .drying-row {
    padding-top: 8px;
    border-top: 1px solid var(--divider-color);
  }
  .drying-row .family-control-copy { flex-basis: 100px; }
  .spool-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-width: 0;
  }
  .spool-row > .family-action { flex: none; }
  .spool-open {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 48px;
    padding: 2px 4px 2px 0;
    border: 0;
    border-radius: 12px;
    color: inherit;
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .spool-open:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .tray-swatch {
    box-sizing: border-box;
    width: var(--family-row-disc-size, 36px);
    height: var(--family-row-disc-size, 36px);
    flex: none;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 22%, transparent);
    border-radius: 50%;
  }
  .tray-swatch.none {
    background-image: repeating-linear-gradient(45deg, transparent 0 4px, rgba(127, 127, 127, 0.35) 4px 6px);
  }
  .tray-swatch.empty { border-style: dashed; }
  /* The filament that is in the nozzle; the row says it in words too. */
  .spool-row.loaded .tray-swatch {
    outline: 2px solid var(--family-active-text);
    outline-offset: 2px;
  }
  .tray-copy { display: grid; gap: 1px; min-width: 0; }
  .tray-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .tray-copy small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  /* One spool: what it is, how much is left and what to do with it. */
  .spool-hero {
    display: grid;
    gap: 12px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .spool-hero .tray-swatch { width: 44px; height: 44px; }
  .spool-hero .tray-copy strong { font-size: 16px; }
  .spool-head { display: flex; align-items: center; gap: 12px; }
  .spool-head .tray-copy { flex: 1; }
  .spool-head > .family-chip,
  .spool-head > .family-icon-button { flex: none; }
  .spool-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .spool-actions > :last-child:nth-child(odd) { grid-column: 1 / -1; }
  .spool-actions .family-action { padding-inline: 8px; }

  @media (hover: hover) {
    .spool-open:hover { background: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
  }
  @container (min-width: 600px) {
    .feeds {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
    }
  }
`;
