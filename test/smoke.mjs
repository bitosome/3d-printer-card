// Offline smoke tests for the Bambu Lab printer card.
//
// The bundle is exercised with happy-dom, a synthetic Home Assistant object and
// the same synthetic Recorder history used by the local preview. No printer,
// HA instance or network service is contacted.
import { Window } from "happy-dom";

const win = new Window({ url: "http://localhost/" });
for (const key of [
  "window",
  "document",
  "Document",
  "DocumentFragment",
  "customElements",
  "HTMLElement",
  "HTMLDialogElement",
  "HTMLTemplateElement",
  "SVGElement",
  "Element",
  "Node",
  "ShadowRoot",
  "Event",
  "CustomEvent",
  "MouseEvent",
  "KeyboardEvent",
  "CSSStyleSheet",
  "getComputedStyle",
  "location",
]) {
  try {
    if (win[key] !== undefined) globalThis[key] = win[key];
  } catch {
    // Some globals are read-only in Node.
  }
}
globalThis.requestAnimationFrame = (callback) =>
  setTimeout(() => callback(Date.now()), 0);
// happy-dom keeps a removed element as the active one and then fails to find its root; a browser has none.
const { get: activeElement } = Object.getOwnPropertyDescriptor(win.ShadowRoot.prototype, "activeElement");
Object.defineProperty(win.ShadowRoot.prototype, "activeElement", {
  configurable: true,
  get() { try { return activeElement.call(this); } catch { return null; } },
});

class HaCameraStream extends win.HTMLElement {}
if (!win.customElements.get("ha-camera-stream")) {
  win.customElements.define("ha-camera-stream", HaCameraStream);
}
win.loadCardHelpers = async () => ({
  async createCardElement() {
    return win.document.createElement("div");
  },
});

const { hass: previewHass, cardConfig } = await import("../preview/states.js");
await import("../dist/bambu-printer-card.js");

const serviceCalls = [];
const hass = {
  ...previewHass,
  async callService(...args) {
    serviceCalls.push(args);
    throw new Error("The card must not call services while displaying data.");
  },
};

let passed = 0;
let failed = 0;
const check = (name, condition, detail = "") => {
  if (condition) {
    passed++;
    console.log(`PASS: ${name}`);
  } else {
    failed++;
    console.error(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
};
const tick = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));
const text = (node) => node?.textContent?.replace(/\s+/g, " ").trim() || "";

const card = document.createElement("bambu-printer-card");
card.setConfig(cardConfig);
document.body.append(card);
card.hass = hass;
await tick(1400);

