// The built card: every small tile has one shape in one grid, and every row of the pages starts with its disc.
import assert from "node:assert/strict";
import { Window } from "happy-dom";
const win = new Window({ url: "http://localhost/" });
for (const key of ["window", "document", "Document", "DocumentFragment", "customElements", "HTMLElement", "HTMLDialogElement", "HTMLTemplateElement", "SVGElement", "Element", "Node", "ShadowRoot", "Event", "CustomEvent", "MouseEvent", "KeyboardEvent", "CSSStyleSheet", "ResizeObserver", "IntersectionObserver", "MutationObserver"]) {
  try { if (win[key] !== undefined) globalThis[key] = win[key]; } catch { /* read-only in Node */ }
}
globalThis.requestAnimationFrame = (callback) => setTimeout(() => callback(Date.now()), 0);

const library = await import("@bitosome/ha-card-ui");
const { hass, cardConfig, applyScenario, helper } = await import("../preview/states.js");
await import("../dist/bambu-printer-card.js");

const original = hass.states;
let card;
const push = () => { card.hass = { ...hass, callService: async () => undefined, callWS: async (message) => helper.read(message) }; };
const settle = async (rounds = 8) => { for (let i = 0; i < rounds; i++) { await card.updateComplete; await new Promise((resolve) => setTimeout(resolve, 2)); } };
const mount = async (scenario, prepare = () => {}) => {
  card?.remove();
  hass.states = original;
  applyScenario(scenario);
  prepare();
  card = document.createElement("bambu-printer-card");
  card.setConfig({ ...cardConfig, show_camera: false });
  document.body.append(card);
  push();
  await settle(20);
};
const $ = (selector) => card.shadowRoot.querySelector(selector);
const $$ = (selector) => [...card.shadowRoot.querySelectorAll(selector)];
const words = (node) => node?.textContent?.replace(/\s+/g, " ").trim() ?? "";
const click = async (label, scope = "ha-card") => {
  const button = $$(`${scope} button`).find((item) => (item.getAttribute("aria-label") || words(item)).startsWith(label));
  assert.ok(button && !button.disabled, `"${label}" can be pressed`);
  button.click();
  await settle();
};
const pass = (name) => console.log(`PASS: ${name}`);

const DISC = ".family-device-disc, .family-row-disc, .tray-swatch";
/** The disc comes before the first word, and nothing but a control or a chevron follows the words. */
const startsWithDisc = (node, where) => {
  const disc = node.querySelector(DISC);
  assert.ok(disc, `${where}: "${words(node).slice(0, 60)}" has a disc`);
  const texts = [...node.querySelectorAll("*")].filter((item) => !item.children.length && words(item));
  if (texts.length) {
    assert.ok(disc.compareDocumentPosition(texts[0]) & 4, `${where}: the disc of "${words(node).slice(0, 60)}" stands left of its words`);
  }
  assert.equal(node.querySelectorAll(DISC).length, 1, `${where}: "${words(node).slice(0, 60)}" has one disc`);
};
const ROWS = ".family-control-row, .family-switch-row, .family-navigation-row, .check-row, .fan-row, .spool-open, .problem-row, .start-line, .print-record > summary, .collapsible > summary, .feed-head";
const checkLayout = (where, scope) => {
  let tiles = 0;
  for (const root of [card.shadowRoot, $("printer-accessory-controls")?.shadowRoot].filter(Boolean)) {
    for (const grid of root.querySelectorAll(root === card.shadowRoot ? `${scope} .family-tile-grid` : ".family-tile-grid")) {
      for (const cell of grid.children) {
        const face = cell.matches(".family-device-face") ? cell : cell.querySelector(".family-device-face");
        assert.ok(face, `${where}: only tiles stand in the grid`);
        assert.doesNotMatch(cell.getAttribute("style") ?? "", /grid-column|width/, `${where}: no tile has a width of its own`);
        startsWithDisc(face, where);
        tiles++;
      }
    }
    // A tile outside the grid would have its own width.
    for (const face of root.querySelectorAll(".family-device-face")) assert.ok(face.closest(".family-tile-grid"), `${where}: ${words(face)}`);
  }
  for (const row of $$(scope).flatMap((node) => [...node.querySelectorAll(ROWS)])) startsWithDisc(row, where);
  return tiles;
};

