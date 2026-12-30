import { html, nothing, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import {
  NOT_CONFIGURED_TEXT,
  UI_ICONS,
  UNAVAILABLE_TEXT,
  actionPill,
  asyncState,
  chartFrame,
  chartLegend,
  chartSkeleton,
  chartState,
  stateChip,
  type FamilyChartController,
} from "@bitosome/ha-card-ui";
import {
  MAX_HISTORY_DAYS,
  currentAmps,
  formatCurrency,
  formatCurrent,
  formatDateTime,
  formatDay,
  formatDuration,
  formatEnergy,
  formatPower,
  formatPrice,
  formatRelative,
  formatTime,
  liveQuote,
  powerWatts,
  printerStatus,
  statusLabel,
  statusTone,
  type FormatContext,
} from "./model";
import { noPrinter, type PanelContext, type PanelView } from "./panels";
import { powerChartHeight, powerChartOptions, type PowerChartVariant } from "./power-chart";
import type { PrintRecords } from "./print-records";
import type { OverviewData, PrintSession, PrinterEntities, Quote } from "./types";

export interface HistoryContext extends PanelContext {
  records: PrintRecords;
  charts: FamilyChartController;
}

/** The print history page, and the 24 h power chart that opens it. */
export class HistoryPanel {
  constructor(private context: HistoryContext) {}

  view(): PanelView {
    return {
      title: "Print history",
      content: this.context.printer() ? this.content() : noPrinter(),
      footer: this.footer(),
      wide: true,
      long: true,
    };
  }

  // Power chart ---------------------------------------------------------------

  /** The last 24 hours; its title opens the history page. */
  powerTile(): TemplateResult | typeof nothing {
    const { records } = this.context;
    const format = this.context.format();
    const printer = this.context.printer() as PrinterEntities;
    if (!printer.power && !printer.current) return nothing;
    const power = powerWatts(printer.power);
    const current = currentAmps(printer.current);
    const sub = [
      power !== null ? formatPower(power, format) : null,
      current !== null ? formatCurrent(current, format) : null,
    ]
      .filter((value): value is string => !!value)
      .join(" · ");
    // The launcher is the frame title: it opens the history dialog, while the
    // chart below it is a slider of its own (scrub, arrows, Home/End).
    const launcher = html`<button
      class="chart-head"
      type="button"
      aria-haspopup="dialog"
      aria-label="Open power and current history"
      @click=${(event: MouseEvent) =>
        this.context.open("history", event.currentTarget as HTMLElement)}
    >
      <span class="chart-head-copy">
        <span class="chart-title">Power · 24 h</span>
        <span class="chart-sub">${sub || "Recorded printer load"}</span>
      </span>
      <ha-icon .icon=${UI_ICONS.history} aria-hidden="true"></ha-icon>
    </button>`;
    if (!records.overview) {
      // Loading, error and empty bodies keep the chart's height, so the panel never jumps.
      const height = powerChartHeight("overview");
      return chartFrame({
        className: "chart-panel",
        title: launcher,
        body: records.overviewLoading
          ? chartSkeleton({ height, label: "Loading power history" })
          : records.overviewError
            ? chartState({
                height,
                state: "error",
                message: `Could not load power history. ${records.overviewError}`,
                onRetry: () => void records.loadOverview(true),
              })
            : chartState({ height, state: "empty", message: "No recorded power history yet." }),
      });
    }
    return this.powerChart(records.overview, "overview", launcher);
  }

  /** The history chart before any power history is in: its states at the chart's height. */
  private chartPlaceholder(title: string): TemplateResult {
    const { records } = this.context;
    const height = powerChartHeight("history");
    return chartFrame({
      className: "history-chart",
      title,
      body: records.historyLoading || records.overviewLoading
        ? chartSkeleton({ height, label: "Loading power history" })
        : records.historyError
          // The session list below carries the retry for the same request.
          ? chartState({ height, state: "error", message: "Power history is unavailable." })
          : chartState({ height, state: "empty", message: "No recorded power history yet." }),
    });
  }

  private powerChart(
    data: OverviewData,
    variant: PowerChartVariant,
    title: unknown,
  ): TemplateResult {
    const options = powerChartOptions(data, this.context.hass(), variant);
    const view = this.context.charts.render(options);
    return chartFrame({
      className: variant === "overview" ? "chart-panel" : "history-chart",
      title,
      readout: view.readout,
      legend: view.model.empty
        ? nothing
        : chartLegend(options.series, {
            gapNote: "Gaps mean missing data",
            show: view.model.hasGaps,
          }),
      body: view.svg,
    });
  }

  // History page --------------------------------------------------------------

  private footer(): TemplateResult {
    const { records } = this.context;
    const updated = records.history
      ? `Updated ${formatRelative(records.history.loadedAt)}`
      : records.historyLoading
        ? "Reading recorder history…"
        : "Recorder history";
    return html`<div class="dialog-footer">
      <small>${updated}</small>
      ${actionPill({
        label: records.historyLoading ? "Refreshing…" : "Refresh",
        icon: "mdi:refresh",
        onClick: () => void records.loadHistory(true),
        pending: records.historyLoading,
        pendingLabel: "Refreshing…",
      })}
    </div>`;
  }

  private content(): TemplateResult {
    const { records } = this.context;
    const format = this.context.format();
    const data = records.history;
    const fallback = records.overview;
    const sessions = [...(data?.sessions ?? fallback?.sessions ?? [])].sort(
      (a, b) => b.start - a.start,
    );
    const quotes = data?.quotes ?? fallback?.quotes;
    const quoteFor = (session: PrintSession): Quote | null => {
      if (!session) return null;
      if (
        session.open &&
        records.live &&
        records.liveStart !== null &&
        Math.abs(records.liveStart - session.start) <= 90_000
      ) {
        return liveQuote(records.live);
      }
      return quotes?.get(session.start) ?? null;
    };
    const quoted = sessions.map((session) => ({
      session,
      quote: quoteFor(session),
    }));
    const totalCost = quoted.reduce(
      (total, item) => total + (item.quote?.cost ?? 0),
      0,
    );
    const totalEnergy = quoted.reduce(
      (total, item) => total + (item.quote?.energy ?? 0),
      0,
    );
    const priced = quoted.filter((item) => (item.quote?.pricedEnergy ?? 0) > 0);
    const average = priced.length
      ? priced.reduce((total, item) => total + (item.quote?.cost ?? 0), 0) /
        priced.length
      : null;
    const days = data?.days ?? this.context.config()?.history_days ?? 7;
    const chart = data ?? fallback;
    const loading = records.historyLoading && !data;
    return html`<div class="modal-content">
      <div class="dialog-intro">
        <p>
          Estimated from printer power recorded by Home Assistant and the
          electricity price at the time of each print.
          ${this.context.config()?.price_entity
            ? "The tariff sensor is used as recorded; this card adds no fees or VAT."
            : "No electricity price sensor is configured, so cost cannot be estimated; energy is still shown."}
        </p>
      </div>
      <div class="stat-grid">
        ${this.stat(
          "Total cost",
          records.costConfigured ? formatCurrency(totalCost, format) : NOT_CONFIGURED_TEXT,
          `${sessions.length} print${sessions.length === 1 ? "" : "s"} in ${days} day${days === 1 ? "" : "s"}`,
          !records.costConfigured,
        )}
        ${this.stat(
          "Electricity used",
          formatEnergy(totalEnergy, format),
          `${days} day recorder window`,
        )}
        ${this.stat(
          "Average per print",
          average !== null ? formatCurrency(average, format) : UNAVAILABLE_TEXT,
          `${priced.length} priced print${priced.length === 1 ? "" : "s"}`,
          average === null,
        )}
        ${this.stat(
          "Priced energy",
          formatEnergy(
            quoted.reduce((total, item) => total + (item.quote?.pricedEnergy ?? 0), 0),
            format,
          ),
          quoted.some((item) => (item.quote?.gaps ?? false))
            ? "Some periods were not observed"
            : "Recorder samples",
        )}
      </div>
      ${chart
        ? this.powerChart(chart, "history", "Power and current · 24 h")
        : this.chartPlaceholder("Power and current · 24 h")}
      <div class="section-title">
        <h3>Print sessions</h3>
        ${stateChip({
          label: loading ? "Loading…" : `${sessions.length} record${sessions.length === 1 ? "" : "s"}`,
          className: "section-chip",
        })}
      </div>
      ${records.historyError
        ? asyncState({
            state: "error",
            message: `Could not load print history. ${records.historyError}`,
            onRetry: () => void records.loadHistory(true),
            retrying: records.historyLoading,
          })
        : loading
          ? asyncState({ state: "loading", message: "Reading recorder history…" })
          : sessions.length
            ? html`<div class="history-list">
                ${repeat(quoted, ({ session }) => session.start, ({ session, quote }) =>
                  this.record(session, quote),
                )}
              </div>`
            : html`${asyncState({ state: "empty", message: "No print sessions in this window" })}
                <p class="hint">
                  A session is recorded when the Bambu status moves to prepare
                  or running and ends at finish, failed or idle. The card uses
                  Home Assistant Recorder history only; prints older than the
                  recorder retention are not reconstructed.
                </p>`}
      <p class="hint">
        Sessions that started before the recorder window are marked partial.
        Long telemetry gaps are skipped instead of being filled with stale
        power. Home Assistant Recorder retention (10 days by default) determines
        how far back this list can go; the card can request up to
        ${MAX_HISTORY_DAYS} days.
      </p>
    </div>`;
  }

  private stat(label: string, value: string, sub: string, missing = false): TemplateResult {
    return html`<div class="stat family-metric family-surface">
      <span class="family-metric-label">${label}</span>
      <strong class="family-metric-value ${missing ? "missing family-unavailable" : ""}">${value}</strong>
      <span class="stat-sub">${sub}</span>
    </div>`;
  }

  private record(session: PrintSession, quote: Quote | null): TemplateResult {
    const { records } = this.context;
    const format = this.context.format();
    const paused = printerStatus(this.context.printer()) === "paused";
    const tone = statusTone(
      session.open ? (paused ? "paused" : "printing") : session.status,
    );
    const statusText = session.open
      ? paused
        ? "Paused"
        : "In progress"
      : statusLabel(session.status);
    const task = this.context.printTitle(session.task, session.start, session.open ? null : session.end) || "Print";
    const cost =
      quote && quote.pricedEnergy > 0 && records.costConfigured
        ? records.cost(quote.cost)
        : records.costConfigured && quote && quote.energy > 0
          ? "Unpriced"
          : "—";
    return html`<details class="print-record" data-tone=${tone}>
      <summary>
        <span class="record-copy">
          <strong><span class="status-dot" aria-hidden="true"></span>${task}</strong>
          <small
            >${formatDay(session.start, format)} ·
            ${formatClockSpan(session.start, session.end, format)} ·
            ${formatDuration(session.end - session.start)}</small
          >
        </span>
        <span class="record-value">
          <strong>${cost}</strong>
          <small
            >${quote ? formatEnergy(quote.energy, format) : "No energy sensor"} ·
            ${statusText}${session.partialStart || session.partialEnd
              ? " · partial"
              : ""}</small
          >
        </span>
        <ha-icon class="record-chevron" .icon=${UI_ICONS.expand} aria-hidden="true"></ha-icon>
      </summary>
      <div class="record-details">
        <p>
          Started ${formatDateTime(session.start, format)}${session.open
            ? " · still in progress"
            : ` · ended ${formatDateTime(session.end, format)}`}
        </p>
        ${quote?.averagePrice !== null && quote
          ? html`<p>
              Average tariff
              ${formatPrice(quote.averagePrice, format)}
              ${records.priceUnit}
            </p>`
          : nothing}
        ${quote && quote.unpricedEnergy > 0
          ? html`<p>
              ${formatEnergy(quote.unpricedEnergy, format)} had no recorded tariff.
            </p>`
          : nothing}
        ${quote?.gaps
          ? html`<p class="warn">
              Some time was not observed. This estimate is partial.
            </p>`
          : nothing}
        ${session.partialStart
          ? html`<p class="warn">
              The print started before the recorder window.
            </p>`
          : nothing}
        ${session.partialEnd
          ? html`<p class="warn">
              The printer stopped reporting before this session ended.
            </p>`
          : nothing}
        ${!records.costConfigured
          ? html`<p>
              Select a power (or energy) sensor and a price sensor in the card
              editor to estimate cost.
            </p>`
          : nothing}
      </div>
    </details>`;
  }
}

function formatClockSpan(
  start: number,
  end: number,
  context: FormatContext,
): string {
  return `${formatTime(start, context)}–${formatTime(end, context)}`;
}