const root = card.shadowRoot;
check("element registers", !!customElements.get("bambu-printer-card"));
check("renders a ha-card", !!root?.querySelector("ha-card"));
check(
  "header shows the printer and printing state",
  text(root?.querySelector(".family-title")) === "H2D" &&
    text(root?.querySelector(".family-chip")).includes("Printing"),
);
check(
  "hero shows the current task and progress",
  text(root?.querySelector(".hero-task")) === "Desk organizer" &&
    text(root?.querySelector(".hero-percent")) === "42%",
);
check(
  "hero exposes live print metrics",
  text(root?.querySelector(".hero-meta")).includes("Layer 78 of 210") &&
    text(root?.querySelector(".hero-meta")).includes("84.2 g"),
);
const reading = (name) => root?.querySelector(`[data-reading="${name}"] button`);
const source = (name) => root?.querySelector(`[data-source="${name}"] button`);
const spoken = (tile) => tile?.getAttribute("aria-label") || "";
check(
  "each nozzle shows its temperature and target, and says when the print does not use it",
  text(reading("left-nozzle")).includes("220°C") && text(reading("left-nozzle")).includes("of 220 °C") &&
    spoken(reading("left-nozzle")).startsWith("Left nozzle: 220 °C, target 220 °C.") &&
    text(reading("right-nozzle")).includes("38°C") && spoken(reading("right-nozzle")).includes("not used"),
  `${spoken(reading("left-nozzle"))} | ${spoken(reading("right-nozzle"))}`,
);
check(
  "each AMS says which nozzle it feeds",
  spoken(source("AMS 1")).startsWith("AMS 1: Left nozzle,") && spoken(source("AMS 2")).startsWith("AMS 2: Right nozzle,") &&
    text(source("AMS 1")).includes("32%"),
  `${spoken(source("AMS 1"))} | ${spoken(source("AMS 2"))}`,
);
const powerTile = root?.querySelector("printer-accessory-controls")?.shadowRoot?.querySelector('[data-accessory="printer"]');
check(
  "bed, chamber and the power in use are on the overview",
  text(reading("bed")).includes("60°C") && text(reading("bed")).includes("of 60 °C") &&
    text(reading("chamber")).includes("31°C") && spoken(reading("chamber")).includes("heating off") &&
    text(powerTile).includes("312 W"),
  text(powerTile),
);
check(
  "camera tile renders the stream/snapshot surface",
  !!root?.querySelector(".camera-tile") &&
    !!root?.querySelector(".camera-frame") &&
    !!root?.querySelector(".camera-frame ha-camera-stream"),
);
const mediaRow = root?.querySelector(".camera-frame > .family-media-controls");
const mediaLabels = [...(mediaRow?.querySelectorAll(".family-media-button") || [])].map((button) => button.getAttribute("aria-label"));
check(
  "camera overlay is the shared Camera Card control row without a live pill",
  JSON.stringify(mediaLabels) === JSON.stringify(["Show snapshot", "Enter fullscreen"]) &&
    !root?.querySelector(".live-pill, .snapshot-pill, .camera-overlay, .camera-actions"),
  JSON.stringify(mediaLabels),
);
check(
  "camera view controls expose no pressed state",
  [...mediaRow.querySelectorAll(".family-media-button")].every((button) => !button.hasAttribute("aria-pressed")),
);
root?.querySelector('.family-media-button[aria-label="Show snapshot"]')?.click();
await tick(60);
check(
  "snapshot mode replaces the live element without leaving the card",
  !!root?.querySelector(".camera-frame img.camera-image") &&
    !root?.querySelector(".camera-frame ha-camera-stream") &&
    !!root?.querySelector('.family-media-button[aria-label="Show live stream"]'),
);
root?.querySelector('.family-media-button[aria-label="Show live stream"]')?.click();
await tick(60);
check(
  "live mode restores the camera stream element",
  !!root?.querySelector(".camera-frame ha-camera-stream"),
);
const progressMeter = root?.querySelector(".hero .family-level-meter.progress-meter, .family-level-meter.progress-meter");
check(
  "print progress uses the shared level meter",
  progressMeter?.getAttribute("role") === "progressbar" &&
    progressMeter?.getAttribute("aria-label") === "Print progress" &&
    progressMeter?.getAttribute("aria-valuenow") === "42" &&
    !!progressMeter?.querySelector(".family-level-fill") &&
    !root?.querySelector(".progress-track"),
  progressMeter?.outerHTML,
);

const moreInfoEvents = [];
card.addEventListener("hass-more-info", (event) => {
  moreInfoEvents.push(event.detail?.entityId);
});
reading("chamber")?.click();
await tick(60);
check(
  "a temperature tile leads to the page that sets it",
  root?.querySelector("dialog.family-dialog")?.getAttribute("aria-label") === "Control" && !moreInfoEvents.length,
);
root.querySelector('dialog [title="Close"]').click();
await tick(80);
card.setConfig({ ...cardConfig, show_controls: false });
await tick(1400);
reading("chamber")?.click();
await tick(60);
check(
  "on a card without controls it opens native entity details",
  moreInfoEvents.includes("sensor.h2d_demo_chamber_temperature") &&
    !root?.querySelector("dialog.family-dialog") && !root?.querySelector('[data-nav="control"], .job-controls'),
);
card.setConfig(cardConfig);
await tick(1400);

