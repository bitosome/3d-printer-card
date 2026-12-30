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
    justify-content: space-between;
    gap: 8px;
    min-width: 0;
    min-height: 28px;
  }
  .feed-head.unit { margin-top: 4px; }
  .feed-title { display: grid; min-width: 0; }
  .feed h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }
  .feed-title small,
  .feed-head small,
  .feed-foot > span {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .feed-head .family-chip { flex: none; }
  .spool-list { display: grid; gap: 4px; }
  .spool-list.more,
  .feed-foot {
    padding-top: 8px;
    border-top: 1px solid var(--divider-color);
  }
  .spool-row,
  .feed-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-width: 0;
  }
  .spool-row > .family-action,
  .feed-foot > .family-action { flex: none; }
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
    width: 32px;
    height: 32px;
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
  .tray-copy strong,
  .spool-head strong {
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
  .spool-head {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    padding: 0 4px;
  }
  .spool-details { justify-self: start; }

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
