import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import { UI_ICONS, UNAVAILABLE_TEXT, disclosure, factRow, navigationRow, rowDisc } from "@bitosome/ha-card-ui";
import { helperReason } from "./bambu-control";
import { ICONS } from "./icons";
import {
  asNumber,
  available,
  currentAmps,
  currentError,
  energyKwh,
  entityNumber,
  formatCurrent,
  formatDateTime,
  formatDuration,
  formatEnergy,
  formatNumber,
  formatPercent,
  formatPower,
  formatPrice,
  formatRelative,
  formatTemperature,
  formatVoltage,
  heatGoal,
  heatingWords,
  hmsErrors,
  humanize,
  isActiveStatus,
  latestUpdate,
  parseTime,
  powerWatts,
  pricePerKwh,
  printerStatus,
  severityLabel,
  severityTone,
  statusLabel,
  unitOf,
  type Tone,
} from "./model";
import { noPrinter, type PanelContext, type PanelView } from "./panels";
import type { PrintRecords } from "./print-records";
import { isCalibrating } from "./prints";
import { litTile, measured } from "./tiles";
import type { HassEntity, PrinterEntities, Quote } from "./types";

export interface DetailsContext extends PanelContext {
  records: PrintRecords;
  /** The last 24 hours of power, or nothing without a meter. */
  powerChart(): TemplateResult | typeof nothing;
}

/** The details page: every reading of the printer, grouped, current problems first. */
export class DetailsPanel {
  /** The long lists that are open. */
  private unfolded = new Set<string>();

  constructor(
    private host: Pick<ReactiveControllerHost, "requestUpdate">,
    private context: DetailsContext,
  ) {}

  /** The dialog has closed. */
  closed(): void {
    this.unfolded.clear();
  }

  view(): PanelView {
    return { title: "Printer details", content: this.context.printer() ? this.content() : noPrinter() };
  }

  private dataRow(label: string, value: string, entityId?: string | null): TemplateResult {
    // Missing readings say Unavailable rather than a bare dash.
    const missing = value === "—";
    if (missing) value = UNAVAILABLE_TEXT;
    return factRow({
      label, value, missing,
      ...(entityId && this.context.hass()?.states[entityId]
        ? {
            hasPopup: "dialog" as const,
            ariaLabel: `${label}: ${value}. Open entity details`,
            onClick: () => this.context.moreInfo(entityId),
          }
        : {}),
    });
  }

  /** What the printer complains about, with a link to Bambu Lab's help or to the sensor. */
  private problemRow(options: {
    label: string; message: string; code: string; tone: Tone; entityId?: string | null; url?: string | null;
  }): TemplateResult {
    const { label, message, code, tone, url } = options;
    const text = [message, code].filter(Boolean).join(" · ") || "No text";
    const content = html`${rowDisc({
        icon: tone === "error" ? "mdi:alert-octagon-outline" : tone === "warning" ? "mdi:alert-outline" : ICONS.reminder, tone,
      })}
      <span class="problem-copy"><small>${label}</small><span>${message || code || "No text"}</span>${message && code
        ? html`<small>${code}</small>` : nothing}</span>`;
    if (url) {
      return html`<a
        class="problem-row"
        href=${url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${`${label}: ${text}. Open Bambu Lab help in a new tab`}
      >
        ${content}<ha-icon .icon=${"mdi:open-in-new"} aria-hidden="true"></ha-icon>
      </a>`;
    }
    const { entityId } = options;
    return entityId && this.context.hass()?.states[entityId]
      ? html`<button
          class="problem-row"
          type="button"
          aria-haspopup="dialog"
          aria-label=${`${label}: ${text}. Open entity details`}
          @click=${() => this.context.moreInfo(entityId)}
        >
          ${content}<ha-icon .icon=${UI_ICONS.next} aria-hidden="true"></ha-icon>
        </button>`
      : html`<div class="problem-row">${content}</div>`;
  }