check(
  "each AMS shows its spools as colours with names for screen readers, not eight full trays",
  ["AMS 1", "AMS 2"].every((name) => source(name)?.querySelectorAll(".spool-dot").length === 4) &&
    !root?.querySelector(".feed") && spoken(source("AMS 1")).includes("tray 1 red Bambu PLA Basic"),
  spoken(source("AMS 1")),
);
check(
  "the tray in use is marked and said in words",
  root?.querySelectorAll(".spool-dot.active").length === 1 && spoken(source("AMS 1")).includes("printing from tray 1"),
);
const amsOpener = source("AMS 1");
const overviewBeforeAms = root.querySelector("main.panel");
const cameraBeforeAms = root.querySelector("ha-camera-stream");
amsOpener.click();
await tick(100);
const feed = (key) => root?.querySelector(`.feed[data-feed="${key}"]`);
check(
  "the filament page has a tile per nozzle with the four trays of its AMS",
  root?.querySelectorAll(".feed").length === 2 &&
    ["left", "right"].every((side) => feed(side).querySelectorAll(".spool-row .tray-swatch:not(.empty)").length === 4) &&
    text(feed("left")).includes("From AMS 1 · 25 °C · 32% humidity") && text(feed("right")).includes("From AMS 2"),
  text(feed("left")),
);
check(
  "an empty external spool is offered in its nozzle's tile so its filament can be set",
  text(feed("left")).includes("External spool") && !text(feed("right")).includes("External spool"),
);
const loadedRow = root?.querySelector(".spool-row.loaded");
check(
  "the filament in the nozzle is marked, in words too",
  root?.querySelectorAll(".spool-row.loaded").length === 1 && text(loadedRow).includes("Red PLA") &&
    text(loadedRow).includes("Printing · 97% left") && text(loadedRow).includes("Unload") &&
    text(feed("right")).includes("Nothing loaded"),
  text(loadedRow),
);
check("AMS keeps the main card and live camera in place", root.querySelector("main.panel") === overviewBeforeAms && root.querySelector("ha-camera-stream") === cameraBeforeAms && !overviewBeforeAms.querySelector(".feed") && root.querySelector("dialog")?.getAttribute("aria-label") === "Filament");
root.querySelector('dialog [title="Close"]').click(); await tick(80);
check("AMS close restores its summary opener", root.activeElement === amsOpener);
root.querySelector('[data-nav="ams"]').click(); await tick(80);
check("AMS bottom menu opens the same modal", root.querySelector("dialog")?.getAttribute("aria-label") === "Filament" && root.querySelector('[data-nav="ams"]').getAttribute("aria-haspopup") === "dialog");
root.querySelector("dialog").dispatchEvent(new Event("cancel", {cancelable:true})); await tick(80);
check("AMS Escape restores its menu opener", root.activeElement === root.querySelector('[data-nav="ams"]'));
check("main overview stays visible without a redundant launcher", !!root.querySelector(".readings") && !root.querySelector('[data-nav="overview"]'));
check("the header opens Details, the menu Prints, Control and Filament", !!root.querySelector('header [data-nav="details"][aria-label="Details"]') && [...root.querySelectorAll("nav [data-nav]")].map(button => button.dataset.nav).join() === "prints,control,ams" && [...root.querySelectorAll("[data-nav]")].every(button => button.getAttribute("aria-haspopup") === "dialog"));

// Clickable model preview ------------------------------------------------
root?.querySelector("button.hero-art")?.click();
await tick(100);
let previewDialog = root?.querySelector("dialog.family-dialog");
check(
  "the print preview opens a full image dialog",
  !!previewDialog &&
    previewDialog.open === true &&
    text(previewDialog).includes("Print preview") &&
    !!previewDialog.querySelector("img.preview-large"),
);
previewDialog?.querySelector(".family-icon-button[title='Close']")?.click();
await tick(80);
const costText = text(root?.querySelector(".cost-value"));
check(
  "current print cost is estimated from recorder power",
  /€\s?0\.\d\d/.test(costText) && costText.startsWith("≈"),
  costText,
);
check("no printer or HA service was called", serviceCalls.length === 0);

// Camera expands in place, including iOS without the Fullscreen API,
// and never creates a second concurrent live stream.
const cameraOpener = root.querySelector('.family-media-button[aria-label="Enter fullscreen"]');
cameraOpener.click();
await tick(100);
check("expanded camera uses shared immersive fullscreen without a dialog", !!root.querySelector('.camera-frame[data-media-fullscreen]') && !root.querySelector("dialog"));
check("expanded camera marks the frame and activates the fullscreen button", root.querySelector('.camera-frame').classList.contains('family-media-fullscreen') && cameraOpener.classList.contains('active') && cameraOpener.getAttribute('aria-label') === 'Exit fullscreen' && cameraOpener.querySelector('ha-icon')?.icon === 'mdi:fullscreen-exit');
check("expanded camera keeps only one live player", root.querySelectorAll('ha-camera-stream, ha-web-rtc-player').length === 1);
root.querySelector('[aria-label="Exit fullscreen"]').click();
await tick(100);
check("camera fullscreen restores opener focus", root.activeElement === cameraOpener);
check("camera returns to overview after closing", !!root.querySelector('.overview-grid ha-camera-stream') && !root.querySelector('dialog'));

