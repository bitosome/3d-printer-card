import type { ReactiveController, ReactiveControllerHost } from "lit";
import { fetchPrints, supports, type PrintList, type SavedPrint } from "./bambu-control";
import { errorText } from "./error-text";
import { isActiveStatus, printerStatus } from "./model";
import type { PanelContext } from "./panels";
import { reactive } from "./reactive";

/** Links to pictures are signed for a day and die when Home Assistant restarts. A dead one asks for new ones, but not more often. */
const RENEW_AFTER_MS = 60 * 60_000;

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
  private renewedAt = 0;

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
    this.broken = new Set();
  }

  /** Reads the list for the main view: once, after each print, when its file has arrived, and when the printer's side of it changes. */
  settle(): void {
    const printer = this.context.printer();
    if (!printer?.helper || !supports(printer, "start_print") || isActiveStatus(printerStatus(printer))) return;
    const { deviceId, state, nozzles } = printer.helper;
    const key = JSON.stringify([deviceId, state, nozzles, printer.task?.state]);
    if (key === this.readFor || this.loading) return;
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
    try {
      const list = await fetchPrints(hass, helper);
      if (generation !== this.generation) return;
      this.list = list;
      this.broken = new Set();
    } catch (error) {
      if (generation === this.generation) this.error = errorText(error);
    } finally {
      if (generation === this.generation) this.loading = false;
    }
  }

  /** The first address that has not failed. */
  usable(...addresses: (string | null | undefined)[]): string {
    return addresses.find((address): address is string => !!address && !this.broken.has(address)) ?? "";
  }

  /** `renew`: it is one of the list's own links, so a new list may bring a working one. */
  failed(address: string, renew = true): void {
    this.broken = new Set(this.broken).add(address);
    if (!renew || this.loading || Date.now() - this.renewedAt < RENEW_AFTER_MS) return;
    this.renewedAt = Date.now();
    void this.load();
  }

  find(path: string, plate?: number): SavedPrint | null {
    return this.list?.prints.find((print) => print.path === path && (plate === undefined || print.plate === plate)) ?? null;
  }

  /** The newest saved print with the name the printer shows. */
  named(task: string | null | undefined): SavedPrint | null {
    const wanted = fileKey(task ?? "");
    if (!wanted) return null;
    const start = this.context.printer()?.helper?.start;
    if (start?.path && fileKey(start.taskName) === wanted) {
      const started = this.find(start.path);
      if (started) return started;
    }
    return this.list?.prints.find((print) =>
      fileKey(baseName(print.path)) === wanted || fileKey(print.title) === wanted) ?? null;
  }
}

/** "cache/427584-Name.gcode.3mf" → "Name". */
const baseName = (path: string) => path.replace(/^.*\/(?:\d+-)?/, "").replace(/(\.gcode)?\.3mf$/i, "");

/** A name without the characters that files cannot have, as the slicer leaves them out. */
const fileKey = (name: string) => name.replace(/[<>[\]:/\\|?*"]/g, "").trim().toLowerCase();
