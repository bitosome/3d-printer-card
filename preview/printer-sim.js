// Synthetic Bambu Lab integration: registry, command entities and a pretend printer.
// Mirrors what ha-bambulab 3.0.2 exposes in Developer LAN mode. No device is contacted.

const AREA = "workshop";
export const PRINTER_DEVICE = "device_printer";
export const AMS_DEVICES = ["device_ams_1", "device_ams_2"];

/** ids get the area prefix that Home Assistant adds to newer entities. */
export function controlEntities(prefix, entity) {
  const id = (domain, suffix) => `${domain}.${AREA}_${prefix}_${suffix}`;
  const list = [
    ["button", "pause", "pause", "unknown"],
    ["button", "resume", "resume", "unavailable"],
    ["button", "stop", "stop", "unknown"],
    ["button", "retry_loading_filament", "retry_load_filament", "unavailable"],
    ["button", "filament_loaded", "done_load_filament", "unavailable"],
    ["button", "force_refresh", "refresh", "unknown"],
    ["button", "buzzer_beeping", "buzzer_beeping", "unknown"],
    ["button", "buzzer_silence", "buzzer_silence", "unknown"],
    ["button", "buzzer_fire_alarm", "buzzer_fire_alarm", "unknown"],
    ["number", "nozzle_target_temperature", "target_nozzle_temperature", "220", { min: 0, max: 320, step: 1, unit_of_measurement: "°C" }],
    ["number", "bed_target_temperature", "target_bed_temperature", "60", { min: 0, max: 120, step: 1, unit_of_measurement: "°C" }],
    ["number", "chamber_target_temperature", "target_chamber_temperature", "0", { min: 0, max: 65, step: 1, unit_of_measurement: "°C" }],
    ["number", "print_snapshot_interval", "print_snapshot_interval", "0", { min: 0, max: 3600, step: 1, unit_of_measurement: "s" }],
    ["select", "printing_speed", "printing_speed", "standard", { options: ["silent", "standard", "sport", "ludicrous"] }],
    ["select", "airduct_mode", "airduct_mode", "cooling", { options: ["cooling", "heating"] }],
    ["fan", "part_fan", "part_fan", "on", { percentage: 80, percentage_step: 1 }],
    ["fan", "left_aux_fan", "left_aux_fan", "on", { percentage: 60, percentage_step: 1 }],
    ["fan", "exhaust_fan", "exhaust_fan", "off", { percentage: 0, percentage_step: 1 }],
    ["switch", "prompt_sound", "prompt_sound", "off"],
    ["sensor", "active_nozzle", "active_nozzle", "left"],
    ["sensor", "filament_change_status", "filament_change_status", "idle"],
    ["sensor", "left_extruder_tray", "left_extruder_tray", "Bambu PLA Basic", { ams_index: 0, tray_index: 0 }],
    ["sensor", "right_extruder_tray", "right_extruder_tray", "none"],
    ["sensor", "external_storage_free", "external_storage_free", "10.8", { unit_of_measurement: "GiB" }],
    ["sensor", "external_storage_total", "external_storage_total", "59", { unit_of_measurement: "GiB" }],
    ["sensor", "last_timelapse", "last_timelapse", "video_demo.mp4"],
    ["binary_sensor", "top_cover", "top_cover_open", "off"],
    ["binary_sensor", "left_extruder_filament", "left_extruder_filament_state", "on"],
    ["binary_sensor", "right_extruder_filament", "right_extruder_filament_state", "off"],
  ];
  const states = {};
  const entities = {};
  const add = (entityId, state, attributes, device, key) => {
    states[entityId] = entity(entityId, state, attributes);
    entities[entityId] = { entity_id: entityId, device_id: device, platform: "bambu_lab", translation_key: key };
  };
  for (const [domain, suffix, key, state, attributes] of list) add(id(domain, suffix), state, attributes, PRINTER_DEVICE, key);
  AMS_DEVICES.forEach((device, index) => {
    const base = `ams_${index + 1}`;
    add(id("sensor", `${base}_status`), "idle", {}, device, "ams_status");
    add(id("sensor", `${base}_connected_nozzle`), index ? "right" : "left", {}, device, "connected_nozzle");
    add(id("sensor", `${base}_drying_blocked_by`), index ? "none" : "task_occupied",
      { reasons: index ? [] : ["task_occupied"] }, device, "drying_blocked");
  });
  return { states, entities, id };
}

/** Registry rows for the exact-prefix entities that were there before the update. */
export function legacyRegistry(states, prefix) {
  const entities = {};
  for (const entityId of Object.keys(states)) {
    const suffix = entityId.split(".")[1].startsWith(`${prefix}_`) ? entityId.split(".")[1].slice(prefix.length + 1) : null;
    if (!suffix) continue;
    const ams = /^ams_(\d)_/.exec(suffix);
    const device = ams ? AMS_DEVICES[Number(ams[1]) - 1] : suffix.startsWith("externalspool") ? "device_external" : PRINTER_DEVICE;
    entities[entityId] = { entity_id: entityId, device_id: device, platform: "bambu_lab" };
  }
  return entities;
}