// History dialog -----------------------------------------------------------
root?.querySelector(".cost-button")?.click();
await tick(1000);
let dialog = root?.querySelector("dialog.family-dialog");
check("history dialog opens as a native dialog", !!dialog && dialog.open === true);
const historyText = text(dialog);
check(
  "history summary shows cost, energy and print count",
  historyText.includes("Print history") &&
    historyText.includes("Total cost") &&
    historyText.includes("Electricity used") &&
    historyText.includes("3 prints in 7 days"),
  historyText.slice(0, 250),
);
check(
  "history lists recorded print sessions",
  historyText.includes("Desk organizer") &&
    historyText.includes("Phone stand") &&
    historyText.includes("Bracket"),
);
check(
  "history records include per-print cost and energy",
  /€\s?0\.\d\d/.test(historyText) && historyText.includes("kWh"),
);
check(
  "history chart uses the same shared 24 h chart",
  !!dialog?.querySelector(".history-chart svg.family-chart[role='slider']") &&
    dialog.querySelector(".history-chart .family-chart-title")?.textContent.trim() === "Power and current · 24 h" &&
    dialog.querySelector(".history-chart svg.family-chart")?.getAttribute("viewBox")?.split(" ")[3] === "160",
);
{
  // Without any power history the chart frame stays, with its state at the chart's 160 px.
  const saved = { history: card.records.history, overview: card.records.overview };
  const stateHeight = () =>
    dialog.querySelector(".history-chart .family-chart-skeleton, .history-chart .family-chart-empty")
      ?.getAttribute("style")?.match(/(?:min-)?height:\s*(\d+)px/)?.[1];
  card.records.history = null;
  card.records.overview = null;
  card.records.historyLoading = true;
  await card.updateComplete;
  dialog = root?.querySelector("dialog.family-dialog");
  const loadingHeight = stateHeight();
  card.records.historyLoading = false;
  card.records.historyError = "Recorder offline";
  await card.updateComplete;
  const errorHeight = stateHeight();
  const errorText = text(dialog.querySelector(".history-chart"));
  card.records.historyError = "";
  Object.assign(card.records, saved);
  await card.updateComplete;
  check(
    "history chart loading and error states keep the chart height",
    loadingHeight === "160" && errorHeight === "160" && errorText.includes("Power history is unavailable"),
    `${loadingHeight} ${errorHeight} ${errorText}`,
  );
}
dialog?.querySelector(".family-icon-button[title='Close']")?.click();
await tick(100);
check("history dialog closes", !root?.querySelector("dialog.family-dialog"));

// Details dialog -----------------------------------------------------------
root?.querySelector('[data-nav="details"]')?.click();
await tick(500);
dialog = root?.querySelector("dialog.family-dialog");
const detailsText = text(dialog);
check("details dialog opens", !!dialog && dialog.open === true);
check(
  "details provide print history without technical filler",
  detailsText.includes("Printer details") && !!dialog.querySelector(".family-navigation-row") && detailsText.includes("Print history"),
);
check(
  "24 h chart renders power and current",
  !!dialog?.querySelector(".chart-panel svg.family-chart") &&
    dialog.querySelectorAll('.chart-panel .family-chart-line[data-series="power"]').length > 0 &&
    dialog.querySelectorAll('.chart-panel .family-chart-line[data-series="current"]').length > 0,
);
check(
  "details keep the measured current and the tariff behind the cost",
  detailsText.includes("1.36 A") && detailsText.includes("0.162") && detailsText.includes("kWh"),
);
[...dialog.querySelectorAll(".family-tile-grid button")].find((tile) => text(tile).startsWith("Current") && text(tile).includes("A"))?.click();
await tick(40);
check("a reading of the details opens its own entity", moreInfoEvents.includes("sensor.demo_printer_current"));
root?.querySelector('[data-nav="details"]')?.click();
await tick(200);
dialog = root?.querySelector("dialog.family-dialog");
const folded = [...dialog.querySelectorAll(".family-disclosure-toggle")];
check(
  "the long lists of the details are folded, the print job with its state",
  folded.map((toggle) => toggle.getAttribute("aria-expanded")).join() === "false,false,false" &&
    text(folded[0]) === "Print jobPrinting · Desk organizer" && !text(dialog).includes("Elapsed"),
  folded.map(text).join(" | "),
);
for (const toggle of folded) toggle.click();
await tick(80);
const factsText = text(dialog);
check(
  "details show print job, elapsed time and formatted material data",
  factsText.includes("Elapsed") &&
    factsText.includes("1 h") &&
    factsText.includes("Textured plate") &&
    factsText.includes("Standard"),
  factsText.slice(0, 250),
);
check(
  "details group machine and AMS telemetry without hiding it",
  factsText.includes("Wi-Fi signal") && factsText.includes("Firmware update") && /AMS 1\s*4 loaded/.test(factsText) &&
    folded.every((toggle) => toggle.isConnected && toggle.getAttribute("aria-expanded") === "true"),
);
check("no services were called from the details dialog", serviceCalls.length === 0);
dialog?.querySelector(".family-icon-button[title='Close']")?.click();
await tick(100);

