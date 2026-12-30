import { html, nothing, type TemplateResult } from "lit";
import { UI_ICONS, UNAVAILABLE_TEXT, navigationRow } from "@bitosome/ha-card-ui";
import { helperReason } from "./bambu-control";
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
  hmsErrors,
  humanize,
  isActiveStatus,
  latestUpdate,
  parseTime,
  powerWatts,
  pricePerKwh,
  printerStatus,
  severityLabel,
  statusLabel,
  unitOf,
} from "./model";
import { noPrinter, type PanelContext, type PanelView } from "./panels";
import type { PrintRecords } from "./print-records";
import { isCalibrating } from "./prints";
import type { HassEntity, PrinterEntities } from "./types";

export interface DetailsContext extends PanelContext {
  records: PrintRecords;
  /** The last 24 hours of power, or nothing without a meter. */
  powerChart(): TemplateResult | typeof nothing;
}

/** The details page: every reading of the printer, grouped, current problems first. */
export class DetailsPanel {
  constructor(private context: DetailsContext) {}

  view(): PanelView {
    return { title: "Printer details", content: this.context.printer() ? this.content() : noPrinter(), wide: true };
  }

  private dataRow(
    label: string,
    value: string,
    entityId?: string | null,
    helpUrl?: string | null,
  ): TemplateResult {
    // Missing readings say Unavailable rather than a bare dash.
    const missing = value === "—";
    if (missing) value = UNAVAILABLE_TEXT;
    const content = html`<span>${label}</span><b class=${missing ? "family-unavailable" : ""}>${value}</b>`;
    if (helpUrl) {
      return html`<a
        class="data-row"
        href=${helpUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${`${label}: ${value}. Open Bambu Lab help in a new tab`}
      >
        ${content}<ha-icon .icon=${"mdi:open-in-new"} aria-hidden="true"></ha-icon>
      </a>`;
    }
    return entityId && this.context.hass()?.states[entityId]
      ? html`<button
          class="data-row"
          type="button"
          aria-haspopup="dialog"
          aria-label=${`${label}: ${value}. Open entity details`}
          @click=${() => this.context.moreInfo(entityId)}
        >
          ${content}<ha-icon .icon=${UI_ICONS.next} aria-hidden="true"></ha-icon>
        </button>`
      : html`<div class="data-row">${content}</div>`;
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
    options: { collapsed?: boolean } = {},
  ): TemplateResult | typeof nothing {
    const content = rows.filter((row) => row !== nothing);
    if (!content.length) return nothing;
    if (options.collapsed) {
      return html`<details class="group family-surface collapsible">
        <summary>
          <h3>${title}</h3>
          <ha-icon .icon=${UI_ICONS.expand} aria-hidden="true"></ha-icon>
        </summary>
        <div class="rows">${content}</div>
      </details>`;
    }
    return html`<section class="group family-surface">
      <h3>${title}</h3>
      <div class="rows">${content}</div>
    </section>`;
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
    // Current problems come first; with none, the empty group closes the list.
    const problems = html`${error
        ? this.group("Print error", [
            this.dataRow(
              error.cancelled ? "Cancelled" : "Error",
              [error.message, error.code].filter(Boolean).join(" · ") || "No text",
              printer.printError?.entity_id,
            ),
          ])
        : nothing}
      ${this.group(
        "Printer messages",
        errors.length
          ? errors.map((item) =>
              this.dataRow(
                severityLabel(item.severity),
                [item.message, item.code].filter(Boolean).join(" · "),
                null,
                item.url,
              ),
            )
          : [
              this.dataRow(
                "Status",
                printer.hms
                  ? "No active messages"
                  : "Message sensor not available",
                printer.hms?.entity_id,
              ),
            ],
        { collapsed: errors.length === 0 },
      )}`;
    return html`<div class="modal-content">
      ${error || errors.length ? problems : nothing}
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
      ])}
      ${this.group("Temperatures", [
        this.dataRow(
          "Bed",
          `${formatTemperature(entityNumber(printer.bed), format)}${entityNumber(printer.bedTarget) !== null && (entityNumber(printer.bedTarget) ?? 0) > 0 ? ` → ${formatTemperature(entityNumber(printer.bedTarget), format)}` : ""}`,
          printer.bed?.entity_id,
        ),
        this.dataRow(
          "Chamber",
          `${formatTemperature(entityNumber(printer.chamber), format)}${entityNumber(printer.chamberTarget) !== null && (entityNumber(printer.chamberTarget) ?? 0) > 0 ? ` → ${formatTemperature(entityNumber(printer.chamberTarget), format)}` : ""}`,
          printer.chamber?.entity_id,
        ),
        printer.leftNozzle
          ? this.dataRow(
              "Left nozzle",
              `${formatTemperature(entityNumber(printer.leftNozzle), format)} → ${formatTemperature(entityNumber(printer.leftNozzleTarget), format)}`,
              printer.leftNozzle.entity_id,
            )
          : nothing,
        printer.rightNozzle
          ? this.dataRow(
              "Right nozzle",
              `${formatTemperature(entityNumber(printer.rightNozzle), format)} → ${formatTemperature(entityNumber(printer.rightNozzleTarget), format)}`,
              printer.rightNozzle.entity_id,
            )
          : nothing,
        printer.nozzle
          ? this.dataRow(
              "Nozzle (reported)",
              `${formatTemperature(entityNumber(printer.nozzle), format)} → ${formatTemperature(entityNumber(printer.nozzleTarget), format)}`,
              printer.nozzle.entity_id,
            )
          : nothing,
        printer.nozzleSize
          ? this.dataRow(
              "Nozzle size",
              `${printer.nozzleSize.state} ${unitOf(printer.nozzleSize) || "mm"}`,
              printer.nozzleSize.entity_id,
            )
          : nothing,
      ])}
      ${this.group("Fans", [
        this.dataRow("Part cooling", formatPercent(entityNumber(printer.coolingFan), format), printer.coolingFan?.entity_id),
        this.dataRow("Auxiliary", formatPercent(entityNumber(printer.auxFan), format), printer.auxFan?.entity_id),
        this.dataRow("Chamber", formatPercent(entityNumber(printer.chamberFan), format), printer.chamberFan?.entity_id),
        this.dataRow("Heatbreak", formatPercent(entityNumber(printer.heatbreakFan), format), printer.heatbreakFan?.entity_id),
      ])}
      ${this.group("Power & cost", [
        this.dataRow(
          "Current print cost",
          quote ? records.cost(quote.cost) : "—",
        ),
        this.dataRow("Energy", quote ? formatEnergy(quote.energy, format) : "—"),
        this.dataRow(
          "Average tariff",
          quote?.averagePrice !== null && quote
            ? `${formatPrice(quote.averagePrice, format)} ${records.priceUnit}`
            : "—",
        ),
        this.dataRow(
          "Tariff now",
          printer.price
            ? `${formatPrice(pricePerKwh(printer.price), format)} ${records.priceUnit}`
            : "—",
          printer.price?.entity_id,
        ),
        this.dataRow("Power", formatPower(powerWatts(printer.power), format), printer.power?.entity_id),
        this.dataRow("Current", formatCurrent(currentAmps(printer.current), format), printer.current?.entity_id),
        this.dataRow("Voltage", formatVoltage(asNumber(printer.voltage?.state), format), printer.voltage?.entity_id),
        this.dataRow(
          "Plug energy total",
          printer.energy ? formatEnergy(energyKwh(printer.energy), format) : "—",
          printer.energy?.entity_id,
        ),
      ])}
      ${this.context.powerChart()}
      ${navigationRow({
        label: "Print history",
        secondary: "Time and electricity cost of each print",
        icon: UI_ICONS.history,
        onClick: () => this.context.open("history"),
      })}
      ${this.group("Machine", [
        this.dataRow("Updated", formatRelative(latestUpdate(printer), now), printer.printer.entity_id),
        this.dataRow("Online", printer.online?.state ?? "—", printer.online?.entity_id),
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
        this.dataRow("Chamber light", printer.chamberLight?.state ?? "—", printer.chamberLight?.entity_id),
        this.dataRow("Heatbed light", printer.heatbedLight?.state ?? "—", printer.heatbedLight?.entity_id),
      ], { collapsed: true })}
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
      ], { collapsed: true })}
      ${error || errors.length ? nothing : problems}
      <p class="hint">
        Readings are reported by the Bambu Lab integration. HMS, fan and
        temperature values can lag the printer display. Cost is an estimate from
        recorded power and tariff history, not a billing meter.
      </p>
    </div>`;
  }
}
