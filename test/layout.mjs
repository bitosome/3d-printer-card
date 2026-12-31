// The built card: every small tile has one shape in one grid, and every row of the pages starts with its disc.
import assert from "node:assert/strict";
import { Window } from "happy-dom";
const win = new Window({ url: "http://localhost/" });
for (const key of ["window", "document", "Document", "DocumentFragment", "customElements", "HTMLElement", "HTMLDialogElement", "HTMLTemplateElement", "SVGElement", "Element", "Node", "ShadowRoot", "Event", "CustomEvent", "MouseEvent", "KeyboardEvent", "CSSStyleSheet", "ResizeObserver", "IntersectionObserver", "MutationObserver"]) {
  try { if (win[key] !== undefined) globalThis[key] = win[key]; } catch { /* read-only in Node */ }
}
globalThis.requestAnimationFrame = (callback) => setTimeout(() => callback(Date.now()), 0);

const library = await import("@bitosome/ha-card-ui");
const { hass, cardConfig, applyScenario, helper, previewPrefix } = await import("../preview/states.js");
const { PRINTER_DEVICE } = await import("../preview/printer-sim.js");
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
const ROWS = ".family-control-row, .family-switch-row, .family-navigation-row, .family-disclosure-toggle, .family-range, .check-row, .spool-open, .problem-row, .start-line, .feed-head, .chart-head";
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
  for (const item of $$(`${scope} .family-notice`)) assert.ok(item.querySelector(".family-notice-icon")?.icon, `${where}: "${words(item).slice(0, 60)}" has an icon`);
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
assert.doesNotMatch(own, /--family-row-(disc|icon)-size/, "a disc has the size it has on every other card, also on a phone");
assert.doesNotMatch(own, /\.(group|rows|data-row|hint|control-hint|collapsible|fold-copy|in-words|form-field|stepper-row|fan-row|record-copy|dialog-footer)(?![\w-])/,
  "groups, facts, notes, folded lists and fields have no second version here");
