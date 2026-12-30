import {
  LitElement,
  html,
  nothing,
  type PropertyValues,
  type TemplateResult,
} from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { } from "lit/directives/repeat.js";

import {
  FamilyChartController,
  FamilyFlowController,
  UI_ICONS,
  UNAVAILABLE_TEXT,
  buildGlow,
  designTokens,
  levelMeter,
  notice,
  renderFamilyDialog,
  showEntityMoreInfo,
  stateChip,
  tileGlow,
} from "@bitosome/ha-card-ui";
import "./accessory-controls";
import { CameraView } from "./camera-view";
import { controlState } from "./commands";
import { PrinterControlPanels } from "./control-panels";
import { DetailsPanel } from "./details-panel";
import { HistoryPanel } from "./history-panel";
import { noPrinter, type DialogPage, type PanelContext, type PanelView } from "./panels";
import {
  powerChartId,
} from "./power-chart";
import { PrintRecords } from "./print-records";
import { cardStyles } from "./styles";
import {
  asNumber,
  available,
  currentAmps,
  entityNumber,
  formatCurrent,
  formatDateTime,
  formatDuration,
  formatEnergy,
  formatEta,
  formatNumber,
  formatPercent,
  formatPrice,
  formatReadyAt,
  formatRelative,
  formatTemperature,
  formatTime,
  formatVoltage,
  isActiveStatus,
  isPrintingStatus,
  localeContext,
  parseTime,
  percent,
  powerWatts,
  pricePerKwh,
  printEndTime,
  printerNotices,
  printerStatus,
  remainingMs,
  resolveCurrency,
  resolvePrinter,
  statusGlow,
  statusLabel,
  statusTone,
  swatchStyle,
  unitOf,
  validateConfig,
  type Tone,
} from "./model";
import type {
  AmsTray,
  AmsUnit,
  CardConfig,
  ExternalSpool,
  HomeAssistant,
  PrinterEntities,
  PrinterStatus,
  Quote,
} from "./types";

const CARD_TAG = "bambu-printer-card";

function heroAccent(status: PrinterStatus): string {
  switch (status) {
    case "paused":
      return "var(--family-warning)";
    case "finished":
      return "var(--family-success)";
    case "failed":
      return "var(--family-error)";
    default:
      return "var(--family-active)";
  }
}

function coverageNote(quote: Quote | null): string {
  if (!quote) return "";
  if (quote.gaps) return " · partial";
  if (quote.unpricedEnergy > 0) return " · unpriced period";
  return "";
}

@customElement(CARD_TAG)
export class BambuPrinterCard extends LitElement {
  static styles = [designTokens, cardStyles];

  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: CardConfig;
  @state() private printer: PrinterEntities | null = null;
  @state() private imageFailed = false;

  private context: PanelContext = {
    hass: () => this.hass,
    config: () => this.config,
    printer: () => this.printer,
    format: () => this.formatContext,
    open: (page, opener) => this.openDialog(page, opener ?? this.focusedElement),
    moreInfo: (entityId) => this.moreInfo(entityId),
  };
  private camera = new CameraView(this, { ...this.context, flow: () => this.flow });
  private flow: FamilyFlowController<DialogPage> = new FamilyFlowController<DialogPage>(this, {
    guard: () => this.panels.guard(),
    onClose: () => this.panels.closed(),
  });
  private panels = new PrinterControlPanels(this, this.flow, this.context);
  private charts = new FamilyChartController(this);
  private records = new PrintRecords(this, {
    ...this.context,
    historyOpen: () => this.flow.current === "history",
    // A pointer pass or key press picked a past bucket; fresh data follows now again.
    loaded: (chart) => this.charts.select(powerChartId(chart), undefined),
  });
  private historyPanel = new HistoryPanel({ ...this.context, records: this.records, charts: this.charts });
  private detailsPanel = new DetailsPanel({ ...this.context, records: this.records });
  private lastCoverUrl = "";

  setConfig(config: CardConfig): void {
    const next = validateConfig(config);
    const previous = JSON.stringify(this.config);
    this.config = next;
    if (previous === JSON.stringify(next)) return;
    this.flow.forceClose(false);
    this.panels.reset();
    this.camera.reset();
    this.records.reset();
    this.printer = null;
    this.lastCoverUrl = "";
    this.imageFailed = false;
    if (this.hass && this.isConnected) this.handleHass();
    this.requestUpdate();
  }

  getCardSize(): number {
    return 14;
  }