// External spool remaining and AMS chips ------------------------------------
const spoolId = Object.keys(hass.states).find((id) => id.endsWith("_externalspool_external_spool"));
const spoolText = async (remain) => {
  card.hass = { ...hass, states: { ...hass.states, [spoolId]: { ...hass.states[spoolId], state: "Generic PLA",
    attributes: { name: "Generic PLA", type: "PLA", remain, color: "#FF0000FF" } } } };
  await tick(80);
  return text(source("External")?.querySelector(".family-device-state"));
};
const spool45 = await spoolText(45);
const spoolUnknown = await spoolText(-1);
const spoolZero = await spoolText(0);
check(
  "external spool summary formats remaining filament like AMS trays",
  spool45 === "PLA · 45%" && spoolUnknown === "PLA" && spoolZero === "PLA · 0%",
  JSON.stringify([spool45, spoolUnknown, spoolZero]),
);
card.hass = hass;
await tick(80);

// A missing reading is not zero --------------------------------------------
const progressId = Object.keys(hass.states).find((id) => id.endsWith("_print_progress"));
card.hass = { ...hass, states: { ...hass.states, [progressId]: { ...hass.states[progressId], state: "unavailable" } } };
await tick(80);
const unknownMeter = root?.querySelector('.progress-meter');
check(
  "a print whose progress is not reported does not say 0%",
  text(root?.querySelector(".hero-percent")) === "Unavailable" && !unknownMeter?.hasAttribute("aria-valuenow"),
  `${text(root?.querySelector(".hero-percent"))} | ${unknownMeter?.getAttribute("aria-valuenow")}`,
);
card.hass = hass;
await tick(80);

// Offline state ------------------------------------------------------------
const statusId = cardConfig.printer_entity;
const offlineStates = {
  ...hass.states,
  [statusId]: { ...hass.states[statusId], state: "offline" },
};
card.hass = { ...hass, states: offlineStates };
await tick(400);
check(
  "offline status is explicit, not stale printing data",
  text(root?.querySelector(".family-chip")).includes("Offline") &&
    text(root?.querySelector(".notices")).toLowerCase().includes("offline"),
);

// Unavailable state --------------------------------------------------------
const unavailableStates = {
  ...hass.states,
  [statusId]: { ...hass.states[statusId], state: "unavailable" },
};
card.hass = { ...hass, states: unavailableStates };
await tick(400);
check(
  "unavailable status is explicit",
  text(root?.querySelector(".family-chip")).includes("Unavailable") &&
    text(root?.querySelector(".notices")).toLowerCase().includes("offline"),
);

// Missing printer entity ---------------------------------------------------
const missing = document.createElement("bambu-printer-card");
missing.setConfig({ ...cardConfig, printer_entity: "sensor.does_not_exist" });
document.body.append(missing);
missing.hass = hass;
await tick(120);
check(
  "a missing entity is explained instead of rendering stale data",
  text(missing.shadowRoot?.querySelector(".setup")).includes(
    "Printer entity not found",
  ) &&
    text(missing.shadowRoot?.querySelector(".setup")).includes(
      "sensor.does_not_exist",
    ),
);

const unconfigured = document.createElement("bambu-printer-card");
unconfigured.setConfig({ history_days: 7 });
document.body.append(unconfigured);
unconfigured.hass = hass;
await tick(120);
check(
  "an unconfigured card explains how to connect a printer",
  text(unconfigured.shadowRoot?.querySelector(".setup")).includes(
    "Connect a printer",
  ),
);

check("no printer or HA service was called in any state", serviceCalls.length === 0);

// Visual editor ------------------------------------------------------------
const editor = await customElements.get("bambu-printer-card").getConfigElement();
editor.config = cardConfig;
editor.hass = hass;
document.body.append(editor);
await tick(120);
const editorText = text(editor.shadowRoot?.querySelector(".editor"));
check(
  "the visual editor exposes the printer, sensors and cost options",
  editorText.includes("Printer status entity") &&
    editorText.includes("Printer power sensor") &&
    editorText.includes("Electricity price sensor") &&
    editorText.includes("History window") &&
    editorText.includes("Show live camera"),
  editorText.slice(0, 250),
);
editor.remove();

card.remove();
missing.remove();
unconfigured.remove();
await tick(20);

console.log(`\n${passed} smoke checks passed, ${failed} failed.`);
if (failed) process.exitCode = 1;
