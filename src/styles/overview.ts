import { css } from "lit";

/** The main view: the print, what is heated and what feeds the nozzles. */
export const overviewSheet = css`
  /* Work in progress is blue, like its glow and progress bar. */
  .family-chip.in-progress {
    --family-tone: var(--family-active);
  }

  /* The print ----------------------------------------------------------- */
  .overview-grid {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .hero-wrap {
    min-width: 0;
  }
  /* Not a stacking context: its tile faces (z-index 1) and glows share the root's one. */
  printer-accessory-controls {
    min-width: 0;
  }
  .hero {
    display: grid;
    gap: 12px;
    align-content: space-between;
    height: 100%;
    padding: 12px;
  }
  .hero.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  .hero-top {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .hero-copy {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .hero-task {
    margin: 0;
    font-size: 16px;
    font-weight: 650;
    line-height: 1.25;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .hero-task.muted {
    color: var(--secondary-text-color);
  }
  .eyebrow,
  .hero-note,
  .hero-facts,
  .hero-meta,
  .hero-remaining {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .hero-progress-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0 8px;
  }
  .hero-percent {
    font-size: 30px;
    font-weight: 650;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--hero-accent, var(--family-active)) 65%, var(--primary-text-color));
  }
  .hero-percent small {
    font-size: 13px;
    font-weight: 500;
    color: color-mix(in srgb, var(--hero-accent, var(--family-active)) 30%, var(--primary-text-color));
  }
  .progress-meter {
    height: 7px;
    --family-level-color: var(--hero-accent, var(--family-active));
  }
  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 2px 12px;
  }
  .hero-facts > *:not(:last-child)::after {
    content: " · ";
  }
  .hero-actions {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 8px;
  }
  .hero .job-controls {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .hero .job-controls > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  .hero .family-action {
    padding-inline: 8px;
    font-size: 14px;
  }
  /* The active tile is tinted; the plain error text would be too faint on it. */
  .hero.on .family-action.destructive {
    color: color-mix(in srgb, var(--family-error-text) 30%, var(--primary-text-color));
  }
  .hero .family-action ha-icon {
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    flex-basis: 20px;
  }
  /* Reads as text in its line; the touch area is larger than the words. */
  .cost-button {
    position: relative;
    padding: 0;
    background: none;
    font-variant-numeric: tabular-nums;
    text-align: start;
  }
  .cost-button::after {
    content: "";
    position: absolute;
    inset: -14px -8px;
  }
  .hero-art {
    flex: 0 0 76px;
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    padding: 0;
    border-radius: 12px;
    overflow: hidden;
  }
  .hero-art img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s ease;
  }
  .hero-art ha-icon {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 28px;
  }
  @media (hover: hover) {
    button.hero-art:hover img {
      transform: scale(1.04);
    }
    .cost-button:hover {
      color: var(--primary-text-color);
    }
  }

  /* What feeds the nozzles: one small disc per tray, as a room's devices in Space Hub. */
  .spool-dots {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    padding: 2px 0;
  }
  .spool-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 28%, transparent);
    background-color: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  }
  .spool-dot.none {
    background-image: repeating-linear-gradient(45deg, transparent 0 3px, rgba(127, 127, 127, 0.3) 3px 5px);
  }
  .spool-dot.empty {
    background-color: transparent;
  }
  .spool-dot.active {
    outline: 2px solid var(--family-active);
    outline-offset: 1px;
  }
  .humidity {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 16px;
    font-variant-numeric: tabular-nums;
  }
  .family-device-face.on .humidity {
    color: var(--family-muted-active);
  }
  .humidity ha-icon {
    width: 13px;
    height: 13px;
    --mdc-icon-size: 13px;
    flex: 0 0 13px;
  }
  @container family-device-tile (max-width: 135px) {
    .spool-dots {
      gap: 4px;
      justify-content: center;
    }
    .spool-dot {
      width: 12px;
      height: 12px;
    }
  }
  /* Four trays stay on one line, also on the narrowest phone. */
  @container family-device-tile (max-width: 104px) {
    .spool-dots {
      gap: 3px;
    }
    .spool-dot {
      width: 10px;
      height: 10px;
    }
    .spool-dot.active {
      outline-offset: 0;
    }
  }
  @media (hover: hover) {
    .readings button.family-device-face:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--family-tile));
    }
    .readings button.family-device-face.on:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--tile-face-active));
    }
  }

  /* Wide: the print beside the camera. */
  @container (min-width: 560px) {
    .overview-grid.with-camera {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`;