  getGridOptions(): { columns: number; min_columns: number; rows: string } {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static async getConfigElement(): Promise<HTMLElement> {
    await import("./editor");
    return document.createElement("bambu-printer-card-editor");
  }

  static getStubConfig(): CardConfig {
    return {
      type: `custom:${CARD_TAG}`,
      printer_entity: "",
      history_days: 7,
      show_camera: true,
    };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.handleHass();
  }

  firstUpdated(): void {
    void this.camera.ensure();
  }

  protected updated(changed: PropertyValues): void {
    if (!this.isConnected) return;
    if (changed.has("hass") || changed.has("config")) this.handleHass();
    if (this.flow.current === "history") this.records.ensureHistory();
  }

  // -------------------------------------------------------------------------
  // State and entity plumbing
  // -------------------------------------------------------------------------

  private get formatContext() {
    return localeContext(
      this.hass,
      this.config,
      resolveCurrency(this.printer?.price, this.config?.currency),
    );
  }

  private get status(): PrinterStatus {
    return printerStatus(this.printer);
  }

  /** Printer commands are shown; the printer may still refuse them. */
  private get showControls(): boolean {
    return this.config?.show_controls !== false;
  }

  private get focusedElement(): HTMLElement | undefined {
    const element = this.shadowRoot?.activeElement;
    return element instanceof HTMLElement ? element : undefined;
  }

  private handleHass(): void {
    if (!this.isConnected || !this.hass || !this.config) return;
    if (!this.config.printer_entity) {
      this.printer = null;
      return;
    }
    const next = resolvePrinter(this.hass.states, this.config, this.hass);
    if (next?.camera?.entity_id !== this.printer?.camera?.entity_id) this.camera.restart();
    if (!next) {
      if (this.printer) this.records.forget();
      this.printer = null;
      return;
    }
    this.printer = next;
    this.panels.settle();
    this.resetImageFailure(next);
    void this.camera.ensure();
    this.records.settle();
  }

  private resetImageFailure(printer: PrinterEntities): void {
    const url = this.coverUrl(printer);
    if (url && url !== this.lastCoverUrl) {
      this.lastCoverUrl = url;
      if (this.imageFailed) this.imageFailed = false;
    }
  }

  private coverUrl(printer = this.printer): string {
    const value = printer?.coverImage?.attributes?.entity_picture;
    return typeof value === "string" ? value : "";
  }

  // -------------------------------------------------------------------------
  // Dialogs and actions
  // -------------------------------------------------------------------------

  private openDialog(page: DialogPage, opener?: HTMLElement): void {
    if (this.flow.current === page) return;
    if (this.flow.active) this.flow.push(page);
    else this.flow.open(page, opener);
    if (page === "history") {
      void this.records.loadHistory();
    }
  }

  private moreInfo(entityId?: string | null): void {
    if (!entityId || !this.hass?.states[entityId]) return;
    if (this.flow.active) {
      this.flow.handoff(() => showEntityMoreInfo(this, entityId));
    } else {
      showEntityMoreInfo(this, entityId);
    }
  }

  private view(page: DialogPage): PanelView {
    switch (page) {
      case "history":
        return this.historyPanel.view();
      case "details":
        return this.detailsPanel.view();
      case "ams":
        return { title: "AMS", content: this.printer ? this.renderAmsPage() : noPrinter(), wide: true };
      case "preview":
        return { title: "Print preview", content: this.printer ? this.renderPreview() : noPrinter(), wide: true };
      default:
        return this.panels.view(page);
    }
  }

  private renderDialog() {
    const page = this.flow.current;
    if (!page) return nothing;
    const { equalFooter, describedBy, ...view } = this.view(page);
    return renderFamilyDialog(this.flow, {
      ...view,
      footerLayout: equalFooter ? "equal" : undefined,
      ariaDescribedBy: describedBy,
    });
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  render() {
    if (!this.config) return nothing;
    return html`
      <ha-card>
        <div class="outer">
          <div class="root family-tile-group">
            ${this.renderHeader()} ${this.renderNotices()}
            ${this.renderBody()}
          </div>
        </div>
      </ha-card>
      ${this.renderDialog()}
    `;
  }

  private renderNav(): TemplateResult | typeof nothing {
    if (!this.printer) return nothing;
    const items: {
      page: "control" | "ams" | "history" | "details";
      label: string;
      icon: string;
    }[] = [
      { page: "control", label: "Control", icon: "mdi:tune-variant" },
      { page: "ams", label: "AMS", icon: "mdi:palette-swatch-outline" },
      { page: "history", label: "History", icon: UI_ICONS.history },
      { page: "details", label: "Details", icon: UI_ICONS.details },
    ];
    const visible = items.filter((item) =>
      item.page === "ams" ? this.config?.show_ams !== false :
      item.page === "control" ? this.showControls : true);
    return html`<nav
      class="family-navigation"
      aria-label="Printer sections"
      style=${`--family-nav-columns:${visible.length}`}
    >
      ${visible.map(
        (item) => html`<button
          type="button"
          data-nav=${item.page}
          aria-haspopup="dialog"
          @click=${(event: MouseEvent) =>
            this.openDialog(item.page, event.currentTarget as HTMLElement)}
        >
          <ha-icon .icon=${item.icon} aria-hidden="true"></ha-icon>${item.label}
        </button>`,
      )}
    </nav>`;
  }

  private latestUpdate(printer: PrinterEntities): number | null {
    let latest: number | null = null;
    for (const entity of [
      printer.power,
      printer.progress,
      printer.nozzle,
      printer.bed,
      printer.chamber,
      printer.printer,
    ]) {
      const value = parseTime(entity?.last_updated);
      if (value !== null && (latest === null || value > latest)) latest = value;
    }
    return latest;
  }

  private renderHeader(): TemplateResult {
    const printer = this.printer;
    const status = this.status;
    const name = printer?.name || this.config?.name || "3D printer";
    const lastUpdated = printer ? this.latestUpdate(printer) : null;
    const subtitle = printer
      ? `Bambu Lab${lastUpdated ? " · updated " + formatRelative(lastUpdated) : ""}`
      : "Bambu Lab printer";
    const tone: Tone = printer
      ? statusTone(status)
      : this.hass?.states[this.config?.printer_entity ?? ""]
        ? "error"
        : "neutral";
    return html`<header class="family-header">
      <div class="family-brand">
        <ha-icon icon="mdi:printer-3d-nozzle" aria-hidden="true"></ha-icon>
      </div>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${name}</h1>
          ${stateChip({
            label: printer ? statusLabel(status) : this.config?.printer_entity ? "Unavailable" : "Setup",
            tone,
          })}
        </div>
        <div class="family-subtitle">${subtitle}</div>
      </div>
    </header>`;
  }

  private renderNotices(): TemplateResult | typeof nothing {
    if (!this.printer) return nothing;
    const printer = this.printer;
    const status = this.status;
    const notices: TemplateResult[] = [];
    const online = printer.online;
    const offline =
      status === "offline" ||
      status === "unavailable" ||
      (online && online.state === "off");
    if (offline) {
      notices.push(
        notice({
          message:
            status === "unavailable"
              ? "The printer is unavailable or offline. Readings may be stale and cost tracking is paused."
              : "The printer is offline. Readings may be stale and cost tracking is paused.",
          tone: "warning",
        }),
      );
    }
    const question = this.showControls ? this.panels.filamentQuestion() : nothing;
    if (question !== nothing) notices.push(question as TemplateResult);
    for (const { details, ...item } of printerNotices(printer, question !== nothing)) {
      notices.push(
        notice({
          ...item,
          ...(details ? { action: { label: "Details", onClick: () => this.openDialog("details") } } : {}),
        }),
      );
    }
    if (printer.door?.state === "on" && isPrintingStatus(status)) {
      notices.push(
        notice({
          message: "The enclosure door is open while printing.",
          tone: "warning",
        }),
      );
    }
    if (!notices.length) return nothing;
    return html`<div class="notices">${notices}</div>`;
  }

  private renderBody(): TemplateResult {
    if (!this.config?.printer_entity) {
      return this.renderSetup(
        "Connect a printer",
        "Select the Bambu Lab print status sensor in the card editor. The card discovers temperatures, AMS units, camera, images and power entities from the same entity prefix.",
        false,
      );
    }
    if (!this.printer) {
      const exists = !!this.hass?.states[this.config.printer_entity];
      return html`${this.renderAccessories()}${exists
        ? this.renderSetup(
            "Entity prefix not recognised",
            `The entity ${this.config.printer_entity} exists, but the related Bambu entities could not be derived. Set entity_prefix to the part before _print_status, for example h2d_0123456789abcdef.`,
            true,
          )
        : this.renderSetup(
            "Printer entity not found",
            `Home Assistant does not currently expose ${this.config.printer_entity}. Check the Bambu Lab integration, or select another print status sensor in the editor.`,
            true,
          )}`;
    }
    return html`<main class="panel" aria-label="overview panel">
        ${this.renderOverviewPage()}
      </main>
      ${this.renderNav()}`;
  }

  private renderAccessories(): TemplateResult {
    return html`<printer-accessory-controls
      .hass=${this.hass}
      .printerPowerEntity=${this.config?.printer_power_entity}
      .airPurifierEntity=${this.config?.air_purifier_entity}
      .lightEntity=${this.showControls
        ? this.printer?.controls.lights.find((light) => light.key === "chamber_light")?.entity.entity_id
        : undefined}
      .printerStatus=${this.status}
    ></printer-accessory-controls>`;
  }

  private renderOverviewPage(): TemplateResult {
    return html`
      ${this.renderOverviewGrid()} ${this.showControls ? this.panels.jobRow() : nothing}
      ${this.renderAccessories()} ${this.renderMetrics()}
      ${this.renderTelemetry()} ${this.historyPanel.powerTile()} ${this.renderAmsSummary()}
    `;
  }

  private renderAmsPage(): TemplateResult {
    if (this.config?.show_ams === false) {
      return html`<div class="empty-state">
        <strong>AMS is hidden</strong>
        <span>Set <code>show_ams: true</code> in the card editor to show AMS units.</span>
      </div>`;
    }
    const ams = this.renderAms();
    return html`<div class="ams-page">
      ${ams === nothing
        ? html`<div class="empty-state">
            <strong>No AMS detected</strong>
            <span
              >This printer has not reported an AMS unit. Loaded external spools
              would appear here.</span
            >
          </div>`
        : ams}
      ${this.showControls ? this.panels.dryingFeedback() : nothing}
      <p class="hint">
        ${this.showControls
          ? this.panels.trayHint()
          : "Tap a tray for its Home Assistant entity details."}
        Remaining filament is reported by the AMS; a 0% estimate is not the same as an empty tray.
      </p>
    </div>`;
  }

  private renderSetup(
    title: string,
    message: string,
    error: boolean,
  ): TemplateResult {
    return html`<section class="setup">
      <ha-icon
        .icon=${error ? "mdi:alert-circle-outline" : "mdi:printer-3d-nozzle-outline"}
        aria-hidden="true"
      ></ha-icon>
      <h2>${title}</h2>
      <p>${message}</p>
      <p>
        Configure it in Home Assistant's card editor, or use
        <code>printer_entity</code> in YAML.
      </p>
    </section>`;
  }

  private renderOverviewGrid(): TemplateResult {
    const camera = this.printer?.camera;
    const showCamera = !!this.config?.show_camera && !!camera;
    return html`<div class="overview-grid">
      ${this.renderHero()} ${showCamera ? this.camera.render() : nothing}
    </div>`;
  }

  private renderHero(): TemplateResult {
    const printer = this.printer as PrinterEntities;
    const status = this.status;
    const active = isActiveStatus(status);
    const last = this.records.lastCompletedSession();
    const hasLast = !active && !!last;
    const progress = active
      ? percent(entityNumber(printer.progress))
      : hasLast && last?.status === "finished"
        ? 100
        : 0;
    const quote = this.records.currentQuote();
    const task = active
      ? String(printer.task?.state || last?.task || "Current print")
      : hasLast
        ? String(last?.task || "Print")
        : "";
    const eyebrow = active
      ? status === "printing"
        ? "Now printing"
        : status === "preparing"
          ? "Preparing"
          : "Paused"
      : status === "finished" && hasLast
        ? "Last print finished"
        : hasLast
          ? "Last print"
          : status === "offline" || status === "unavailable"
            ? "Printer offline"
            : "Ready to print";
    const now = Date.now();
    const readyAt = printEndTime(status, printer.end, printer.remaining, now);
    const ready = formatReadyAt(readyAt, now, this.formatContext);
    const eta = active
      ? `${formatEta(remainingMs(printer.remaining))} left`
      : hasLast && last
        ? `Finished ${formatTime(last.end, this.formatContext)}`
        : status === "offline" || status === "unavailable"
          ? "Last known readings"
          : "Waiting for a print";
    const meta = active
      ? [
          printer.currentLayer && printer.totalLayers
            ? `Layer ${printer.currentLayer.state} / ${printer.totalLayers.state}`
            : null,
          printer.printWeight && available(printer.printWeight)
            ? `${formatNumber(entityNumber(printer.printWeight), 1, this.formatContext)} g`
            : null,
          printer.printLength && available(printer.printLength)
            ? `${formatNumber(entityNumber(printer.printLength), 1, this.formatContext)} m`
            : null,
          printer.speedProfile && available(printer.speedProfile)
            ? String(printer.speedProfile.state)
            : null,
        ].filter((value): value is string => !!value)
      : hasLast && last
        ? [
            formatDuration(last.end - last.start),
            quote ? formatEnergy(quote.energy, this.formatContext) : null,
            last.partialEnd ? "connection lost" : null,
          ].filter((value): value is string => !!value)
        : [
            status === "offline" || status === "unavailable"
              ? "Offline"
              : "Online",
            printer.serial || null,
          ].filter((value): value is string => !!value);
    const costLabel = active
      ? "Electricity cost · this print"
      : hasLast
        ? "Electricity cost · last print"
        : "Electricity cost";
    const costValue = !this.records.costConfigured
      ? "Not tracked"
      : quote
        ? quote.energy <= 0 && quote.gaps
          ? "No estimate"
          : quote.pricedEnergy <= 0 && quote.unpricedEnergy > 0
            ? "Unpriced"
            : this.records.cost(quote.cost)
        : active
          ? "Estimating…"
          : hasLast
            ? "No estimate"
            : "—";
    const costNote = !this.records.costConfigured
      ? "Add a power and price sensor in the editor."
      : quote
        ? `${formatEnergy(quote.energy, this.formatContext)} · ${
            quote.averagePrice !== null
              ? `avg ${formatPrice(quote.averagePrice, this.formatContext)} ${this.records.priceUnit}`
              : "no priced energy"
          }${coverageNote(quote)}`
        : active
          ? "Reading recorder history for this print."
          : "Open history to see earlier prints.";
    const glowInfo = statusGlow(status);
    const glow = buildGlow(
      {
        weak: `color-mix(in srgb, ${glowInfo.color} 7%, transparent)`,
        strong: `color-mix(in srgb, ${glowInfo.color} 13%, transparent)`,
      },
      glowInfo.mode,
      glowInfo.active,
    );
    const cover = this.coverUrl(printer);
    return html`<div class="hero-wrap family-tile-wrap">
      ${tileGlow(glow)}
      <section
        class="hero family-surface family-tile-face"
        style=${`--hero-accent:${heroAccent(status)}`}
        aria-label=${`${eyebrow}: ${task || "no active print"}`}
      >
        <div class="hero-top">
          <div class="hero-copy">
            <span class="eyebrow">${eyebrow}</span>
            <h2 class="hero-task ${task ? "" : "muted"}">
              ${task || "No active print"}
            </h2>
            ${active || hasLast
              ? html`<div class="hero-progress-row">
                    <strong class="hero-percent">
                      ${formatNumber(progress, 0, this.formatContext)}<small>%</small>
                    </strong>
                    <span class="hero-eta">
                      <span class="hero-remaining">${eta}</span>
                      ${readyAt !== null && ready
                        ? html`<time
                            class="hero-ready"
                            datetime=${new Date(readyAt).toISOString()}
                            title=${`Estimated ready ${formatDateTime(readyAt, this.formatContext)}`}
                            >${ready}</time
                          >`
                        : nothing}
                    </span>
                  </div>
                  ${levelMeter({
                    value: progress,
                    label: "Print progress",
                    role: "progressbar",
                    className: "progress-meter",
                  })}`
              : nothing}
            <div class="hero-meta">
              ${meta.length
                ? meta.map((value) => html`<span>${value}</span>`)
                : html`<span>${eta}</span>`}
            </div>
          </div>
          ${cover && !this.imageFailed
            ? html`<button
                class="hero-art"
                type="button"
                title="Open print preview"
                aria-label="Open print preview"
                aria-haspopup="dialog"
                @click=${(event: MouseEvent) =>
                  this.openDialog("preview", event.currentTarget as HTMLElement)}
              >
                <img
                  src=${cover}
                  alt=""
                  loading="lazy"
                  @error=${() => {
                    this.imageFailed = true;
                  }}
                />
                <span class="hero-art-expand" aria-hidden="true">
                  <ha-icon icon="mdi:arrow-expand" aria-hidden="true"></ha-icon>
                </span>
              </button>`
            : html`<div class="hero-art" aria-hidden="true">
                <ha-icon icon="mdi:printer-3d-nozzle-outline"></ha-icon>
              </div>`}
        </div>
        <div class="cost-panel">
          <button
            class="cost-button"
            type="button"
            aria-haspopup="dialog"
            aria-label=${`Electricity cost: ${costValue}. ${costNote} Open print cost history.`}
            @click=${(event: MouseEvent) =>
              this.openDialog("history", event.currentTarget as HTMLElement)}
          >
            <span class="cost-icon"
              ><ha-icon icon="mdi:flash-outline" aria-hidden="true"></ha-icon
            ></span>
            <span class="cost-copy">
              <span class="cost-label">${costLabel}</span>
              <strong class="cost-value ${quote ? "" : "muted"}"
                >${costValue}</strong
              >
              <span class="cost-note">${costNote}</span>
            </span>
            <ha-icon
              class="cost-chevron"
              .icon=${UI_ICONS.next}
              aria-hidden="true"
            ></ha-icon>
          </button>
        </div>
      </section>
    </div>`;
  }

  private metric(
    label: string,
    icon: string,
    value: string,
    unit: string,
    sub: string,
    unavailable = false,
    entityId?: string | null,
  ): TemplateResult {
    const content = html`<span class="family-metric-top"
        ><ha-icon .icon=${icon} aria-hidden="true"></ha-icon
        ><span class="family-metric-label">${label}</span></span
      >
      <span class="family-metric-value ${unavailable ? "missing family-unavailable" : ""}"
        >${unavailable ? UNAVAILABLE_TEXT : value}${!unavailable && unit
          ? html`<small>${unit}</small>`
          : nothing}</span
      >
      ${sub && !unavailable ? html`<span class="metric-sub">${sub}</span>` : nothing}`;
    const interactive = !!entityId && !!this.hass?.states[entityId];
    return interactive
      ? html`<button
          class="metric family-metric family-surface"
          type="button"
          data-metric=${label.toLowerCase()}
          aria-haspopup="dialog"
          aria-label=${`${label}: ${unavailable ? "unavailable" : `${value} ${unit}`}. Open entity details`}
          @click=${() => this.moreInfo(entityId)}
        >
          ${content}
        </button>`
      : html`<div
          class="metric family-metric family-surface"
          data-metric=${label.toLowerCase()}
        >
          ${content}
        </div>`;
  }

  private temperatureMetric(
    label: string,
    icon: string,
    valueEntity: PrinterEntities["bed"],
    targetEntity: PrinterEntities["bedTarget"],
    digits = 0,
  ): TemplateResult {
    const value = entityNumber(valueEntity);
    const target = entityNumber(targetEntity);
    const unit = unitOf(valueEntity) || "°C";
    const unavailable = !available(valueEntity) || value === null;
    return this.metric(
      label,
      icon,
      unavailable ? "—" : formatNumber(value, digits, this.formatContext),
      unavailable ? "" : unit,
      unavailable
        ? "Unavailable"
        : target === null
          ? targetEntity ? "Target unavailable" : ""
          : target > 0
            ? `Target ${formatNumber(target, digits, this.formatContext)} ${unitOf(targetEntity) || unit}`
            : "No target",
      unavailable,
      valueEntity?.entity_id,
    );
  }

  private renderMetrics(): TemplateResult {
    const printer = this.printer as PrinterEntities;
    const metrics: TemplateResult[] = [];
    metrics.push(
      this.temperatureMetric(
        "Bed",
        "mdi:radiator",
        printer.bed,
        printer.bedTarget,
      ),
    );
    const nozzle = printer.nozzle ?? printer.leftNozzle;
    const nozzleTarget = printer.nozzleTarget ?? printer.leftNozzleTarget;
    if (nozzle || printer.leftNozzle || printer.rightNozzle) {
      metrics.push(
        this.temperatureMetric(
          "Nozzle",
          "mdi:printer-3d-nozzle-heat",
          nozzle,
          nozzleTarget,
          0,
        ),
      );
    }
    if (printer.chamber) {
      metrics.push(
        this.temperatureMetric(
          "Chamber",
          "mdi:thermometer-lines",
          printer.chamber,
          printer.chamberTarget,
          0,
        ),
      );
    }
    if (printer.power) {
      const power = powerWatts(printer.power);
      metrics.push(
        this.metric(
          "Power",
          "mdi:flash",
          power === null ? "—" : formatNumber(power, 0, this.formatContext),
          power === null ? "" : "W",
          power === null
            ? "Unavailable"
            : isPrintingStatus(this.status)
              ? "Printing load"
              : "Printer load",
          power === null,
          printer.power.entity_id,
        ),
      );
    } else if (printer.price) {
      const price = pricePerKwh(printer.price);
      metrics.push(
        this.metric(
          "Price",
          "mdi:currency-eur",
          price === null ? "—" : formatPrice(price, this.formatContext),
          price === null ? "" : this.records.priceUnit,
          "Electricity price",
          price === null,
          printer.price.entity_id,
        ),
      );
    }
    return html`<div class="metrics family-metrics">${metrics}</div>`;
  }

  private telemetryCell(
    key: string,
    label: string,
    value: string,
    options: { entityId?: string | null; onClick?: () => void } = {},
  ): TemplateResult {
    const content = html`<span class="telemetry-label family-telemetry-label">${label}</span>
      <span class="telemetry-value family-telemetry-value">${value}</span>`;
    if (options.entityId && this.hass?.states[options.entityId]) {
      return html`<button
        class="telemetry-cell family-telemetry-cell"
        type="button"
        data-telemetry=${key}
        aria-haspopup="dialog"
        aria-label=${`${label}: ${value}. Open entity details`}
        @click=${() => this.moreInfo(options.entityId)}
      >
        ${content}
      </button>`;
    }
    if (options.onClick) {
      return html`<button
        class="telemetry-cell family-telemetry-cell"
        type="button"
        data-telemetry=${key}
        aria-haspopup="dialog"
        aria-label=${`${label}: ${value}. Open print history`}
        @click=${options.onClick}
      >
        ${content}
      </button>`;
    }
    return html`<div class="telemetry-cell family-telemetry-cell" data-telemetry=${key}>${content}</div>`;
  }

  private renderTelemetry(): TemplateResult | typeof nothing {
    const printer = this.printer as PrinterEntities;
    const cells: TemplateResult[] = [];
    if (printer.current) {
      cells.push(
        this.telemetryCell(
          "current",
          "Current",
          formatCurrent(currentAmps(printer.current), this.formatContext),
          { entityId: printer.current.entity_id },
        ),
      );
    }
    if (printer.voltage) {
      cells.push(
        this.telemetryCell(
          "voltage",
          "Voltage",
          formatVoltage(asNumber(printer.voltage.state), this.formatContext),
          { entityId: printer.voltage.entity_id },
        ),
      );
    }
    if (printer.price) {
      cells.push(
        this.telemetryCell(
          "price",
          "Electricity price",
          `${formatPrice(pricePerKwh(printer.price), this.formatContext)} ${this.records.priceUnit}`,
          { entityId: printer.price.entity_id },
        ),
      );
    }
    const quote = this.records.currentQuote();
    if (quote) {
      cells.push(
        this.telemetryCell(
          "energy",
          isActiveStatus(this.status) ? "Energy · this print" : "Energy · last print",
          formatEnergy(quote.energy, this.formatContext),
          { onClick: () => this.openDialog("history") },
        ),
      );
    }
    if (!cells.length) return nothing;
    return html`<div class="telemetry family-telemetry family-surface">${cells}</div>`;
  }

  private spoolButton(options: {
    id: string;
    label: string;
    name: string;
    type: string;
    colors: string[];
    remain: number | null;
    remainEnabled: boolean;
    empty: boolean;
    active: boolean;
  }): TemplateResult {
    const remain =
      options.remainEnabled && options.remain !== null && options.remain >= 0
        ? Math.min(100, options.remain)
        : null;
    const meta = [
      options.empty ? "No filament" : options.type || null,
      remain !== null ? `${formatNumber(remain, 0, this.formatContext)}%` : null,
      options.active ? "Active" : null,
    ].filter((value): value is string => !!value);
    const aria = [
      options.label,
      options.empty ? "empty" : options.name,
      remain !== null ? `${formatNumber(remain, 0, this.formatContext)} percent remaining` : null,
      options.active ? "active" : null,
    ]
      .filter((value): value is string => !!value)
      .join(", ");
    return html`<button
      class="tray ${options.active ? "active" : ""} ${options.empty ? "empty" : ""}"
      type="button"
      title=${aria}
      aria-label=${`${aria}. Open filament details`}
      aria-haspopup="dialog"
      @click=${() => this.showControls ? this.panels.openSpool(options.id) : this.moreInfo(options.id)}
    >
      <span
        class="tray-swatch ${options.colors.length ? "" : "none"}"
        style=${swatchStyle(options.colors)}
        aria-hidden="true"
      ></span>
      <span class="tray-copy">
        <span class="tray-name">${options.name}</span>
        <span class="tray-meta">${meta.join(" · ")}</span>
      </span>
      ${remain !== null
        ? html`<span class="tray-bar" aria-hidden="true"
            ><span style=${`width:${remain}%`}></span
          ></span>`
        : nothing}
    </button>`;
  }

  private trayButton(tray: AmsTray, unitLabel: string): TemplateResult {
    return this.spoolButton({
      id: tray.id,
      label: `${unitLabel} tray ${tray.slot}`,
      name: tray.name,
      type: tray.type,
      colors: tray.colors,
      remain: tray.remain,
      remainEnabled: tray.remainEnabled,
      empty: tray.empty,
      active: tray.active,
    });
  }

  private amsSummaryTile(unit: AmsUnit): TemplateResult {
    const focus =
      unit.trays.find((tray) => tray.active) ??
      [...unit.trays]
        .filter((tray) => !tray.empty)
        .sort((a, b) => (b.remain ?? -1) - (a.remain ?? -1))[0] ??
      null;
    const loaded = unit.trays.filter((tray) => !tray.empty).length;
    const environment = [
      unit.temperature
        ? formatTemperature(entityNumber(unit.temperature), this.formatContext)
        : null,
      unit.humidity ? formatPercent(entityNumber(unit.humidity), this.formatContext) : null,
    ]
      .filter((value): value is string => !!value)
      .join(" · ");
    const remain = remainText(focus, this.formatContext);
    const meta = focus
      ? [focus.type || null, remain, focus.active ? "Active" : null]
          .filter((value): value is string => !!value)
          .join(" · ")
      : "No active tray";
    return html`<button
      class="ams-summary-tile family-surface"
      type="button"
      aria-label=${`Open ${unit.label} details`}
      aria-haspopup="dialog"
      @click=${(event: MouseEvent) => this.openDialog("ams", event.currentTarget as HTMLElement)}
    >
      <span class="ams-summary-head">
        <span class="ams-name">${unit.label}</span>
        ${unit.active
          ? stateChip({ label: "Active", tone: "accent", className: "ams-state" })
          : nothing}
        ${environment ? html`<span class="ams-env">${environment}</span>` : nothing}
      </span>
      <span class="ams-summary-tray">
        <span
          class="tray-swatch ${focus?.colors.length ? "" : "none"}"
          style=${swatchStyle(focus?.colors ?? [])}
          aria-hidden="true"
        ></span>
        <span class="ams-summary-copy">
          <strong>${focus ? focus.name : "No filament loaded"}</strong>
          <small>${meta}</small>
        </span>
      </span>
      <span class="ams-summary-dots" aria-hidden="true">
        ${unit.trays.map(
          (tray) => html`<span
            class="ams-dot ${tray.active ? "active" : ""} ${tray.empty
              ? "empty"
              : ""} ${tray.colors.length ? "" : "none"}"
            style=${swatchStyle(tray.colors)}
            title=${tray.name}
          ></span>`,
        )}
        <span class="ams-summary-loaded">${loaded}/${unit.trays.length} loaded</span>
      </span>
    </button>`;
  }

  private externalSummaryTile(spools: ExternalSpool[]): TemplateResult {
    const focus =
      spools.find((spool) => spool.active) ??
      [...spools]
        .filter((spool) => !spool.empty)
        .sort((a, b) => (b.remain ?? -1) - (a.remain ?? -1))[0] ??
      spools[0];
    const loaded = spools.filter((spool) => !spool.empty).length;
    return html`<button
      class="ams-summary-tile family-surface"
      type="button"
      aria-label="Open external spool details"
      aria-haspopup="dialog"
      @click=${(event: MouseEvent) => this.openDialog("ams", event.currentTarget as HTMLElement)}
    >
      <span class="ams-summary-head">
        <span class="ams-name">External</span>
        ${focus?.active
          ? stateChip({ label: "Active", tone: "accent", className: "ams-state" })
          : nothing}
        <span class="ams-env">${loaded}/${spools.length} loaded</span>
      </span>
      <span class="ams-summary-tray">
        <span
          class="tray-swatch ${focus?.colors.length ? "" : "none"}"
          style=${swatchStyle(focus?.colors ?? [])}
          aria-hidden="true"
        ></span>
        <span class="ams-summary-copy">
          <strong>${focus && !focus.empty ? focus.name : "No filament loaded"}</strong>
          <small>${focus && !focus.empty
            ? [focus.type || null, remainText(focus, this.formatContext), focus.active ? "Active" : null]
              .filter((value): value is string => !!value)
              .join(" · ")
            : "External spool"}</small>
        </span>
      </span>
    </button>`;
  }

  private renderAmsSummary(): TemplateResult | typeof nothing {
    if (!this.config?.show_ams || !this.printer) return nothing;
    const units = this.printer.ams;
    const external = this.printer.external.filter(
      (spool) => !spool.empty || spool.active,
    );
    if (!units.length && !external.length) return nothing;
    return html`<section class="ams-summary">
      <div class="section-title">
        <h2>AMS</h2>
        <button
          class="ams-all"
          type="button"
          aria-haspopup="dialog"
      @click=${(event: MouseEvent) => this.openDialog("ams", event.currentTarget as HTMLElement)}
        >
          All trays<ha-icon .icon=${UI_ICONS.next} aria-hidden="true"></ha-icon>
        </button>
      </div>
      <div class="ams-summary-grid">
        ${units.map((unit) => this.amsSummaryTile(unit))}
        ${external.length ? this.externalSummaryTile(external) : nothing}
      </div>
    </section>`;
  }

  private renderAms(): TemplateResult | typeof nothing {
    if (!this.config?.show_ams || !this.printer) return nothing;
    const units = this.printer.ams;
    // An empty external spool is where its filament gets set, so it shows once that is possible.
    const editable = this.showControls && controlState(this.printer) === "ready";
    const visibleExternal = this.printer.external.filter(
      (spool) => !spool.empty || spool.active || (editable && !!spool.deviceId),
    );
    if (!units.length && !visibleExternal.length) return nothing;
    const slots = units.reduce((total, unit) => total + unit.trays.length, 0);
    const summary =
      units.length > 0
        ? `${units.length} unit${units.length > 1 ? "s" : ""} · ${slots} slot${slots === 1 ? "" : "s"}`
        : "External filament";
    return html`<section class="ams-section">
      <div class="section-title">
        <h2>AMS</h2>
        ${stateChip({ label: summary, className: "section-chip" })}
      </div>
      <div class="ams-grid">
        ${units.map((unit) => {
          const temperature = formatTemperature(
            entityNumber(unit.temperature), this.formatContext,
          );
          const humidity = formatPercent(entityNumber(unit.humidity), this.formatContext);
          const environment = [
            unit.temperature ? temperature : null,
            unit.humidity ? humidity : null,
          ]
            .filter((value): value is string => !!value)
            .join(" · ");
          return html`<section
            class="ams-card family-surface"
            aria-label=${unit.label}
          >
            <div class="ams-head">
              <span class="ams-name">${unit.label}</span>
              ${unit.active
                ? stateChip({ label: "Active", tone: "accent", className: "ams-state" })
                : nothing}
              ${environment
                ? html`<span class="ams-env">${environment}</span>`
                : nothing}
            </div>
            ${unit.drying
              ? stateChip({
                  label: `Drying${unit.dryingRemaining && unit.dryingRemaining > 0
                    ? ` · ${formatDuration(unit.dryingRemaining * 60_000)}`
                    : ""}`,
                  icon: "mdi:hair-dryer-outline",
                  tone: "warning",
                  className: "ams-drying",
                })
              : nothing}
            ${this.panels.unitDetails(unit, this.showControls)}
            <div class="trays">
              ${unit.trays.map((tray) => this.trayButton(tray, unit.label))}
            </div>
          </section>`;
        })}
        ${visibleExternal.length
          ? html`<section
              class="ams-card family-surface external-card"
              aria-label="External filament"
            >
              <div class="ams-head">
                <span class="ams-name"
                  >${visibleExternal.length > 1
                    ? "External spools"
                    : "External spool"}</span
                >
                <span class="ams-env"
                  >${visibleExternal.filter((spool) => spool.active).length
                    ? "Active"
                    : visibleExternal.some((spool) => !spool.empty) ? "Loaded" : "Empty"}</span
                >
              </div>
              <div class="external-grid">
                ${visibleExternal.map((spool) => this.externalButton(spool))}
              </div>
            </section>`
          : nothing}
      </div>
    </section>`;
  }

  private externalButton(spool: ExternalSpool): TemplateResult {
    return this.spoolButton({
      id: spool.id,
      label: spool.label,
      name: spool.name,
      type: spool.type,
      colors: spool.colors,
      remain: spool.remain,
      remainEnabled: spool.remainEnabled,
      empty: spool.empty,
      active: spool.active,
    });
  }

  private renderPreview(): TemplateResult {
    const cover = this.coverUrl();
    const task = this.printer?.task?.state;
    return html`<div class="preview-dialog">
      ${cover && !this.imageFailed
        ? html`<img
            class="preview-large"
            src=${cover}
            alt="Print preview"
            @error=${() => {
              this.imageFailed = true;
            }}
          />`
        : html`<div class="empty-state">
            <strong>Print preview unavailable</strong>
            <span>The Bambu cover image is not available for this print.</span>
          </div>`}
      <p class="preview-caption">
        ${task || "Print preview"}
      </p>
    </div>`;
  }

}

/** Remaining filament as a locale percentage; disabled or unknown (-1) readings are omitted. */
function remainText(
  spool: { remain: number | null; remainEnabled: boolean } | null | undefined,
  context: ReturnType<typeof localeContext>,
): string | null {
  if (!spool || !spool.remainEnabled || spool.remain === null || spool.remain < 0) return null;
  return `${formatNumber(Math.min(100, spool.remain), 0, context)}%`;
}


declare global {
  interface HTMLElementTagNameMap {
    "bambu-printer-card": BambuPrinterCard;
  }
}