// Main view -----------------------------------------------------------------------
await mount("printing");
assert.equal($$("main .family-tile-grid").length, 1, "readings and sources of filament share one grid");
assert.deepEqual($$("main .family-tile-grid > *").map((tile) => tile.dataset.reading ?? tile.dataset.source),
  ["left-nozzle", "right-nozzle", "bed", "chamber", "AMS 1", "AMS 2"], "two full rows of three");
assert.equal($$("nav.family-tile-grid > *").length, 3);
for (const scenario of ["ready", "printing", "paused", "error", "failed", "offline", "starting", "no-helper", "one-nozzle", "external-spools", "track-switch", "warnings"]) {
  await mount(scenario);
  assert.ok(checkLayout(`main view, ${scenario}`, "ha-card") > 3);
}
pass("the main view is one grid of equal tiles with their icons on the left");

// The grid itself is the library's: three to a row, leftovers in halves.
assert.match(library.tileStyles.cssText, /\.family-tile-grid\s*\{[^}]*repeat\(6, minmax\(0, 1fr\)\)/);
assert.match(library.tileStyles.cssText, /\.family-tile-grid > \*\s*\{\s*grid-column: span 2;/);
const shared = new Set(Object.values(library).map((item) => item?.cssText).filter(Boolean));
const own = ["bambu-printer-card", "printer-accessory-controls"].flatMap((tag) =>
  customElements.get(tag).elementStyles.map((sheet) => sheet.cssText).filter((text) => !shared.has(text))).join("\n");
assert.doesNotMatch(own, /\.family-(tile-grid|device-disc|row-disc)[^{,]*\{/, "the card changes neither the grid nor the discs");
assert.doesNotMatch(own, /\.family-metric|\.stat-grid|\.tray-choices/, "no grid of its own beside it");
pass("the grid and the discs are the library's own");

// Dialog pages ---------------------------------------------------------------------
const PAGES = [
  ["Control", "ready", ["Control"]],
  ["Fans, sound and camera", "ready", ["Control", "Fans, sound and camera"], 7],
  ["Calibrate", "ready", ["Control", "Calibrate"]],
  ["Print speed", "printing", ["Print speed"], 4],
  ["Skip objects", "printing", ["Skip objects"]],
  ["Filament", "ready", ["Filament"]],
  ["AMS 2 tray 1", "ready", ["Filament", "AMS 2 tray 1"], 4],
  ["Dry filament · AMS 2", "idle", ["Filament", "Dry filament in AMS 2"]],
  ["Start print", "idle", ["Print again"], 4],
  ["Starting print", "starting", ["Prints", "Starting"]],
  ["Printer details", "jam", ["Details"], 18],
  ["Printer details", "warnings", ["Details"], 18],
  ["Print history", "printing", ["Prints", "Print history"], 4],
  ["Prints", "ready", ["Prints"]],
];
for (const [title, scenario, path, tiles = 0] of PAGES) {
  await mount(scenario);
  for (const [depth, label] of path.entries()) await click(label, depth ? "dialog" : "ha-card");
  assert.equal($("dialog")?.getAttribute("aria-label"), title);
  assert.ok(checkLayout(title, "dialog") >= tiles, `${title} has its ${tiles} tiles`);
  const bare = $$("dialog .family-tile-grid").filter((grid) => !grid.children.length);
  assert.equal(bare.length, 0, `${title}: no empty grid`);
}
pass("every page shows readings and choices as tiles, and starts each row with its disc");

await mount("ready", () => {
  const id = Object.keys(hass.states).find((entity) => /^light\..*chamber_light$/.test(entity));
  hass.states = { ...hass.states, [id]: { ...hass.states[id], state: "unknown" } };
});
await click("Control");
await click("Fans, sound and camera", "dialog");
assert.match(words($("dialog")), /Chamber light ?The printer does not report its state ?On ?Off/);
checkLayout("a light without a state", "dialog");
pass("a light without a reported state is a row with a button for each");

card.remove();
await win.happyDOM.close();
