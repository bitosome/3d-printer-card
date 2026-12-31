import { html, nothing, type ReactiveControllerHost, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import {
  NOT_CONFIGURED_TEXT,
  actionPill,
  asyncState,
  chartFrame,
  chartLegend,
  chartSkeleton,
  chartState,
  disclosure,
  factRow,
  metricTile,
  rowDisc,
  type FamilyChartController,
} from "@bitosome/ha-card-ui";
import { ICONS } from "./icons";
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
  type Tone,
} from "./model";
import { noPrinter, type PanelContext, type PanelView } from "./panels";
import { powerChartHeight, powerChartOptions, type PowerChartVariant } from "./power-chart";
import type { PrintRecords } from "./print-records";
import { measured } from "./tiles";
import type { OverviewData, PrintSession, PrinterEntities, Quote } from "./types";

export interface HistoryContext extends PanelContext {
  records: PrintRecords;
  charts: FamilyChartController;
}

const RECORD_ICONS: Partial<Record<Tone, string>> = {
  success: "mdi:check",
  warning: "mdi:close",
  error: "mdi:close",
};

/** The print history page, and the 24 h power chart that opens it. */
export class HistoryPanel {
  /** The prints that are open, by their start. */
  private unfolded = new Set<number>();

  constructor(
    private host: Pick<ReactiveControllerHost, "requestUpdate">,
    private context: HistoryContext,
  ) {}

  /** The dialog has closed. */
  closed(): void {
    this.unfolded.clear();
  }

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
      ${rowDisc({ icon: ICONS.power })}
      <span class="chart-head-copy">
        <span class="chart-title">Power · 24 h</span>
        <span class="chart-sub">${sub || "Recorded printer load"}</span>
      </span>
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
      className: "chart-panel history-chart",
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
      className: variant === "overview" ? "chart-panel" : "chart-panel history-chart",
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
    return actionPill({
      label: records.historyLoading ? "Refreshing…" : "Refresh",
      icon: "mdi:refresh",
      onClick: () => void records.loadHistory(true),
      pending: records.historyLoading,
      pendingLabel: "Refreshing…",
    });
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
    const window = `${sessions.length} print${sessions.length === 1 ? "" : "s"} in ${days} day${days === 1 ? "" : "s"}`;
    const updated = data ? `Updated ${formatRelative(data.loadedAt)}. ` : "";
    return html`<div class="modal-content family-tile-group">
      <div class="family-tile-grid">
        ${metricTile({
          label: "Total cost", icon: ICONS.cost,
          ...(records.costConfigured
            ? { value: formatCurrency(totalCost, format), note: window } : { note: NOT_CONFIGURED_TEXT }),
        })}
        ${metricTile({
          label: "Electricity used", icon: ICONS.power,
          ...measured(formatEnergy(totalEnergy, format), records.costConfigured ? `${days} day recorder window` : window),
        })}
        ${metricTile({
          label: "Average per print", icon: "mdi:chart-line-variant",
          ...measured(formatCurrency(average, format), `${priced.length} priced print${priced.length === 1 ? "" : "s"}`),
        })}
        ${metricTile({
          label: "Priced energy", icon: ICONS.price,
          ...measured(
            formatEnergy(quoted.reduce((total, item) => total + (item.quote?.pricedEnergy ?? 0), 0), format),
            quoted.some((item) => item.quote?.gaps) ? "Some periods were not observed" : "Recorder samples",
          ),
        })}
      </div>
      ${chart
        ? this.powerChart(chart, "history", "Power and current · 24 h")
        : this.chartPlaceholder("Power and current · 24 h")}
      <h3 class="family-section-title">Print sessions</h3>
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
                <p class="family-hint">
                  A session is recorded when the Bambu status moves to prepare
                  or running and ends at finish, failed or idle. The card uses
                  Home Assistant Recorder history only; prints older than the
                  recorder retention are not reconstructed.
                </p>`}
      <p class="family-hint">
        ${updated}Estimated from printer power recorded by Home Assistant and the
        electricity price at the time of each print.
        ${this.context.config()?.price_entity
          ? "The tariff sensor is used as recorded; this card adds no fees or VAT."
          : "No electricity price sensor is configured, so cost cannot be estimated; energy is still shown."}
      </p>
      <p class="family-hint">
        Sessions that started before the recorder window are marked partial.
        Long telemetry gaps are skipped instead of being filled with stale
        power. Home Assistant Recorder retention (10 days by default) determines
        how far back this list can go; the card can request up to
        ${MAX_HISTORY_DAYS} days.
      </p>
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
    const day = `${formatDay(session.start, format)} · ${formatClockSpan(session.start, session.end, format)}`;
    const notes = [
      quote && quote.unpricedEnergy > 0 ? `${formatEnergy(quote.unpricedEnergy, format)} had no recorded tariff.` : "",
      quote?.gaps ? "Some time was not observed. This estimate is partial." : "",
      session.partialStart ? "The print started before the recorder window." : "",
      session.partialEnd ? "The printer stopped reporting before this session ended." : "",
      records.costConfigured ? "" : "Select a power (or energy) sensor and a price sensor in the card editor to estimate cost.",
    ].filter(Boolean);
    return disclosure({
      label: task,
      secondary: html`${statusText} · ${formatDuration(session.end - session.start)}${session.partialStart || session.partialEnd ? " · partial" : ""}<br />${day}`,
      icon: session.open && paused ? "mdi:pause" : RECORD_ICONS[tone] ?? ICONS.print,
      tone,
      className: "print-record",
      summary: html`<strong>${cost}</strong><small>${quote ? formatEnergy(quote.energy, format) : "No energy sensor"}</small>`,
      expanded: this.unfolded.has(session.start),
      onToggle: () => {
        if (!this.unfolded.delete(session.start)) this.unfolded.add(session.start);
        this.host.requestUpdate();
      },
      content: html`<div class="family-facts">
          ${factRow({ label: "Started", value: formatDateTime(session.start, format) })}
          ${factRow({ label: "Ended", value: session.open ? "Still in progress" : formatDateTime(session.end, format) })}
          ${quote && quote.averagePrice !== null
            ? factRow({ label: "Average tariff", value: formatPrice(quote.averagePrice, format), unit: records.priceUnit }) : nothing}
        </div>
        ${notes.map((note) => html`<p class="family-hint">${note}</p>`)}`,
    });
  }
}

function formatClockSpan(
  start: number,
  end: number,
  context: FormatContext,
): string {
  return `${formatTime(start, context)}–${formatTime(end, context)}`;
}
