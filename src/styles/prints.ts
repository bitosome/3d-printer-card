import { css } from "lit";

/** Saved prints and timelapses, and the page that starts a print. */
export const printsSheet = css`
  /* Saved prints ---------------------------------------------------------- */
  .print-search {
    --family-field-radius: 999px;
    --family-field-background: var(--family-tile);
    --family-field-border: transparent;
  }
  .print-search > .family-input { font-size: 16px; }
  .print-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--tile-gap);
    min-width: 0;
  }
  .print-tile {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 8px;
    padding: 8px;
    min-width: 0;
    border-radius: var(--tile-border-radius, 16px);
    text-align: start;
    /* Several hundred of them: only those near the screen are laid out. */
    content-visibility: auto;
    contain-intrinsic-size: auto 172px auto 220px;
  }
  .print-art {
    display: grid;
    place-items: center;
    aspect-ratio: 4 / 3;
    border-radius: 12px;
    overflow: hidden;
  }
  .print-art img {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: contain;
  }
  .print-tile.video .print-art img { object-fit: cover; }
  .print-art ha-icon {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 28px;
  }
  .print-copy {
    display: grid;
    align-content: start;
    gap: 2px;
    min-width: 0;
    padding: 0 4px 4px;
  }
  .print-copy strong {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .print-copy small,
  .start-copy small,
  .filament-line small,
  .source-title {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .print-plate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Each fact brings its own dot; at the start of a line that dot is cut off. The same on both sides, for either text direction. */
  .print-facts {
    display: flex;
    flex-wrap: wrap;
    margin-inline: -10px;
    padding-inline-end: 10px;
    overflow: hidden;
    clip-path: inset(0 10px);
  }
  .print-facts > span { display: flex; align-items: center; min-width: 0; }
  .print-facts > span::before {
    flex: none;
    content: "·";
    width: 10px;
    text-align: center;
  }
  .print-problem { margin-top: 2px; }
  .print-tile.unfit .print-art { opacity: 0.55; }
  .color-dot {
    display: inline-block;
    box-sizing: border-box;
    width: 10px;
    height: 10px;
    margin-inline-end: 4px;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 30%, transparent);
    border-radius: 50%;
    vertical-align: -1px;
    flex: none;
  }
  .timelapse {
    display: block;
    width: 100%;
    max-height: 70vh;
    border-radius: 12px;
    background: #000;
  }
  .video-link { color: var(--primary-text-color); }
  .history-row { width: 100%; }

  /* Starting one ---------------------------------------------------------- */
  .modal-content > .start-summary,
  .modal-content > .start-filament,
  .modal-content > .start-running,
  .modal-content > .filament-list { padding: 12px; }
  .start-summary {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .start-summary .print-art {
    flex: none;
    width: 96px;
    aspect-ratio: 1;
  }
  .start-copy {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .start-copy strong {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .start-running,
  .start-filament,
  .start-options { display: grid; gap: 12px; }
  .filament-list { display: grid; gap: 8px; }
  .filament-line {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    font-size: 14px;
    line-height: 1.4;
  }
  .filament-line small { margin-inline-start: auto; }
  .source-title { margin-bottom: -6px; }
  /* The library's tile with the colour of the spool as its disc. */
  .tray-choice {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 10px;
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    text-align: start;
  }
  .tray-choice[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    box-shadow: inset 0 0 0 2px var(--family-accent-text);
  }
  .tray-choice[aria-pressed="true"] small { color: var(--primary-text-color); }
  /* The mark sits on the swatch, so it takes no room from the words. */
  .tray-check {
    display: grid;
    place-items: center;
    flex: none;
    width: 18px;
    height: 18px;
    margin-inline-start: -24px;
    transform: translateY(10px);
    --mdc-icon-size: 14px;
    border-radius: 50%;
    color: var(--card-background-color);
    background: var(--family-accent-text);
  }
  /* The reason stays readable; the rest fades. */
  .tray-choice:disabled { opacity: 1; }
  .tray-choice:disabled > .tray-swatch,
  .tray-choice:disabled .tray-copy > :not(.why) { opacity: 0.45; }
  .start-line {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
  }
  .start-line.warning { color: var(--family-warning-text); }
  .start-ready { display: grid; gap: 8px; }
  .modal-content > .start-ready,
  .modal-content > .start-options { padding: 12px; }
  .start-options .start-switch { width: auto; min-width: 146px; }
  .reasons {
    display: grid;
    gap: 4px;
    margin: 0;
    padding-inline-start: 18px;
  }

  @media (hover: hover) {
    .print-tile:hover .print-art img { transform: scale(1.03); }
    .print-tile .print-art img { transition: transform 0.2s ease; }
    .tray-choice[aria-pressed="false"]:enabled:hover { box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--primary-text-color) 24%, transparent); }
  }
  @media (prefers-reduced-motion: reduce) {
    .print-tile .print-art img { transition: none; }
  }
  @container (min-width: 520px) {
    .print-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @container (min-width: 660px) {
    .print-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`;
