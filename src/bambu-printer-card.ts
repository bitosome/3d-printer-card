import {
  LitElement,
  html,
  nothing,
  type PropertyValues,
  type TemplateResult,
} from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  FamilyChartController,
  FamilyFlowController,
  designTokens,
  renderFamilyDialog,
  showEntityMoreInfo,
} from "@bitosome/ha-card-ui";
import "./accessory-controls";
import { CameraView } from "./camera-view";
import { PrinterControlPanels } from "./control-panels";
import { DetailsPanel } from "./details-panel";
import { FilamentPanel } from "./filament-panel";
import { HistoryPanel } from "./history-panel";
import { OverviewPanel } from "./overview";
import { showsControls, type CommandContext, type DialogPage, type PanelContext, type PanelView, type PrintContext } from "./panels";
import { powerChartId } from "./power-chart";
import { PrintLibrary } from "./print-library";
import { PrintRecords } from "./print-records";
import { PrintsPanel } from "./prints-panel";
import { StartPanel } from "./start-panel";
import { cardStyles } from "./styles";
import { formatPower, localeContext, powerWatts, printerStatus, resolveCurrency, resolvePrinter, validateConfig } from "./model";
import type { CardConfig, HomeAssistant, PrinterEntities } from "./types";

const CARD_TAG = "bambu-printer-card";

@customElement(CARD_TAG)
export class BambuPrinterCard extends LitElement {
  static styles = [designTokens, cardStyles];

  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: CardConfig;
  @state() private printer: PrinterEntities | null = null;

  /** What had the keyboard focus before the card was drawn again. */
  private focusBefore?: { element: HTMLElement; section: Element | null };

  private context: PanelContext = {
    hass: () => this.hass,
    config: () => this.config,
    printer: () => this.printer,
    format: () => this.formatContext,
    printTitle: (task, begun, ended) => this.library.title(task, begun, ended),
    open: (page, opener) => this.openDialog(page, opener ?? this.focusedElement),
    moreInfo: (entityId) => this.moreInfo(entityId),
  };
  private camera = new CameraView(this, { ...this.context, flow: () => this.flow });
  private flow: FamilyFlowController<DialogPage> = new FamilyFlowController<DialogPage>(this, {
    guard: (_intent, page) => page === "filament" ? this.filamentPanel.guard() : undefined,
    onClose: () => {
      this.controlPanel.closed();
      this.filamentPanel.closed();
      this.printsPanel.closed();
      this.startPanel.closed();
      this.historyPanel.closed();
      this.detailsPanel.closed();
    },
  });
  private controlPanel: PrinterControlPanels = new PrinterControlPanels(this, this.flow, this.context);
  private commandContext: CommandContext = {
    ...this.context,
    commands: this.controlPanel.commands,
    confirm: (confirmation, opener) => this.controlPanel.confirm(confirmation, opener),
    leave: (pages) => this.controlPanel.leave(pages),
    feedback: (...sections) => this.controlPanel.feedback(...sections),
  };
  private filamentPanel: FilamentPanel = new FilamentPanel(this, {
    ...this.commandContext,
    question: () => this.controlPanel.filamentQuestion(),
  });
  private charts = new FamilyChartController(this);
  private records = new PrintRecords(this, {
    ...this.context,
    historyOpen: () => this.flow.current === "history",
    // A pointer pass or key press picked a past bucket; fresh data follows now again.
    loaded: (chart) => this.charts.select(powerChartId(chart), undefined),
  });
  private library = new PrintLibrary(this, this.context);
  private printContext: PrintContext = {
    ...this.commandContext,
    library: this.library,
    choosePrint: (print, opener) => {
      this.startPanel.choose(print);
      this.openDialog("start", opener ?? this.focusedElement);
    },
  };
  private printsPanel: PrintsPanel = new PrintsPanel(this, this.printContext);
  private startPanel: StartPanel = new StartPanel(this, this.printContext);
  private historyPanel: HistoryPanel = new HistoryPanel(this, { ...this.context, records: this.records, charts: this.charts });
  private detailsPanel: DetailsPanel = new DetailsPanel(this, {
    ...this.context,
    records: this.records,
    powerChart: () => this.historyPanel.powerTile(),
  });
  private overview = new OverviewPanel(this, {
    ...this.printContext,
    records: this.records,
    controls: this.controlPanel,
    prints: this.printsPanel,
    camera: () => this.camera.render(),
  });

