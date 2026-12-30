import type { ReactiveController, ReactiveControllerHost } from "lit";
import {
  MAX_POWER_GAP_MS,
  addLiveSample,
  clampHistoryDays,
  currencySymbol,
  currentValue,
  deriveSessions,
  energyValue,
  formatCurrency,
  historyPath,
  isActiveStatus,
  liveQuote,
  parseHistory,
  parseTime,
  powerValue,
  powerWatts,
  pricePerKwh,
  priceValue,
  printerStatus,
  quoteSession,
  sessionFromStart,
  toSeries,
  toStatePoints,
  unitOf,
  type LiveAccumulator,
} from "./model";
import type { PanelContext } from "./panels";
import { powerChartBuckets, type PowerChartVariant } from "./power-chart";
import { isCalibration } from "./prints";
import { reactive } from "./reactive";
import type {
  HistoryData,
  HistoryState,
  OverviewData,
  PrintSession,
  PrinterEntities,
  PrinterStatus,
  Quote,
  SeriesPoint,
  StatePoint,
} from "./types";

const OVERVIEW_WINDOW_MS = 24 * 60 * 60 * 1000;
const LIVE_SAMPLE_MIN_MS = 5_000;
const LIVE_MAX_GAP_MS = 120_000;
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;
/** The recorder writes every five seconds; asked earlier, it does not know the end of the print. */
const RECORDER_DELAY_MS = 8_000;

export interface RecordsContext extends Pick<PanelContext, "hass" | "config" | "printer" | "format"> {
  historyOpen(): boolean;
  /** Fresh data for this chart replaced the old. */
  loaded(chart: PowerChartVariant): void;
}

/**
 * Prints, power and electricity cost, read from Home Assistant's recorder, plus
 * the running estimate of the current print. Reads only; it never calls a service.
 */
export class PrintRecords implements ReactiveController {
  /** The last 24 hours. */
  @reactive overview: OverviewData | null = null;
  @reactive overviewLoading = false;
  @reactive overviewError = "";
  /** The configured number of days, once the history page asked for it. */
  @reactive history: HistoryData | null = null;
  @reactive historyLoading = false;
  @reactive historyError = "";
  /** What the current print has used so far; a quote only once `liveReady`. */
  @reactive live: LiveAccumulator | null = null;
  @reactive liveStart: number | null = null;
  @reactive liveReady = false;

