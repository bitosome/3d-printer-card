/**
 * What went wrong, as one sentence. Home Assistant puts "Validation error: " before the text of
 * an action that was refused before anything was sent, and cuts the final full stop.
 */
export function errorText(error: unknown): string {
  const raw = error && typeof error === "object" && "message" in error ? String(error.message || "") : "";
  const text = raw.replace(/^Validation error: /, "").trim();
  if (!text) return "The request could not be completed.";
  if (text === "Unauthorized") return "Your Home Assistant user may not do this.";
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}