assert.doesNotMatch(own, /^\s*\.family-(title-row|group|facts?|hint|disclosure|surface)\s*\{|^\s*\.hero\.on\s*\{/m, "nor is the library's version changed");
pass("the grid, the discs, the groups and the rows are the library's own");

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
  ["Set filament · Left external spool", "external-spools", ["Filament", "Left external spool", "Set filament"]],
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
  // Also what is inside the folded lists and the prints of the history.
  for (const toggle of $$("dialog .family-disclosure-toggle")) toggle.click();
  await settle();
  checkLayout(`${title}, unfolded`, "dialog");
  for (const box of $$("dialog input[type=checkbox]")) assert.ok(box.closest(".family-check"), `${title}: a box has the library's look`);
  for (const field of $$("dialog select, dialog input:not([type=checkbox], [type=range])")) {
    assert.ok(field.closest(".family-stepper") || field.classList.contains("family-input"), `${title}: a field has the library's look`);
  }
  assert.equal($$("dialog footer :is(small, p)").length, 0, `${title}: only buttons stand in the footer`);
  const bare = $$("dialog .family-tile-grid").filter((grid) => !grid.children.length);
  assert.equal(bare.length, 0, `${title}: no empty grid`);
}
pass("every page shows readings and choices as tiles, and starts each row with its disc");

// One thing looks the same wherever it stands: a fan that runs, a part that heats. -------------
{
  const lit = (disc) => disc && [disc.classList.contains("on"), disc.dataset.deviceTone, disc.dataset.tone ?? "neutral"].join();
  const face = (label) => $$("dialog .family-device-face").find((item) => words(item).startsWith(label));
  const range = (label) => $$("dialog .family-range").find((item) => item.querySelector("input").getAttribute("aria-label") === label);
  const row = (label) => $$("dialog .family-control-row").find((item) => words(item).startsWith(label));
  await mount("printing");
  await click("Control");
  assert.equal(lit(row("Bed").querySelector(".family-row-disc")), "true,heat,neutral", "a heating part is filled, not tinted");
  assert.equal(lit(row("Chamber").querySelector(".family-row-disc")), "false,,neutral");
  await click("Fans, sound and camera", "dialog");
  assert.equal(lit(range("Part cooling").querySelector(".family-row-disc")), "true,active,neutral");
  assert.equal(lit(range("Exhaust").querySelector(".family-row-disc")), "false,,neutral");
  await mount("printing");
  await click("Details");
  for (const [label, tone] of [["Part cooling", "active"], ["Bed", "heat"]]) {
    assert.equal(lit(face(label).querySelector(".family-device-disc")), `true,${tone},neutral`, label);
    assert.ok(face(label).classList.contains("on") && face(label).parentElement.querySelector(".glow-overlay"), `${label} glows on Details`);
  }
  assert.ok(!face("Voltage").parentElement.querySelector(".glow-overlay"));
  pass("a running fan and a heated part have the same disc on every page, and their glow on Details");

  const chart = $("dialog .chart-head");
  assert.equal(chart.querySelectorAll("ha-icon").length, 1, "the row under the chart opens the history, so its title has no chevron");
  assert.equal(chart.getAttribute("aria-label"), "Open power and current history");
}

// The integration renamed these. Every page takes them from the model, not from an id of its own. ----
{
  const entities = hass.entities;
  const rename = (domain, before, after, key, state) => {
    for (const id of Object.keys(hass.states)) if (id.startsWith(`${domain}.`) && id.endsWith(`${previewPrefix}_${before}`)) {
      delete hass.states[id];
      delete hass.entities[id];
    }
    const id = `${domain}.${previewPrefix}_${after}`;
    hass.states[id] = { entity_id: id, state, attributes: {} };
    hass.entities[id] = { device_id: PRINTER_DEVICE, platform: "bambu_lab", translation_key: key };
  };
  const renamed = (door) => () => {
    hass.states = { ...hass.states };
    hass.entities = { ...entities };
    rename("binary_sensor", "enclosure_door", "door", "door_open", door);
    rename("binary_sensor", "firmware_update", "firmware", "firmware_update", "on");
    rename("binary_sensor", "extruder_filament_state", "extruder_filament", "extruder_filament_state", "on");
    rename("sensor", "cooling_fan_speed", "part_fan_speed", "part_fan_speed", "41");
    rename("sensor", "aux_fan_speed", "left_aux_fan_speed", "left_aux_fan_speed", "42");
    rename("sensor", "chamber_fan_speed", "exhaust_fan_speed", "exhaust_fan_speed", "43");
  };
  await mount("printing", renamed("on"));
  assert.match(words($(".notices")), /The enclosure door is open while printing/);
  await click("Details");
  for (const toggle of $$("dialog .family-disclosure-toggle")) toggle.click();
  await settle();
  assert.match(words($("dialog")), /Part cooling 41% Auxiliary 42% Chamber 43%.*Door ?Open.*Filament sensor ?Filament present ?Firmware update ?Available/);
  await mount("idle", renamed("off"));
  await click("Print again");
  assert.match(words($("dialog .start-ready")), /door and lid closed/);
  hass.entities = entities;
  pass("the pages find the readings that the integration renamed");
}

// Their value and unit are too long for a third of a phone.
for (const [config, grids] of [
  [{}, [["Current print cost", "Energy", "Power", "Current", "Voltage", "Plug energy total", "Average tariff", "Tariff now"]]],
  [{ current_entity: undefined, voltage_entity: undefined }, [["Current print cost", "Energy", "Power", "Plug energy total"], ["Average tariff", "Tariff now"]]],
  [{ price_entity: undefined }, [["Energy", "Power", "Current", "Voltage", "Plug energy total"]]],
]) {
  await mount("printing");
  card.setConfig({ ...cardConfig, show_camera: false, ...config });
  await settle();
  await click("Details");
  const shown = [...$('dialog section[aria-label="Power & cost"]').querySelectorAll(".family-tile-grid")].map((grid) =>
    [...grid.children].map((tile) => words(tile.querySelector(".family-device-name"))));
  assert.deepEqual(shown, grids);
  const short = $$('dialog section[aria-label="Power & cost"] .family-device-name.short').map(words);
  assert.equal(short.includes("Avg tariff"), "price_entity" in config === false, "it has a short name for a narrow tile");
}
// The count of the plug only grows. It stays on one line in a third of a phone.
for (const [state, shown] of [["12.345", "12.35 kWh"], ["512.41", "512 kWh"], ["1512.41", "1,512 kWh"], ["unavailable", "Unavailable"]]) {
  await mount("printing", () => helper.set(cardConfig.energy_entity, state));
  await click("Details");
  const tile = $$("dialog .family-device-face").find((item) => words(item).startsWith("Plug energy total"));
  assert.equal(words(tile), `Plug energy totalPlug total ${shown}`.replace(/ kWh$/, "kWh"));
}
pass("the two tariffs stand last, always in halves");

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