  private overviewRequested = false;
  private overviewGeneration = 0;
  private liveGeneration = 0;
  private historyGeneration = 0;
  private lastStatus: PrinterStatus | null = null;
  private lastHistoryLoad = 0;
  private refreshTimer?: ReturnType<typeof setInterval>;
  private finishTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private host: ReactiveControllerHost & { isConnected: boolean },
    private context: RecordsContext,
  ) {
    host.addController(this);
  }

  hostConnected(): void {
    document.addEventListener("visibilitychange", this.onVisibility);
    this.startRefreshTimer();
  }

  hostDisconnected(): void {
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.stopRefreshTimer();
    this.clearFinishTimer();
    this.abandon();
  }

  /** Another configuration: nothing known so far applies. */
  reset(): void {
    this.forget();
    this.overviewError = "";
    this.historyError = "";
    this.lastStatus = null;
    this.clearFinishTimer();
  }

  /** The printer is gone: drop its data. */
  forget(): void {
    this.abandon();
    this.overview = null;
    this.history = null;
  }

  /** Answers still on their way are ignored, and the running estimate starts over. */
  private abandon(): void {
    this.overviewGeneration++;
    this.liveGeneration++;
    this.historyGeneration++;
    this.overviewLoading = false;
    this.historyLoading = false;
    this.overviewRequested = false;
    this.live = null;
    this.liveStart = null;
    this.liveReady = false;
  }

  /** Call after each state update. */
  settle(): void {
    const { printer } = this;
    if (!printer) return;
    if (!this.overviewRequested) {
      this.overviewRequested = true;
      void this.loadOverview();
    }
    this.handleLive(printer);
  }

  private get hass() {
    return this.context.hass();
  }

  private get config() {
    return this.context.config();
  }

  private get printer() {
    return this.context.printer();
  }

  private get status(): PrinterStatus {
    return printerStatus(this.printer);
  }

  // Money ---------------------------------------------------------------------

  get costConfigured(): boolean {
    return !!(
      this.config?.price_entity &&
      (this.config?.power_entity || this.config?.energy_entity)
    );
  }

  get priceUnit(): string {
    // Numeric prices are normalized to currency/kWh by the model.
    // Never display the original MWh or cents unit beside that value.
    const symbol = currencySymbol(this.context.format().currency);
    return symbol ? `${symbol}/kWh` : "/kWh";
  }

  cost(value: number | null | undefined): string {
    return `≈ ${formatCurrency(value, this.context.format())}`;
  }

  // The current print ---------------------------------------------------------

  private sensorStart(printer: PrinterEntities): number | null {
    const value = parseTime(printer.start?.state);
    const now = Date.now();
    if (value !== null && value <= now + 60_000 && value > now - 30 * 86_400_000) {
      return value;
    }
    return null;
  }

  private printStart(printer: PrinterEntities): number | null {
    const sensor = this.sensorStart(printer);
    if (sensor !== null) return sensor;
    const open = this.overview?.sessions.find((session) => session.open);
    return open?.start ?? null;
  }

  private handleLive(printer: PrinterEntities): void {
    const status = printerStatus(printer);
    const wasActive = this.lastStatus !== null && isActiveStatus(this.lastStatus);
    this.lastStatus = status;

    if (isActiveStatus(status)) {
      const start =
        this.printStart(printer) ??
        (this.liveStart !== null ? this.liveStart : Date.now());
      if (
        this.liveStart === null ||
        Math.abs(this.liveStart - start) > 90_000
      ) {
        this.startLive(start);
      }
      const power = powerWatts(printer.power);
      const price = pricePerKwh(printer.price);
      const now = Date.now();
      if (this.live && !this.live.lastAt) {
        this.live = {
          ...this.live,
          lastAt: now,
          lastPower: power,
          lastPrice: price,
        };
      } else if (
        this.live &&
        this.live.lastAt > 0 &&
        (now - this.live.lastAt >= LIVE_SAMPLE_MIN_MS ||
          power !== this.live.lastPower || price !== this.live.lastPrice)
      ) {
        this.advanceLive(now, printer);
      }
      return;
    }

    if (this.liveStart !== null) {
      this.liveGeneration++;
      this.liveStart = null;
      this.live = null;
      this.liveReady = false;
      this.scheduleOverviewRefresh(RECORDER_DELAY_MS);
    } else if (
      wasActive &&
      (status === "finished" || status === "failed" || status === "idle")
    ) {
      this.scheduleOverviewRefresh(RECORDER_DELAY_MS);
    }
  }

  private startLive(start: number): void {
    this.liveGeneration++;
    this.liveStart = start;
    this.liveReady = false;
    this.live = {
      energy: 0,
      cost: 0,
      unpricedEnergy: 0,
      lastAt: Date.now(),
      lastPower: powerWatts(this.printer?.power),
      lastPrice: pricePerKwh(this.printer?.price),
      gaps: false,
    };
    const session = this.overview?.sessions.find(
      (item) => item.open && Math.abs(item.start - start) <= 90_000,
    );
    if (
      session &&
      this.overview &&
      this.overview.chartStart <= start + 5 * 60_000 &&
      this.overview.chartEnd >= start
    ) {
      this.seedFromHistory(session, this.overview);
      return;
    }
    if (this.overviewLoading) return;
    void this.seedLive(start);
  }

  /** Apply changed inputs at their HA state timestamps, not the next UI tick. */
  private advanceLive(now: number, printer: PrinterEntities): void {
    if (!this.live || now < this.live.lastAt) return;
    const reportedPower = powerWatts(printer.power);
    const observedPowerAt = parseTime(printer.power?.last_updated) ?? parseTime(printer.power?.last_changed);
    const power = reportedPower !== null && reportedPower > 2 &&
      observedPowerAt !== null && now - observedPowerAt > MAX_POWER_GAP_MS
      ? null : reportedPower;
    const price = pricePerKwh(printer.price);
    const from = this.live.lastAt;
    // Splitting a long unattended interval at a recent tariff timestamp must
    // not turn an unobserved gap into apparently measured consumption.
    if (now - from > LIVE_MAX_GAP_MS) {
      this.live = addLiveSample(this.live, now, power, price, LIVE_MAX_GAP_MS);
      return;
    }
    const events: { t: number; kind: "power" | "price"; value: number | null }[] = [];
    const changedAt = (entity: PrinterEntities["power"]) => {
      const stamp = parseTime(entity?.last_changed) ?? parseTime(entity?.last_updated);
      const observed = parseTime(entity?.last_updated);
      const recoveredPower = entity === printer.power && this.live?.lastPower === null &&
        (stamp === null || stamp < from) && observed !== null && observed > from;
      return recoveredPower ? Math.min(now, observed) :
        stamp === null ? now : Math.max(from, Math.min(now, stamp));
    };
    if (power !== this.live.lastPower) {
      events.push({ t: changedAt(printer.power), kind: "power", value: power });
    }
    if (price !== this.live.lastPrice) {
      events.push({ t: changedAt(printer.price), kind: "price", value: price });
    }
    for (const event of events.sort((a, b) => a.t - b.t)) {
      this.live = addLiveSample(
        this.live, event.t,
        event.kind === "power" ? event.value : this.live.lastPower,
        event.kind === "price" ? event.value : this.live.lastPrice,
        LIVE_MAX_GAP_MS,
      );
    }
    this.live = addLiveSample(this.live, now, power, price, LIVE_MAX_GAP_MS);
  }

  private installLiveSeed(
    quote: Quote,
    cutoff: number,
    power: SeriesPoint[],
    price: SeriesPoint[],
  ): void {
    const held = (series: SeriesPoint[], isPower = false) => {
      let sample: SeriesPoint | undefined;
      for (const point of series) {
        if (point.t > cutoff) break;
        sample = point;
      }
      if (isPower && sample?.v !== null && sample?.v !== undefined && sample.v > 2 &&
        cutoff - sample.t > MAX_POWER_GAP_MS) return null;
      return sample?.v ?? null;
    };
    this.live = {
      energy: quote.energy,
      cost: quote.cost,
      unpricedEnergy: quote.unpricedEnergy,
      lastAt: cutoff,
      lastPower: held(power, true),
      lastPrice: held(price),
      gaps: quote.gaps,
    };
    if (this.printer) {
      // Recorder stops at the request cutoff. A later current state gives its
      // latest transition, but cannot prove there were no intervening changes.
      // Keep that provisional tail marked partial until Recorder reconciles it.
      const inputsDiffer = powerWatts(this.printer.power) !== this.live.lastPower ||
        pricePerKwh(this.printer.price) !== this.live.lastPrice;
      const changedAfterCutoff = [this.printer.power, this.printer.price].some(
        (entity) => (parseTime(entity?.last_changed) ?? parseTime(entity?.last_updated) ?? cutoff) > cutoff,
      );
      this.advanceLive(Date.now(), this.printer);
      if ((inputsDiffer || changedAfterCutoff) && this.live) this.live = { ...this.live, gaps: true };
    }
    this.liveReady = true;
  }

  private seedFromHistory(
    session: PrintSession,
    data: OverviewData | HistoryData,
  ): void {
    const quote = quoteSession(
      session,
      data.powerSeries,
      data.energySeries,
      data.priceSeries,
    );
    this.installLiveSeed(quote, data.chartEnd, data.powerSeries, data.priceSeries);
  }

  private async seedLive(start: number): Promise<void> {
    if (!this.hass || !this.config || !this.printer) return;
    const generation = ++this.liveGeneration;
    const powerId = this.printer.power?.entity_id;
    const priceId = this.printer.price?.entity_id;
    const energyId = this.printer.energy?.entity_id;
    const ids = [powerId, priceId, energyId].filter(
      (id): id is string => !!id,
    );
    if (!ids.length) {
      this.liveReady = true;
      if (this.live) this.live = { ...this.live, gaps: true };
      return;
    }
    const end = Date.now();
    const windowStart = start - 5 * 60_000;
    try {
      const response = await this.hass.callApi<unknown>(
        "GET",
        historyPath(ids, windowStart, end),
      );
      if (
        generation !== this.liveGeneration ||
        this.liveStart !== start ||
        !isActiveStatus(this.status)
      ) {
        return;
      }
      const map = parseHistory(response, ids);
      const powerSeries = powerId
        ? toSeries(
            map.get(powerId),
            (state) => powerValue(state, unitOf(this.printer?.power)),
          )
        : [];
      const priceSeries = priceId
        ? toSeries(
            map.get(priceId),
            (state) => priceValue(state, unitOf(this.printer?.price)),
          )
        : [];
      const energySeries = energyId
        ? toSeries(
            map.get(energyId),
            (state) => energyValue(state, unitOf(this.printer?.energy)),
          )
        : [];
      const quote = quoteSession(
        { start, end },
        powerSeries,
        energySeries,
        priceSeries,
      );
      this.installLiveSeed(quote, end, powerSeries, priceSeries);
    } catch {
      if (generation !== this.liveGeneration) return;
      this.liveReady = true;
      if (this.live) this.live = { ...this.live, gaps: true };
    }
  }

  // Refreshing ----------------------------------------------------------------

  private scheduleOverviewRefresh(delay: number): void {
    this.clearFinishTimer();
    // Requests started before the status transition must not restore an
    // unfinished quote after completion. Keep displayed data while refreshing.
    this.overviewGeneration++;
    this.historyGeneration++;
    this.overviewLoading = false;
    this.historyLoading = false;
    this.lastHistoryLoad = 0;
    this.finishTimer = setTimeout(() => {
      this.finishTimer = undefined;
      if (!this.host.isConnected) return;
      void this.loadOverview(true);
      if (this.context.historyOpen()) void this.loadHistory(true);
    }, delay);
  }

  private clearFinishTimer(): void {
    if (this.finishTimer !== undefined) {
      clearTimeout(this.finishTimer);
      this.finishTimer = undefined;
    }
  }

  private startRefreshTimer(): void {
    if (this.refreshTimer !== undefined) return;
    this.refreshTimer = setInterval(() => this.onTick(), REFRESH_INTERVAL_MS);
  }

  private stopRefreshTimer(): void {
    if (this.refreshTimer !== undefined) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = undefined;
    }
  }

  private onTick(): void {
    if (!this.host.isConnected || document.hidden) return;
    if (isActiveStatus(this.status) && this.liveStart !== null) {
      void this.seedLive(this.liveStart);
      return;
    }
    if (
      this.overview &&
      Date.now() - this.overview.loadedAt > 10 * 60_000 &&
      !this.overviewLoading
    ) {
      void this.loadOverview(true);
    }
  }

  private onVisibility = (): void => {
    if (document.hidden || !this.host.isConnected) return;
    if (isActiveStatus(this.status) && this.liveStart !== null) {
      void this.seedLive(this.liveStart);
    } else if (
      this.overview &&
      Date.now() - this.overview.loadedAt > 10 * 60_000 &&
      !this.overviewLoading
    ) {
      void this.loadOverview(true);
    }
  };

  // Recorder data -------------------------------------------------------------

  private historyIds(): { ids: string[]; status: string; task?: string } {
    const printer = this.printer;
    if (!printer || !this.config) return { ids: [], status: "" };
    const entries: [string | undefined, string][] = [
      [printer.printer.entity_id, "status"],
      [printer.task?.entity_id, "task"],
      [printer.power?.entity_id, "power"],
      [printer.current?.entity_id, "current"],
      [printer.price?.entity_id, "price"],
      [printer.energy?.entity_id, "energy"],
    ];
    const ids = entries
      .map(([id]) => id)
      .filter((id): id is string => typeof id === "string" && !!id);
    return {
      ids,
      status: printer.printer.entity_id,
      task: printer.task?.entity_id,
    };
  }

  private seriesFromHistory(
    map: Map<string, HistoryState[]>,
    ids: { status: string; task?: string },
  ): {
    statusPoints: StatePoint[];
    taskPoints: StatePoint[];
    powerSeries: SeriesPoint[];
    currentSeries: SeriesPoint[];
    priceSeries: SeriesPoint[];
    energySeries: SeriesPoint[];
  } {
    const printer = this.printer;
    const powerUnit = unitOf(printer?.power);
    const currentUnit = unitOf(printer?.current);
    const priceUnit = unitOf(printer?.price);
    const energyUnit = unitOf(printer?.energy);
    return {
      statusPoints: toStatePoints(map.get(ids.status)),
      taskPoints: ids.task ? toStatePoints(map.get(ids.task)) : [],
      powerSeries: printer?.power
        ? toSeries(map.get(printer.power.entity_id), (state) =>
            powerValue(state, powerUnit),
          )
        : [],
      currentSeries: printer?.current
        ? toSeries(map.get(printer.current.entity_id), (state) =>
            currentValue(state, currentUnit),
          )
        : [],
      priceSeries: printer?.price
        ? toSeries(map.get(printer.price.entity_id), (state) =>
            priceValue(state, priceUnit),
          )
        : [],
      energySeries: printer?.energy
        ? toSeries(map.get(printer.energy.entity_id), (state) =>
            energyValue(state, energyUnit),
          )
        : [],
    };
  }

  private sessionsFor(
    statusPoints: StatePoint[],
    taskPoints: StatePoint[],
    windowStart: number,
    end: number,
  ): PrintSession[] {
    const sessions = deriveSessions(statusPoints, taskPoints, end, windowStart);
    const status = this.status;
    if (!isActiveStatus(status)) return sessions;
    const actual =
      this.printer !== null ? this.sensorStart(this.printer) : null;
    const open = sessions.find((session) => session.open);
    if (open) {
      // The recorder window can start after a long print. The Bambu start-time
      // sensor gives the real start; keep the history point otherwise.
      if (actual !== null && actual < open.start - 90_000) {
        open.start = actual;
        open.partialStart = false;
      }
    } else {
      const start = actual ?? this.liveStart ?? end - 60 * 60_000;
      const task = this.printer?.task
        ? String(this.printer.task.state)
        : undefined;
      sessions.push(sessionFromStart(start, end, status, task));
    }
    return sessions;
  }

  async loadOverview(force = false): Promise<void> {
    if (!this.hass || !this.config || !this.printer) return;
    if (this.overviewLoading) return;
    if (
      !force &&
      this.overview &&
      Date.now() - this.overview.loadedAt < 60_000
    ) {
      return;
    }
    const generation = ++this.overviewGeneration;
    const { ids, status: statusId, task: taskId } = this.historyIds();
    if (!ids.length) return;
    this.overviewLoading = true;
    this.overviewError = "";
    const end = Date.now();
    const start = end - OVERVIEW_WINDOW_MS;
    try {
      const response = await this.hass.callApi<unknown>(
        "GET",
        historyPath(ids, start, end),
      );
      if (generation !== this.overviewGeneration) return;
      const map = parseHistory(response, ids);
      const series = this.seriesFromHistory(map, {
        status: statusId,
        task: taskId,
      });
      const statusPoints = series.statusPoints.length
        ? series.statusPoints
        : [{ t: end, state: printerStatus(this.printer) }];
      const taskPoints = series.taskPoints.length
        ? series.taskPoints
        : this.printer.task
          ? [{ t: end, state: this.printer.task.state }]
          : [];
      const sessions = this.sessionsFor(statusPoints, taskPoints, start, end);
      const data: OverviewData = {
        loadedAt: Date.now(),
        chartStart: start,
        chartEnd: end,
        ...powerChartBuckets(series.powerSeries, series.currentSeries, start, end),
        sessions,
        quotes: new Map(),
        powerSeries: series.powerSeries,
        priceSeries: series.priceSeries,
        energySeries: series.energySeries,
      };
      for (const session of sessions) {
        data.quotes.set(
          session.start,
          quoteSession(
            session,
            data.powerSeries,
            data.energySeries,
            data.priceSeries,
          ),
        );
      }
      this.overview = data;
      // A pointer pass or key press picked a past bucket; fresh data follows now again.
      this.context.loaded("overview");
      this.syncLiveFromOverview();
    } catch (error) {
      if (generation !== this.overviewGeneration) return;
      this.overviewError =
        error instanceof Error
          ? error.message
          : "Home Assistant history is unavailable.";
      if (isActiveStatus(this.status) && this.liveStart !== null) {
        void this.seedLive(this.liveStart);
      }
    } finally {
      if (generation === this.overviewGeneration) this.overviewLoading = false;
    }
  }

  private syncLiveFromOverview(): void {
    if (!this.overview || !this.printer) return;
    if (isActiveStatus(this.status) && this.liveStart !== null) {
      const session = this.overview.sessions.find(
        (item) => item.open && Math.abs(item.start - this.liveStart!) <= 90_000,
      );
      if (
        session &&
        this.overview.chartStart <= this.liveStart + 5 * 60_000 &&
        (!this.liveReady || !this.live?.energy)
      ) {
        this.seedFromHistory(session, this.overview);
      } else if (!this.liveReady) {
        void this.seedLive(this.liveStart);
      }
      return;
    }
    if (this.liveStart !== null) {
      this.liveStart = null;
      this.live = null;
      this.liveReady = false;
    }
  }

  /** Loads the history unless it is in, on its way or has failed. */
  ensureHistory(): void {
    if (!this.history && !this.historyLoading && !this.historyError) void this.loadHistory();
  }

  async loadHistory(force = false): Promise<void> {
    if (!this.hass || !this.config || !this.printer) return;
    if (this.historyLoading) return;
    if (!force && this.history && Date.now() - this.lastHistoryLoad < 60_000) {
      return;
    }
    const generation = ++this.historyGeneration;
    const { ids, status: statusId, task: taskId } = this.historyIds();
    if (!ids.length) {
      this.historyError = "No recorder entities are configured for this card.";
      return;
    }
    this.historyLoading = true;
    this.historyError = "";
    const days = clampHistoryDays(this.config.history_days);
    const end = Date.now();
    const start = end - days * 86_400_000;
    try {
      const response = await this.hass.callApi<unknown>(
        "GET",
        historyPath(ids, start, end),
      );
      if (generation !== this.historyGeneration) return;
      const map = parseHistory(response, ids);
      const series = this.seriesFromHistory(map, {
        status: statusId,
        task: taskId,
      });
      const statusPoints = series.statusPoints.length
        ? series.statusPoints
        : [{ t: end, state: printerStatus(this.printer) }];
      const taskPoints = series.taskPoints.length
        ? series.taskPoints
        : this.printer.task
          ? [{ t: end, state: this.printer.task.state }]
          : [];
      const sessions = this.sessionsFor(statusPoints, taskPoints, start, end);
      const quotes = new Map<number, Quote>();
      let totalCost = 0;
      let totalEnergy = 0;
      let pricedSessions = 0;
      for (const session of sessions) {
        const quote = quoteSession(
          session,
          series.powerSeries,
          series.energySeries,
          series.priceSeries,
        );
        quotes.set(session.start, quote);
        const live =
          session.open && this.live && this.liveStart === session.start
            ? this.live
            : null;
        const cost = live ? liveQuote(live).cost : quote.cost;
        const energy = live ? liveQuote(live).energy : quote.energy;
        totalCost += cost;
        totalEnergy += energy;
        if (quote.pricedEnergy > 0) pricedSessions++;
      }
      const data: HistoryData = {
        loadedAt: Date.now(),
        chartStart: Math.max(start, end - OVERVIEW_WINDOW_MS),
        chartEnd: end,
        ...powerChartBuckets(
          series.powerSeries,
          series.currentSeries,
          Math.max(start, end - OVERVIEW_WINDOW_MS),
          end,
        ),
        sessions,
        quotes,
        powerSeries: series.powerSeries,
        priceSeries: series.priceSeries,
        energySeries: series.energySeries,
        days,
        totalCost,
        totalEnergy,
        pricedSessions,
      };
      this.history = data;
      this.context.loaded("history");
      this.lastHistoryLoad = Date.now();
      if (
        isActiveStatus(this.status) &&
        this.liveStart !== null &&
        !this.liveReady
      ) {
        const session = sessions.find(
          (item) => item.open && Math.abs(item.start - this.liveStart!) <= 90_000,
        );
        if (session) this.seedFromHistory(session, data);
      }
    } catch (error) {
      if (generation !== this.historyGeneration) return;
      this.historyError =
        error instanceof Error
          ? error.message
          : "Home Assistant history is unavailable.";
    } finally {
      if (generation === this.historyGeneration) this.historyLoading = false;
    }
  }

  /** Calibrations are jobs too, but no prints. */
  lastCompletedSession(calibrations = false): PrintSession | null {
    const sessions = this.overview?.sessions;
    if (!sessions?.length) return null;
    const sorted = [...sessions]
      .filter((session) => !session.open && (calibrations || !isCalibration(session.task)))
      .sort((a, b) => a.start - b.start);
    return sorted[sorted.length - 1] ?? null;
  }

  private quoteFor(session: PrintSession | null): Quote | null {
    if (!session) return null;
    if (
      session.open &&
      this.live &&
      this.liveStart !== null &&
      Math.abs(this.liveStart - session.start) <= 90_000
    ) {
      return liveQuote(this.live);
    }
    // Opening History must not pin the hero to an old in-progress quote.
    // Compare observation cutoffs (not response arrival time), and fall back
    // when a newer dataset does not contain this session.
    const candidates = [this.overview, this.history]
      .filter((data): data is OverviewData | HistoryData =>
        !!data && data.quotes.has(session.start),
      )
      .sort((a, b) => b.chartEnd - a.chartEnd || b.loadedAt - a.loadedAt);
    return candidates[0]?.quotes.get(session.start) ?? null;
  }

  /** Of the job that runs, or else of the last one. */
  currentQuote(calibrations = false): Quote | null {
    if (isActiveStatus(this.status)) {
      if (!this.liveReady) return null;
      return this.live ? liveQuote(this.live) : null;
    }
    return this.quoteFor(this.lastCompletedSession(calibrations));
  }
}