export const devices = {
  [PRINTER_DEVICE]: { id: PRINTER_DEVICE, model: "H2D" },
  [AMS_DEVICES[0]]: { id: AMS_DEVICES[0], model: "AMS 2 Pro", via_device_id: PRINTER_DEVICE },
  [AMS_DEVICES[1]]: { id: AMS_DEVICES[1], model: "AMS 2 Pro", via_device_id: PRINTER_DEVICE },
  device_external: { id: "device_external", model: "External Spool", via_device_id: PRINTER_DEVICE },
};

export const filamentCatalogue = {
  GFA00: { name: "Bambu PLA Basic", filament_vendor: "Bambu Lab", filament_type: "PLA", nozzle_temperature_range_low: "190", nozzle_temperature_range_high: "230" },
  GFL99: { name: "Generic PLA", filament_vendor: "Generic", filament_type: "PLA", nozzle_temperature_range_low: "190", nozzle_temperature_range_high: "240" },
  GFG99: { name: "Generic PETG", filament_vendor: "Generic", filament_type: "PETG", nozzle_temperature_range_low: "220", nozzle_temperature_range_high: "260" },
};

/** Applies a service call to the synthetic states, or throws for anything unknown. */
export function simulate(hass, prefix, control, domain, service, data) {
  const set = (entityId, state, attributes) => {
    const old = hass.states[entityId];
    if (!old) return;
    hass.states = { ...hass.states, [entityId]: { ...old, state, attributes: { ...old.attributes, ...attributes }, last_updated: new Date().toISOString() } };
  };
  const exact = (entityDomain, suffix) => `${entityDomain}.${prefix}_${suffix}`;
  const job = (status) => {
    const running = status === "running";
    const paused = status === "pause";
    // A job that is over has an end in the past.
    if (["finish", "failed", "idle"].includes(status)) set(exact("sensor", "end_time"), new Date().toISOString());
    set(exact("sensor", "print_status"), status);
    set(control("button", "pause"), running ? "unknown" : "unavailable");
    set(control("button", "resume"), paused ? "unknown" : "unavailable");
    set(control("button", "stop"), running || paused ? "unknown" : "unavailable");
    set(control("select", "printing_speed"), running ? "standard" : "unavailable");
    set(control("sensor", "ams_1_drying_blocked_by"), running || paused ? "task_occupied" : "none",
      { reasons: running || paused ? ["task_occupied"] : [] });
  };
  if (domain === "scenario") return job(service);
  const id = data?.entity_id;
  switch (`${domain}.${service}`) {
    case "button.press": {
      if (id === control("button", "pause")) job("pause");
      else if (id === control("button", "resume")) job("running");
      else if (id === control("button", "stop")) job("failed");
      else if (id === control("button", "filament_loaded") || id === control("button", "retry_loading_filament")) {
        set(control("button", "filament_loaded"), "unavailable");
        set(control("button", "retry_loading_filament"), "unavailable");
      }
      return undefined;
    }
    case "number.set_value": {
      set(id, String(data.value));
      const target = /_(nozzle|bed|chamber)_target_temperature$/.exec(id);
      if (target) set(exact("sensor", `${target[1]}_target_temperature`), String(data.value));
      return undefined;
    }
    case "select.select_option":
      return set(id, data.option);
    case "fan.set_percentage":
      return set(id, data.percentage ? "on" : "off", { percentage: data.percentage });
    case "light.turn_on":
    case "light.turn_off":
    case "switch.turn_on":
    case "switch.turn_off":
      return set(id, service === "turn_on" ? "on" : "off");
    case "bambu_lab.move_axis":
    case "bambu_lab.read_rfid":
      return undefined;
    case "bambu_lab.extrude_retract":
      return { response: { Success: true } };
    case "bambu_lab.get_filament_data":
      return { response: filamentCatalogue };
    case "bambu_lab.load_filament":
    case "bambu_lab.unload_filament":
      return set(control("sensor", "filament_change_status"), "heating_nozzle");
    case "bambu_lab.set_filament": {
      const item = filamentCatalogue[data.tray_info_idx];
      return set(id, item.name, {
        empty: false, name: item.name, type: data.tray_type, filament_id: data.tray_info_idx, color: `#${data.tray_color}`, cols: [`#${data.tray_color}`],
        nozzle_temp_min: String(data.nozzle_temp_min), nozzle_temp_max: String(data.nozzle_temp_max),
      });
    }
    case "bambu_lab.start_filament_drying":
    case "bambu_lab.stop_filament_drying": {
      const on = service.startsWith("start");
      const unit = AMS_DEVICES.indexOf(data.device_id) + 1;
      set(exact("binary_sensor", `ams_${unit}_drying`), on ? "on" : "off");
      return undefined;
    }
    case "bambu_lab.skip_objects":
      return set(exact("sensor", "skipped_objects"), String(data.objects.split(",").length), { objects: data.objects.split(",").map(Number) });
    default:
      throw new Error(`The preview does not know ${domain}.${service}.`);
  }
}
