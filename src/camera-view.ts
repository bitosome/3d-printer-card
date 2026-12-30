import { html, nothing, type ReactiveController, type ReactiveControllerHost, type TemplateResult } from "lit";
import {
  MediaFullscreenFallbackController,
  MediaZoomController,
  createMediaFullscreenAPI,
  ensureCameraStreamElements,
  isMediaFullscreen,
  mediaButton,
  mediaControls,
  mediaMessage,
  mediaZoomReset,
  toggleMediaFullscreen,
  type FamilyFlowController,
} from "@bitosome/ha-card-ui";
import { available } from "./model";
import type { PanelContext } from "./panels";
import { reactive } from "./reactive";

export interface CameraContext extends Pick<PanelContext, "hass" | "config" | "printer"> {
  /** The card's dialog: a page that opened meanwhile wins over a late fullscreen. */
  flow(): Pick<FamilyFlowController, "active" | "generation">;
}

/** The camera tile: live stream or snapshot, zoom and fullscreen. It never commands the camera. */
export class CameraView implements ReactiveController {
  @reactive private ready = false;
  @reactive private live = true;
  @reactive private fullscreen = false;
  @reactive private loadError = false;
  @reactive private expanding = false;

  private zoom: MediaZoomController;
  private fallback: MediaFullscreenFallbackController;
  private expansion = 0;
  /** Native fullscreen this card entered, tracked so exit works inside nested shadow roots. */
  private nativeFullscreen = false;
  private loadStarted = false;
  private loadKey = "";
  private generation = 0;

  constructor(
    private host: ReactiveControllerHost & HTMLElement,
    private context: CameraContext,
  ) {
    host.addController(this);
    this.zoom = new MediaZoomController(host, { enabled: () => this.fullscreen });
    this.fallback = new MediaFullscreenFallbackController(host, {
      onChange: (active) => {
        this.fullscreen = active;
        this.zoom.reset();
      },
    });
  }

  hostConnected(): void {
    document.addEventListener("fullscreenchange", this.onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this.onFullscreenChange);
  }

  hostDisconnected(): void {
    document.removeEventListener("fullscreenchange", this.onFullscreenChange);
    document.removeEventListener("webkitfullscreenchange", this.onFullscreenChange);
    this.close();
    this.fullscreen = false;
    this.generation++;
    this.loadStarted = false;
  }

  /** Another configuration: back to the live stream. */
  reset(): void {
    this.restart();
    this.loadError = false;
    this.live = true;
  }

  /** Another camera, or none. */
  restart(): void {
    this.close();
    this.generation++;
    this.loadStarted = false;
    this.ready = false;
  }

  private get usesWebRtc(): boolean {
    const type = this.context.printer()?.camera?.attributes?.frontend_stream_type;
    return typeof type === "string" && type.toLowerCase() === "web_rtc";
  }

  /** Loads Home Assistant's own player for this camera, once. */
  async ensure(): Promise<void> {
    const camera = this.context.printer()?.camera;
    if (!this.context.config()?.show_camera || !camera) return;
    const cameraId = camera.entity_id;
    const tag = this.usesWebRtc
      ? "ha-web-rtc-player"
      : "ha-camera-stream";
    const key = `${cameraId}:${tag}`;
    if (this.loadStarted && this.loadKey === key) return;
    if (this.loadKey !== key) this.zoom.reset();
    this.loadKey = key;
    this.loadStarted = true;
    this.ready = false;
    const generation = ++this.generation;
    this.loadError = false;
    try {
      await ensureCameraStreamElements(cameraId, tag);
      if (generation === this.generation && this.host.isConnected) this.ready = true;
    } catch {
      if (generation === this.generation && this.host.isConnected) this.loadError = true;
    }
  }

  private retry = (): void => {
    this.loadStarted = false;
    void this.ensure();
  };

  /** Leaves fullscreen and forgets an expansion on its way. */
  close(): void {
    this.expansion++;
    this.expanding = false;
    this.fallback.close(false);
    this.zoom.reset();
    const frame = this.host.shadowRoot?.querySelector(".camera-frame");
    const api = createMediaFullscreenAPI(document);
    if ((frame && isMediaFullscreen(api, frame)) || (this.nativeFullscreen && api.isFullscreen)) {
      void api.exit().catch(() => undefined);
    }
    this.nativeFullscreen = false;
  }

  private onFullscreenChange = (): void => {
    const frame = this.host.shadowRoot?.querySelector(".camera-frame");
    const api = createMediaFullscreenAPI(document);
    if (!api.isFullscreen) this.nativeFullscreen = false;
    const active =
      this.fallback.active ||
      this.nativeFullscreen ||
      (!!frame && isMediaFullscreen(api, frame));
    if (active !== this.fullscreen) this.zoom.reset();
    this.fullscreen = active;
  };

