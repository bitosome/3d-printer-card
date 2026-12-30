import { css } from "lit";

/** The camera tile. Its frame matches Camera Card's viewer; the buttons come from mediaControlStyles. */
export const cameraSheet = css`
  .camera-tile {
    position: relative;
    z-index: 1;
    padding: 8px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .camera-frame {
    position: relative;
    aspect-ratio: 16 / 9;
    width: 100%;
    overflow: hidden;
    border-radius: 12px;
    background: black;
    color: white;
  }
  .camera-frame:is(:fullscreen, :-webkit-full-screen, [data-media-fullscreen]) {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    aspect-ratio: auto;
    border-radius: 0;
  }
  .camera-viewport,
  .camera-media {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  .camera-media {
    transform-origin: center;
  }
  .family-media-fullscreen .camera-viewport {
    touch-action: none;
  }
  .camera-frame ha-camera-stream,
  .camera-frame ha-web-rtc-player {
    display: block;
    width: 100%;
    height: 100%;
  }
  .camera-frame .camera-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 0;
  }
  .family-media-fullscreen .camera-image {
    object-fit: contain;
  }
  /* Undo the card-wide 22px icon box so the shared 24px media icons are not clipped. */
  .camera-frame ha-icon {
    width: var(--mdc-icon-size);
    height: var(--mdc-icon-size);
    flex: 0 0 auto;
  }
`;
