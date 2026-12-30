import type { ReactiveController, ReactiveControllerHost } from "lit";
import type { PrinterCommand } from "./commands";
import type { HomeAssistant, PrinterEntities } from "./types";

const DEFAULT_TIMEOUT_MS = 20_000;
const SENT_VISIBLE_MS = 6_000;

export interface CommandOutcome {
  tone: "neutral" | "warning" | "error";
  message: string;
}

interface Request {
  command: PrinterCommand;
  acknowledged: boolean;
  timer?: ReturnType<typeof setTimeout>;
}

export type CommandHost = ReactiveControllerHost & { isConnected: boolean };

/**
 * Sends one printer command per id and follows it until the printer reports the
 * result. A successful service call only means Home Assistant accepted it: the
 * integration logs many failures instead of raising them. Nothing is retried.
 */
export class CommandController implements ReactiveController {
  private requests = new Map<string, Request>();
  private outcomes = new Map<string, CommandOutcome>();
  /** Commands that ran out of time: a late confirmation still withdraws the warning. */
  private unconfirmed = new Map<string, PrinterCommand>();
  private outcomeTimers = new Map<string, ReturnType<typeof setTimeout>>();

  constructor(
    private host: CommandHost,
    private source: () => { hass?: HomeAssistant; printer: PrinterEntities | null },
  ) {
    host.addController(this);
  }

  hostDisconnected(): void {
    this.reset();
  }

  reset(): void {
    for (const request of this.requests.values()) clearTimeout(request.timer);
    for (const timer of this.outcomeTimers.values()) clearTimeout(timer);
    this.requests.clear();
    this.outcomes.clear();
    this.unconfirmed.clear();
    this.outcomeTimers.clear();
  }

  /** True while the command, or any command of its section ("job", "move", …), is unanswered. */
  pending(id: string): boolean {
    if (id.includes(".")) return this.requests.has(id);
    return [...this.requests.keys()].some((key) => key.startsWith(`${id}.`));
  }

  sectionOutcomes(section: string): [string, CommandOutcome][] {
    return [...this.outcomes].filter(([id]) => id.startsWith(`${section}.`));
  }

  dismiss = (id: string): void => {
    clearTimeout(this.outcomeTimers.get(id));
    this.outcomeTimers.delete(id);
    this.unconfirmed.delete(id);
    if (this.outcomes.delete(id)) this.host.requestUpdate();
  };

  /** Call after each state update: finishes requests the printer has now confirmed. */
  settle(): void {
    const { printer } = this.source();
    if (!printer) return;
    for (const [id, request] of this.requests) {
      if (request.acknowledged && request.command.confirmed?.(printer)) this.finish(id, request);
    }
    for (const [id, command] of this.unconfirmed) {
      if ((command.confirmedLate ?? command.confirmed)?.(printer)) this.dismiss(id);
    }
  }

  async send(command: PrinterCommand | null): Promise<void> {
    const { hass, printer } = this.source();
    if (!command || !hass || !printer || !this.host.isConnected || this.requests.has(command.id)) return;
    this.dismiss(command.id);
    if (!command.allowed(printer)) {
      this.report(command.id, {
        tone: "warning",
        message: `${command.label}: the printer's state changed, so nothing was sent.`,
      });
      return;
    }
    const request: Request = { command, acknowledged: false };
    this.requests.set(command.id, request);
    this.host.requestUpdate();
    request.timer = setTimeout(() => {
      if (this.requests.get(command.id) !== request) return;
      this.finish(command.id, request, {
        tone: "warning",
        message: `${command.label}: the printer has not confirmed this. Check the printer before trying again.${
          command.hint ? ` ${command.hint}` : ""}`,
      });
      this.unconfirmed.set(command.id, command);
    }, command.timeoutMs ?? DEFAULT_TIMEOUT_MS);
    try {
      // The card shows failures next to the control, so Home Assistant's own toast stays off.
      const result = await hass.callService(
        command.domain, command.service, command.data, undefined, false, !!command.response,
      );
      if (this.requests.get(command.id) !== request) return;
      const refusal = command.response ? refusalOf(result) : null;
      if (refusal) {
        this.finish(command.id, request, { tone: "error", message: `${command.label}: ${refusal}` });
        return;
      }
      request.acknowledged = true;
      if (!command.confirmed) {
        this.finish(command.id, request, { tone: "neutral", message: `${command.label}: sent to the printer.` });
        return;
      }
      this.settle();
    } catch (error) {
      if (this.requests.get(command.id) !== request) return;
      this.finish(command.id, request, { tone: "error", message: `${command.label}: ${errorText(error)}` });
    }
  }

  private finish(id: string, request: Request, outcome?: CommandOutcome): void {
    clearTimeout(request.timer);
    this.requests.delete(id);
    if (outcome) this.report(id, outcome);
    this.host.requestUpdate();
  }

  private report(id: string, outcome: CommandOutcome): void {
    clearTimeout(this.outcomeTimers.get(id));
    this.outcomeTimers.delete(id);
    this.outcomes.set(id, outcome);
    if (outcome.tone === "neutral") {
      this.outcomeTimers.set(id, setTimeout(() => this.dismiss(id), SENT_VISIBLE_MS));
    }
    this.host.requestUpdate();
  }
}

function refusalOf(result: unknown): string | null {
  const response = (result as { response?: { Success?: boolean; Error?: string } } | undefined)?.response;
  return response?.Success === false ? String(response.Error || "The printer refused the command.") : null;
}

export function errorText(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === "object" && "message" in error && error.message) return String(error.message);
  return "The request could not be completed.";
}