  private async expand(opener: HTMLElement): Promise<void> {
    if (this.expanding) return;
    if (this.fallback.active) {
      this.fallback.close();
      return;
    }
    const generation = this.context.flow().generation;
    const expansion = ++this.expansion;
    const frame = this.host.shadowRoot?.querySelector<HTMLElement>(".camera-frame");
    if (!frame) return;
    this.expanding = true;
    const api = createMediaFullscreenAPI(document);
    if (this.fullscreen && api.isFullscreen) {
      // The frame owns native fullscreen; exit directly so the button always
      // collapses, even where the browser reports only an outer shadow host.
      await api.exit().catch(() => undefined);
      if (expansion === this.expansion) this.expanding = false;
      this.onFullscreenChange();
      return;
    }
    const wasFullscreen = api.isFullscreen;
    const handled = await toggleMediaFullscreen(api, frame);
    if (expansion === this.expansion) this.expanding = false;
    if (!this.host.isConnected || expansion !== this.expansion || generation !== this.context.flow().generation) {
      if (isMediaFullscreen(api, frame)) await api.exit().catch(() => undefined);
      return;
    }
    if (!wasFullscreen && api.isFullscreen) this.nativeFullscreen = true;
    this.onFullscreenChange();
    if (!handled && !api.isFullscreen && !this.context.flow().active) this.fallback.open(frame, opener);
  }

  render(): TemplateResult {
    const camera = this.context.printer()?.camera;
    if (!camera) return html``;
    const picture =
      typeof camera.attributes?.entity_picture === "string"
        ? camera.attributes.entity_picture
        : "";
    const webRtc = this.usesWebRtc;
    const live =
      this.live && this.ready && available(camera);
    const loading =
      this.live && !this.ready && !this.loadError && available(camera);
    const fullscreen = this.fullscreen;
    const toggleLive = (): void => {
      this.live = !this.live;
      this.zoom.reset();
      if (this.live && this.loadError) this.retry();
    };
    // Same view controls as Camera Card: the label names the next action and
    // the primary fill marks fullscreen as on.
    const controls = [
      this.loadError && this.live
        ? mediaButton({
            icon: "mdi:reload",
            label: "Retry live stream",
            onClick: this.retry,
          })
        : nothing,
      picture || live
        ? mediaButton({
            icon: this.live ? "mdi:image-outline" : "mdi:video-outline",
            label: this.live ? "Show snapshot" : "Show live stream",
            onClick: toggleLive,
          })
        : nothing,
      mediaButton({
        icon: "mdi:fullscreen",
        activeIcon: "mdi:fullscreen-exit",
        active: fullscreen,
        label: fullscreen ? "Exit fullscreen" : "Enter fullscreen",
        disabled: this.expanding,
        onClick: (event: Event) =>
          void this.expand(event.currentTarget as HTMLElement),
      }),
    ];
    return html`<section
      class="camera-tile family-surface"
      aria-label="Printer camera"
    >
      <div class="camera-frame ${fullscreen ? "family-media-fullscreen" : ""}">
        <div class="camera-viewport"
          @touchstart=${this.zoom.touchStart}
          @touchmove=${this.zoom.touchMove}
          @touchend=${this.zoom.touchEnd}
          @touchcancel=${this.zoom.touchEnd}
          @click=${{ handleEvent: (event: Event) => this.zoom.consumeClick(event), capture: true }}
        >
          <div class="camera-media" style=${`transform:${this.zoom.transform}`}>
            ${live
              ? webRtc
                ? html`<ha-web-rtc-player
                    .hass=${this.context.hass()}
                    .entityid=${camera.entity_id}
                    .controls=${false}
                    .muted=${true}
                    autoplay
                    playsinline
                  ></ha-web-rtc-player>`
                : html`<ha-camera-stream
                    .hass=${this.context.hass()}
                    .stateObj=${camera}
                    .controls=${false}
                    .muted=${true}
                  ></ha-camera-stream>`
              : picture
                ? html`<img
                    class="camera-image"
                    src=${picture}
                    alt="Printer camera snapshot"
                  />`
                : nothing}
          </div>
          ${!live && !picture
            ? mediaMessage(loading ? "Loading camera…" : "Camera unavailable", {
                icon: loading ? "mdi:camera-outline" : "mdi:camera-off-outline",
              })
            : nothing}
        </div>
        ${mediaControls(controls)}
        ${fullscreen
          ? mediaZoomReset({
              hass: this.context.hass(),
              scale: this.zoom.state.scale,
              onClick: () => this.zoom.reset(),
            })
          : nothing}
      </div>
    </section>`;
  }
}
