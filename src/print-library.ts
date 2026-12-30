import type { ReactiveController, ReactiveControllerHost } from "lit";
import { fetchPrints, supports, type PrintList, type SavedPrint } from "./bambu-control";
import { errorText } from "./error-text";
import { isActiveStatus, printerStatus } from "./model";
import type { PanelContext } from "./panels";
import { reactive } from "./reactive";

/** The prints Home Assistant has kept, read through Bambu Control. Reading them sends nothing to the printer. */
export class PrintLibrary implements ReactiveController {
  @reactive list: PrintList | null = null;
  @reactive loading = false;
  @reactive error = "";

  private generation = 0;
  /** What the last automatic read was for. */
  private readFor = "";
  /** A broken picture asks for new links once per list. */
  private renewed = false;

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
  }

  /** Reads the list for the last-print tile: once, and again after each print, when its file has arrived. */
  settle(): void {
    const printer = this.context.printer();
    if (!printer?.helper || !supports(printer, "start_print") || isActiveStatus(printerStatus(printer))) return;
    const key = `${printer.helper.deviceId}|${printer.task?.state}`;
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
      this.renewed = false;
    } catch (error) {
      if (generation === this.generation) this.error = errorText(error);
    } finally {
      if (generation === this.generation) this.loading = false;
    }
  }

  /** The links to pictures are signed, and die when Home Assistant restarts. */
  pictureFailed(): void {
    if (this.renewed || this.loading) return;
    void this.load().then(() => { this.renewed = true; });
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