  /** One reading as a tile; it opens its entity where there is one. */
  private readingTile(options: {
    label: string;
    shortLabel?: string;
    icon: string;
    /** Formatted, with its unit; a dash when it is missing. */
    text: string;
    note?: string;
    spokenNote?: string;
    entity?: HassEntity | null;
    on?: boolean;
    activeTone?: "heat" | "active";
  }): TemplateResult {
    const { text, entity, label, icon, shortLabel, note, on, activeTone } = options;
    const spoken = [text === "—" ? UNAVAILABLE_TEXT.toLowerCase() : text, options.spokenNote ?? note].filter(Boolean).join(", ");
    return litTile({
      label, shortLabel, icon, on, activeTone,
      ...measured(text, note),
      ...(entity
        ? {
            hasPopup: "dialog" as const,
            ariaLabel: `${label}: ${spoken}. Open entity details`,
            onClick: () => this.context.moreInfo(entity.entity_id),
          }
        : {}),
    });
  }

  /** A sensor the printer does not have leaves no tile. */
  private heatTile(
    label: string, icon: string, entity: HassEntity | null, target: HassEntity | null, shortLabel?: string,
  ): TemplateResult | typeof nothing {
    if (!entity) return nothing;
    const format = this.context.format();
    const goal = heatGoal(target);
    const wanted = goal ? formatTemperature(goal, format) : "";
    const known = available(entity);
    return this.readingTile({
      label, shortLabel, icon, entity,
      text: formatTemperature(entityNumber(entity), format),
      note: wanted ? `${known ? "of" : "target"} ${wanted}` : undefined, spokenNote: wanted ? `target ${wanted}` : heatingWords(target),
      on: !!wanted && known, activeTone: "heat",
    });
  }

  private fanTile(label: string, entity: HassEntity | null): TemplateResult | typeof nothing {
    if (!entity) return nothing;
    const speed = entityNumber(entity);
    return this.readingTile({
      label, icon: ICONS.fan, entity, text: formatPercent(speed, this.context.format()), on: !!speed, activeTone: "active",
    });
  }

  /**
   * Only what is set in the card editor; a meter that is set but silent says so. The tariffs come
   * last, in halves: their value and unit are too long for a third of a phone.
   */
  private powerTiles(printer: PrinterEntities, quote: Quote | null): (TemplateResult | typeof nothing)[] {
    const { records } = this.context;
    const config = this.context.config();
    const format = this.context.format();
    const price = (value: number | null | undefined) => value === null || value === undefined
      ? "—" : `${formatPrice(value, format)} ${records.priceUnit}`;
    const tile = (configured: unknown, options: Parameters<DetailsPanel["readingTile"]>[0]) =>
      configured ? this.readingTile(options) : nothing;
    return [
      tile(records.costConfigured, {
        label: "Current print cost", shortLabel: "Print cost", icon: ICONS.cost, text: quote ? records.cost(quote.cost) : "—",
      }),
      tile(config?.power_entity || config?.energy_entity, {
        label: "Energy", icon: ICONS.power, text: quote ? formatEnergy(quote.energy, format) : "—",
      }),
      tile(config?.power_entity, {
        label: "Power", icon: ICONS.power, entity: printer.power, text: formatPower(powerWatts(printer.power), format),
      }),
      tile(config?.current_entity, {
        label: "Current", icon: "mdi:current-ac", entity: printer.current, text: formatCurrent(currentAmps(printer.current), format),
      }),
      tile(config?.voltage_entity, {
        label: "Voltage", icon: "mdi:sine-wave", entity: printer.voltage, text: formatVoltage(asNumber(printer.voltage?.state), format),
      }),
      tile(config?.energy_entity, {
        label: "Plug energy total", shortLabel: "Plug total", icon: ICONS.energy, entity: printer.energy,
        text: this.meterText(printer.energy),
      }),
      tile(records.costConfigured, {
        label: "Average tariff", shortLabel: "Avg tariff", icon: ICONS.price, text: price(quote?.averagePrice),
      }),
      tile(config?.price_entity, {
        label: "Tariff now", icon: ICONS.price, entity: printer.price, text: price(printer.price && pricePerKwh(printer.price)),
      }),
    ];
  }

  /** The whole count of the plug. From 100 kWh its decimals say little and break the line in a narrow tile. */
  private meterText(energy: HassEntity | null): string {
    const total = energyKwh(energy);
    const format = this.context.format();
    if (total !== null && total >= 100) return `${formatNumber(total, 0, format)} kWh`;
    return energy ? formatEnergy(total, format) : "—";
  }

