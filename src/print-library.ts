import type { ReactiveController, ReactiveControllerHost } from "lit";
import { fetchPrints, supports, type PrintList, type SavedPrint } from "./bambu-control";
import { errorText } from "./error-text";
import { isActiveStatus, parseTime, printerStatus } from "./model";
import type { PanelContext } from "./panels";
import { became, hasMorePlates, isAbout, plateLabel, printNamed, taskTitle } from "./prints";
import { reactive } from "./reactive";

const HOUR = 60 * 60_000;
/** The list's links are good for at least this long, unless Home Assistant restarts. It reports a dead one as a failed login. */
const LINKS_LIVE_MS = 12 * HOUR;
const REREAD_AFTER_MS = 10 * HOUR;
/** A read that failed or did not help is not repeated by itself before this. */
const RETRY_AFTER_MS = HOUR;

/** The prints Home Assistant has kept, read through Bambu Control. Reading them sends nothing to the printer. */
export class PrintLibrary implements ReactiveController {
  @reactive list: PrintList | null = null;
  @reactive loading = false;
  @reactive error = "";
  /** Pictures and videos that did not load, by address. A new list gives them another try. */
  @reactive broken: ReadonlySet<string> = new Set();

  private generation = 0;
  /** What the last automatic read was for. */
  private readFor = "";
  private triedAt = 0;
  private renewedAt = 0;
  /** When the list arrived; 0 once its links are known to be dead. */
  private linkedAt = 0;

  constructor(
    private host: ReactiveControllerHost & { isConnected: boolean },
    private context: Pick<PanelContext, "hass" | "printer">,
  ) {
    host.addController(this);
  }

  hostDisconnected(): void {
    this.generation++;
    this.loading = false;
    this.readFor = "";
  }

  reset(): void {
    this.hostDisconnected();
    this.list = null;
    this.error = "";
    this.renewedAt = 0;
    this.linkedAt = 0;
    this.broken = new Set();
  }

  /**
   * Reads the list for the main view: once, after each print, when the printer's side of it changes,
   * after a lost connection, and before its links die. During a print only when there is none yet and it can
   * tell which plate Bambu Control started.
   */
  settle(): void {
    const printer = this.context.printer();
    if (!printer?.helper || !supports(printer, "start_print")) {
      this.readFor = "";
      this.linkedAt = 0;
      return;
    }
    const wanted = !isActiveStatus(printerStatus(printer)) ||
      (!this.list && became(printer.helper.start, printer.task?.state ?? "", parseTime(printer.start?.state)));
    if (this.context.hass()?.connected === false || !wanted) {
      this.readFor = "";
      return;
    }
    const { deviceId, state, nozzles } = printer.helper;
    const key = JSON.stringify([deviceId, state, nozzles, printer.task?.state]);
    const now = Date.now();
    const old = !!this.list && now - this.linkedAt > REREAD_AFTER_MS && now - this.triedAt > RETRY_AFTER_MS;
    if ((key === this.readFor && !old) || this.loading) return;
    this.readFor = key;
    void this.load();
  }

  async load(): Promise<void> {
    const hass = this.context.hass();
    const helper = this.context.printer()?.helper;
    if (!hass || !helper || this.loading) return;
    const generation = ++this.generation;
    this.loading = true;
    this.error = "";
    this.triedAt = Date.now();
    try {
      const list = await fetchPrints(hass, helper);
      if (generation !== this.generation) return;
      this.list = list;
      this.linkedAt = Date.now();
      this.broken = new Set();
    } catch (error) {
      if (generation === this.generation) this.error = errorText(error);
    } finally {
      if (generation === this.generation) this.loading = false;
    }
  }

  /** The list's own links can be used. */
  get linked(): boolean {
    return Date.now() - this.linkedAt < LINKS_LIVE_MS;
  }

  /** What can be shown: one of the list's own links, or else the printer's own picture. */
  usable(saved: string | null | undefined, cover = ""): string {
    return [this.linked ? saved : "", cover].find((address): address is string => !!address && !this.broken.has(address)) ?? "";
  }

  /** `renew`: it is one of the list's own links, so a new list may bring a working one. */
  failed(address: string, renew = true): void {
    this.broken = new Set(this.broken).add(address);
    if (!renew || this.loading || Date.now() - this.renewedAt < RETRY_AFTER_MS) return;
    this.renewedAt = Date.now();
    void this.load();
  }

  find({ path, plate }: Pick<SavedPrint, "path" | "plate">): SavedPrint | null {
    return this.list?.prints.find((print) => print.path === path && print.plate === plate) ?? null;
  }

  /** The saved print that Bambu Control starts now, or has started last. */
  started(): SavedPrint | null {
    const start = this.context.printer()?.helper?.start;
    return (start?.path && this.list?.prints.find((print) => isAbout(start, print))) || null;
  }

  /** The saved file behind the name the printer shows, as one of its plates. */
  file(task: string | null | undefined): SavedPrint | null {
    return printNamed(this.list?.prints ?? [], task ?? "");
  }

  /**
   * The saved print behind the name the printer shows. All plates of a file share it, so of several plates it is the one
   * that Bambu Control started when this print began, and else null.
   */
  named(task: string | null | undefined, begun: number | null, ended?: number | null): SavedPrint | null {
    const start = this.context.printer()?.helper?.start;
    const own = start && start.plate !== null && became(start, task ?? "", begun, ended) ? this.started() : null;
    const print = own ?? this.file(task);
    return print && (own || !hasMorePlates(print, this.list!.prints)) ? print : null;
  }

  plate(print: SavedPrint): string {
    return plateLabel(print, this.list?.prints ?? []);
  }

  private name(print: SavedPrint): string {
    return [print.title, this.plate(print)].filter(Boolean).join(", ");
  }

  /** What to call the print behind the name the printer shows; empty without a name. */
  title(task: string | null | undefined, begun: number | null, ended?: number | null): string {
    const print = this.named(task, begun, ended);
    if (print) return this.name(print);
    const helper = this.context.printer()?.helper;
    if (task && helper?.start.title && helper.start.taskName === task) return helper.start.title;
    return this.file(task)?.title || taskTitle(task ?? "", !!helper);
  }

  /** What to call the print that Bambu Control starts now, or has started last. */
  startTitle(): string {
    const start = this.context.printer()?.helper?.start;
    const print = this.started();
    return print && start?.plate !== null ? this.name(print) : start?.title ?? "";
  }
}
