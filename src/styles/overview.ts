import { css } from "lit";

/** The main view: the print, the nozzles with what feeds them, bed and chamber. */
export const overviewSheet = css`
  /* Work in progress is blue, like its glow and progress bar. */
  .family-chip.in-progress {
    --family-tone: var(--family-active);
  }

  /* The print ----------------------------------------------------------- */
  .overview-grid,
  .readings {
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
  .hero.on,
  .nozzle.on {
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

  /* Nozzles, bed and chamber -------------------------------------------- */
  .tile-pairs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--tile-gap);
    min-width: 0;
  }
  .tile-pairs > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  .nozzle {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
  }
  .tile-part {
    display: flex;
    flex-direction: column;
    gap: 9px;
    width: 100%;
    min-width: 0;
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    background: none;
    text-align: start;
    font-size: 12px;
    line-height: 1.4;
  }
  button.tile-part:focus-visible {
    outline-offset: -3px;
  }
  .nozzle > .tile-part:first-child {
    gap: 4px;
  }
  .nozzle > .tile-part:not(:last-child) {
    padding-bottom: 9px;
  }
  .tile-part + .tile-part {
    position: relative;
    flex: 1;
    padding-top: 10px;
  }
  .tile-part + .tile-part::before {
    content: "";
    position: absolute;
    inset: 0 12px auto;
    border-top: 1px solid var(--divider-color);
  }
  .tile-title {
    font-size: 14px;
    font-weight: 650;
    line-height: 1.3;
  }
  .nozzle-temperature {
    font-size: 23px;
    font-weight: 650;
    line-height: 1.25;
    font-variant-numeric: tabular-nums;
  }
  .nozzle-temperature small {
    margin-inline-start: 5px;
    font-size: 13px;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .nozzle-temperature.family-unavailable {
    font-size: 14px;
  }
  .tile-note,
  .source-name {
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }
  .source {
    display: grid;
    gap: 7px;
    min-width: 0;
  }
  .source-name {
    font-weight: 600;
  }
  .spool-dots {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }
  .spool-dot {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 25%, transparent);
    background-color: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  }
  .spool-dot.none {
    background-image: repeating-linear-gradient(45deg, transparent 0 3px, rgba(127, 127, 127, 0.3) 3px 5px);
  }
  .spool-dot.empty {
    background-color: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 20%, transparent);
  }
  .spool-dot.active {
    outline: 2px solid var(--family-active);
    outline-offset: 2px;
  }
  @media (hover: hover) {
    button.tile-part:hover,
    .readings .family-device-face:hover {
      --secondary-text-color: var(--family-muted-active);
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--family-tile));
    }
    .nozzle.on button.tile-part:hover,
    .readings .family-device-face.on:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--tile-face-active));
    }
  }

  /* Wide: the print beside the camera, and the readings in one row. */
  @container (min-width: 560px) {
    .overview-grid.with-camera {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .readings:has(.nozzles):has(.heat) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .readings:has(.heat) .nozzles {
      grid-column: span 2;
    }
    .readings:has(.nozzles) .heat {
      grid-template-columns: minmax(0, 1fr);
    }
    .readings .heat > :last-child:nth-child(odd) {
      grid-column: auto;
    }
  }
`;