  /** `pair`: the last two stand in halves, however many there are. */
  private tiles(title: string, tiles: (TemplateResult | typeof nothing)[], pair = false): TemplateResult | typeof nothing {
    const shown = tiles.filter((tile) => tile !== nothing);
    if (!shown.length) return nothing;
    const grids = pair && shown.length % 3 === 0 ? [shown.slice(0, -2), shown.slice(-2)] : [shown];
    return html`<section class="tile-section" aria-label=${title}>
      <h3 class="family-section-title">${title}</h3>
      ${grids.map((grid) => html`<div class="family-tile-grid">${grid}</div>`)}
    </section>`;
  }

  /** A row for a sensor that many printers lack; absent or silent sensors leave no row. */
  private optionalRow(
    label: string,
    entity: HassEntity | null,
    value = humanize(entity?.state),
  ): TemplateResult | typeof nothing {
    return entity && available(entity) ? this.dataRow(label, value, entity.entity_id) : nothing;
  }

  private extruderText(tray: HassEntity | null, sensor: HassEntity | null): string {
    if (available(tray)) return String(tray?.state);
    return sensor?.state === "on" ? "Filament present" : "None";
  }

  private storageText(printer: PrinterEntities): string {
    const format = this.context.format();
    const size = (entity: HassEntity | null) =>
      `${formatNumber(entityNumber(entity), 1, format)} ${unitOf(entity)}`.trim();
    return available(printer.storageTotal)
      ? `${size(printer.storageFree)} free of ${size(printer.storageTotal)}`
      : `${size(printer.storageFree)} free`;
  }

  private group(
    title: string,
    rows: (TemplateResult | typeof nothing)[],
    folded?: { icon: string; note?: string },
  ): TemplateResult | typeof nothing {
    if (rows.every((row) => row === nothing)) return nothing;
    // A long list to look something up in. An absent row keeps its place, so the focus never moves to another one.
    if (folded) {
      return disclosure({
        label: title,
        secondary: folded.note,
        icon: folded.icon,
        expanded: this.unfolded.has(title),
        onToggle: () => {
          if (!this.unfolded.delete(title)) this.unfolded.add(title);
          this.host.requestUpdate();
        },
        content: html`<div class="family-facts">${rows}</div>`,
      });
    }
    return html`<section class="family-surface family-group"><h3>${title}</h3>${rows}</section>`;
  }