  setConfig(config: CardConfig): void {
    const next = validateConfig(config);
    const previous = JSON.stringify(this.config);
    this.config = next;
    if (previous === JSON.stringify(next)) return;
    this.flow.forceClose(false);
    this.controlPanel.reset();
    this.filamentPanel.reset();
    this.camera.reset();
    this.records.reset();
    this.library.reset();
    this.overview.reset();
    this.printer = null;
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

  protected willUpdate(): void {
    const element = this.focusedElement;
    this.focusBefore = element && { element, section: element.closest("section") };
  }

  protected updated(changed: PropertyValues): void {
    if (!this.isConnected) return;
    this.keepFocus();
    if (changed.has("hass") || changed.has("config")) this.handleHass();
    if (this.flow.current === "history") this.records.ensureHistory();
    if (this.flow.current === "start") this.startPanel.settle();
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

  private get focusedElement(): HTMLElement | undefined {
    const element = this.shadowRoot?.activeElement;
    return element instanceof HTMLElement ? element : undefined;
  }

  /** A button can go away with its own command, such as Set. The keyboard then goes on from the heading above it. */
  private keepFocus(): void {
    const before = this.focusBefore;
    if (!before || before.element.isConnected || this.focusedElement) return;
    const heading = before.section?.isConnected
      ? before.section.querySelector<HTMLElement>("h2, h3, .family-disclosure-toggle")
      : this.renderRoot.querySelector<HTMLElement>("dialog [data-family-heading]")
        ?? this.renderRoot.querySelector<HTMLElement>(".hero-task");
    if (!heading) return;
    if (heading.localName !== "button") heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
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
    this.controlPanel.settle();
    void this.camera.ensure();
    this.records.settle();
    this.library.settle();
  }

  // -------------------------------------------------------------------------
  // Dialogs and actions
  // -------------------------------------------------------------------------

  private openDialog(page: DialogPage, opener?: HTMLElement): void {
    if (this.flow.current === page) return;
    if (this.flow.active) this.flow.push(page);
    else this.flow.open(page, opener);
    if (page === "history") void this.records.loadHistory();
    if (page === "prints") void this.library.load();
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
      case "preview":
        return this.overview.previewView();
      case "prints":
      case "timelapse":
        return this.printsPanel.view(page);
      case "start":
        return this.startPanel.view();
      case "ams":
      case "tray":
      case "drying":
      case "filament":
        return this.filamentPanel.view(page);
      default:
        return this.controlPanel.view(page);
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
            ${this.overview.header()} ${this.overview.notices()}
            ${this.renderBody()}
          </div>
        </div>
      </ha-card>
      ${this.renderDialog()}
    `;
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
    return this.overview.body(this.renderAccessories());
  }

  private renderAccessories(): TemplateResult {
    const power = powerWatts(this.printer?.power ?? null);
    return html`<printer-accessory-controls
      .hass=${this.hass}
      .printerPowerEntity=${this.config?.printer_power_entity}
      .airPurifierEntity=${this.config?.air_purifier_entity}
      .powerReading=${power === null ? undefined : formatPower(power, this.formatContext)}
      .lightEntity=${showsControls(this.config)
        ? this.printer?.controls.lights.find((light) => light.key === "chamber_light")?.entity.entity_id
        : undefined}
      .printerStatus=${printerStatus(this.printer)}
    ></printer-accessory-controls>`;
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
}

declare global {
  interface HTMLElementTagNameMap {
    "bambu-printer-card": BambuPrinterCard;
  }
}