  private content(): TemplateResult {
    const { records } = this.context;
    const format = this.context.format();
    const printer = this.context.printer() as PrinterEntities;
    // The job above it is whatever the printer did last.
    const quote = records.currentQuote(true);
    const start = parseTime(printer.start?.state);
    const task = this.context.printTitle(printer.task?.state, start) || "—";
    const progress = entityNumber(printer.progress);
    const end = parseTime(printer.end?.state);
    const now = Date.now();
    const status = printerStatus(printer);
    const state = isCalibrating(printer) && status !== "paused" ? "Calibrating" : statusLabel(status);
    const active = isActiveStatus(status);
    // After a calibration the printer does not tell when it ended.
    const until = active ? now : end;
    const elapsed = start && until ? formatDuration(until - start) : "—";
    const planned = start && end ? formatDuration(end - start) : null;
    const errors = hmsErrors(printer.hms);
    const error = currentError(printer);
    const rawObjects = printer.printableObjects?.attributes?.objects;
    const objectNames =
      rawObjects && typeof rawObjects === "object"
        ? Object.values(rawObjects as Record<string, unknown>)
            .filter((value): value is string => typeof value === "string" && !!value)
        : [];
    const objects = objectNames.length
      ? objectNames.join(", ")
      : printer.printableObjects?.state ?? "—";
    return html`<div class="modal-content family-tile-group">
      ${error
        ? this.group("Print error", [this.problemRow({
            label: error.cancelled ? "Cancelled" : "Error", message: error.message, code: error.code,
            tone: error.cancelled ? "neutral" : "error", entityId: printer.printError?.entity_id,
          })])
        : nothing}
      ${this.group("Printer messages", errors.map((item) => this.problemRow({
        label: severityLabel(item.severity), message: item.message, code: item.code, tone: severityTone(item.severity), url: item.url,
      })))}
      ${this.group("Print job", [
        this.dataRow("State", state, printer.printer.entity_id),
        this.dataRow("Task", task, printer.task?.entity_id),
        this.dataRow("Stage", humanize(printer.stage?.state), printer.stage?.entity_id),
        this.dataRow(
          "Progress",
          progress === null ? "—" : formatPercent(progress, format),
          printer.progress?.entity_id,
        ),
        this.dataRow(
          "Layer",
          printer.currentLayer && printer.totalLayers
            ? `${printer.currentLayer.state} / ${printer.totalLayers.state}`
            : "—",
          printer.currentLayer?.entity_id,
        ),
        this.dataRow("Started", formatDateTime(start, format), printer.start?.entity_id),
        this.dataRow("Ends", formatDateTime(end, format), printer.end?.entity_id),
        this.dataRow("Elapsed", elapsed),
        this.dataRow(
          "Weight",
          printer.printWeight
            ? `${formatNumber(entityNumber(printer.printWeight), 1, format)} ${unitOf(printer.printWeight) || "g"}`
            : "—",
          printer.printWeight?.entity_id,
        ),
        this.dataRow(
          "Filament length",
          printer.printLength
            ? `${formatNumber(entityNumber(printer.printLength), 1, format)} ${unitOf(printer.printLength) || "m"}`
            : "—",
          printer.printLength?.entity_id,
        ),
        this.dataRow("Bed type", humanize(printer.bedType?.state), printer.bedType?.entity_id),
        this.dataRow("Speed profile", humanize(printer.speedProfile?.state), printer.speedProfile?.entity_id),
        this.dataRow("Print source", humanize(printer.printType?.state), printer.printType?.entity_id),
        this.dataRow("File", printer.gcodeFile?.state ?? "—", printer.gcodeFile?.entity_id),
        this.dataRow("Objects", objects, printer.printableObjects?.entity_id),
        (entityNumber(printer.skippedObjects) ?? 0) > 0
          ? this.dataRow("Skipped objects", String(printer.skippedObjects?.state), printer.skippedObjects?.entity_id)
          : nothing,
        planned
          ? this.dataRow(active ? "Estimated total" : "Total time", planned)
          : nothing,
      ], { icon: "mdi:clipboard-text-outline", note: [state, task === "—" ? "" : task].filter(Boolean).join(" · ") })}
      ${this.tiles("Temperatures", [
        this.heatTile("Left nozzle", ICONS.nozzle, printer.leftNozzle, printer.leftNozzleTarget, "Nozzle L"),
        this.heatTile("Right nozzle", ICONS.nozzle, printer.rightNozzle, printer.rightNozzleTarget, "Nozzle R"),
        this.heatTile("Bed", ICONS.bed, printer.bed, printer.bedTarget),
        this.heatTile("Chamber", ICONS.chamber, printer.chamber, printer.chamberTarget),
        this.heatTile(
          printer.leftNozzle || printer.rightNozzle ? "Nozzle (reported)" : "Nozzle", ICONS.nozzle, printer.nozzle, printer.nozzleTarget,
          printer.leftNozzle || printer.rightNozzle ? "Reported" : undefined,
        ),
        printer.nozzleSize
          ? this.readingTile({
              label: "Nozzle size", icon: ICONS.print, entity: printer.nozzleSize,
              text: available(printer.nozzleSize) ? `${printer.nozzleSize.state} ${unitOf(printer.nozzleSize) || "mm"}` : "—",
            })
          : nothing,
      ])}
      ${this.tiles("Fans", [
        this.fanTile("Part cooling", printer.coolingFan),
        this.fanTile("Auxiliary", printer.auxFan),
        this.fanTile("Chamber", printer.chamberFan),
        this.fanTile("Heatbreak", printer.heatbreakFan),
      ])}
      ${this.tiles("Power & cost", this.powerTiles(printer, quote), records.costConfigured)}
      ${this.context.powerChart()}
      ${navigationRow({
        label: "Print history",
        secondary: "Time and electricity cost of each print",
        icon: UI_ICONS.history,
        onClick: () => this.context.open("history"),
      })}
      ${this.group("Machine", [
        errors.length ? nothing : this.dataRow(
          "Printer messages", printer.hms ? "No active messages" : "Message sensor not available", printer.hms?.entity_id,
        ),
        this.dataRow("Updated", formatRelative(latestUpdate(printer), now), printer.printer.entity_id),
        this.dataRow("Online", humanize(printer.online?.state), printer.online?.entity_id),
        this.optionalRow("Active nozzle", printer.activeNozzle),
        this.optionalRow("Left nozzle filament", printer.leftTray, this.extruderText(printer.leftTray, printer.leftFilament)),
        this.optionalRow("Right nozzle filament", printer.rightTray, this.extruderText(printer.rightTray, printer.rightFilament)),
        this.optionalRow("Filament change", printer.filamentChange),
        this.dataRow("Door", printer.door?.state === "on" ? "Open" : printer.door?.state === "off" ? "Closed" : "—", printer.door?.entity_id),
        this.optionalRow("Top cover", printer.topCover, printer.topCover?.state === "on" ? "Open" : "Closed"),
        this.dataRow("Filament sensor", printer.filament?.state === "on" ? "Filament present" : printer.filament?.state === "off" ? "No filament" : "—", printer.filament?.entity_id),
        this.dataRow("Firmware update", printer.firmware?.state === "on" ? "Available" : printer.firmware?.state === "off" ? "Up to date" : "—", printer.firmware?.entity_id),
        this.dataRow("Wi-Fi signal", printer.wifi ? `${printer.wifi.state} ${unitOf(printer.wifi)}` : "—", printer.wifi?.entity_id),
        this.dataRow("IP address", printer.ip?.state ?? "—", printer.ip?.entity_id),
        this.dataRow("Serial", printer.serial ?? "—", printer.printer.entity_id),
        this.dataRow("Connection", printer.mqttMode?.state === "bambu_cloud" ? "Bambu Lab cloud" : humanize(printer.mqttMode?.state), printer.mqttMode?.entity_id),
        printer.helper ? this.dataRow("Bambu Control", helperReason(printer.helper) ?? "Ready") : nothing,
        this.dataRow("SD card", humanize(printer.sdCard?.state), printer.sdCard?.entity_id),
        this.optionalRow("Storage", printer.storageFree, this.storageText(printer)),
        this.optionalRow("Last timelapse", printer.lastTimelapse, printer.lastTimelapse?.state),
        this.optionalRow("Print snapshot", printer.printSnapshot, formatDateTime(parseTime(printer.printSnapshot?.state), format)),
        this.optionalRow("Laser or cutter material", printer.laserMaterial, printer.laserMaterial?.state),
        this.optionalRow("Laser check-in remaining", printer.laserCheckIn,
          `${printer.laserCheckIn?.state ?? ""} ${unitOf(printer.laserCheckIn)}`.trim()),
        this.dataRow("Tool module", humanize(printer.toolModule?.state), printer.toolModule?.entity_id),
        this.dataRow("Developer LAN", printer.lanMode?.state === "on" ? "On" : printer.lanMode?.state === "off" ? "Off" : "—", printer.lanMode?.entity_id),
        this.dataRow(
          "Total usage (reported)",
          printer.totalUsage
            ? `${printer.totalUsage.state} ${unitOf(printer.totalUsage)}`
            : "—",
          printer.totalUsage?.entity_id,
        ),
        this.dataRow("Chamber light", humanize(printer.chamberLight?.state), printer.chamberLight?.entity_id),
        this.dataRow("Heatbed light", humanize(printer.heatbedLight?.state), printer.heatbedLight?.entity_id),
      ], { icon: "mdi:printer-3d" })}
      ${this.group("AMS", [
        ...printer.ams.map((unit) =>
          this.dataRow(
            unit.label,
            `${unit.trays.filter((tray) => !tray.empty).length} loaded · ${formatTemperature(entityNumber(unit.temperature), format)} · ${formatPercent(entityNumber(unit.humidity), format)}${unit.active ? " · active" : ""}${unit.drying ? " · drying" : ""}`,
          ),
        ),
        ...printer.ams.flatMap((unit): (TemplateResult | typeof nothing)[] => unit.drying
          ? [
              this.optionalRow(`${unit.label} drying`, unit.dryingTemperature, [
                available(unit.dryingFilament) ? unit.dryingFilament?.state : null,
                `${unit.dryingTemperature?.state} ${unitOf(unit.dryingTemperature) || "°C"}`,
                available(unit.dryingDuration) ? `${unit.dryingDuration?.state} ${unitOf(unit.dryingDuration) || "h"}` : null,
              ].filter(Boolean).join(" · ")),
            ]
          : []),
        ...printer.external.map((spool) =>
          this.dataRow(
            spool.label,
            spool.empty ? "Empty" : `${spool.name}${spool.active ? " · active" : ""}`,
            spool.id,
          ),
        ),
      ], { icon: ICONS.filament })}
      <p class="family-hint">
        Readings are reported by the Bambu Lab integration. HMS, fan and
        temperature values can lag the printer display. Cost is an estimate from
        recorded power and tariff history, not a billing meter.
      </p>
    </div>`;
  }
}
