"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var notificationServicesModel_exports = {};
__export(notificationServicesModel_exports, {
  MESSAGE_SUFFIX: () => MESSAGE_SUFFIX,
  SERVICE_CAPS: () => SERVICE_CAPS,
  SERVICE_TYPES: () => SERVICE_TYPES,
  flatConfigToModel: () => flatConfigToModel,
  flatEntryToModel: () => flatEntryToModel,
  modelEntryToFlat: () => modelEntryToFlat,
  modelToFlatConfig: () => modelToFlatConfig
});
module.exports = __toCommonJS(notificationServicesModel_exports);
const SERVICE_TYPES = [
  "telegram",
  "gotify",
  "nspanel",
  "pushover",
  "whatsapp",
  "json",
  "history",
  "email",
  "alexa2",
  "sayit"
];
const MESSAGE_SUFFIX = {
  new: "MessageNew",
  remove: "MessageRemove",
  removeAll: "MessageAllRemove",
  all: "MessageAll",
  manualAll: "manualAll",
  removeManualAll: "removeManualAll",
  title: "Title",
  header: "Header",
  footer: "Footer"
};
const BASE_MESSAGES = ["new", "remove", "removeAll"];
const MANUAL_MESSAGES = ["manualAll", "removeManualAll"];
const SERVICE_CAPS = {
  telegram: {
    adapter: "single",
    multiInstance: true,
    manualFilter: true,
    messages: [...BASE_MESSAGES, ...MANUAL_MESSAGES],
    extras: ["UserId", "withNoSound", "parse_mode", "ChatID"]
  },
  whatsapp: {
    adapter: "single",
    multiInstance: true,
    manualFilter: true,
    messages: [...BASE_MESSAGES, ...MANUAL_MESSAGES],
    extras: ["Phonenumber"]
  },
  pushover: {
    adapter: "single",
    multiInstance: true,
    manualFilter: true,
    messages: [...BASE_MESSAGES, "title", ...MANUAL_MESSAGES],
    extras: ["Sound", "Priority", "Device"]
  },
  gotify: {
    adapter: "single",
    multiInstance: true,
    manualFilter: true,
    messages: [...BASE_MESSAGES, "title", ...MANUAL_MESSAGES],
    extras: ["Priority", "contentType"]
  },
  nspanel: {
    adapter: "single",
    manualFilter: true,
    messages: [...BASE_MESSAGES, "title", ...MANUAL_MESSAGES],
    extras: ["Priority", "alwaysOn", "Target"]
  },
  alexa2: {
    adapter: "single",
    manualFilter: true,
    messages: [...BASE_MESSAGES, ...MANUAL_MESSAGES],
    extras: ["device_ids", "volumen", "Audio", "sounds_enabled", "sounds"]
  },
  sayit: {
    adapter: "array",
    manualFilter: true,
    messages: [...BASE_MESSAGES, ...MANUAL_MESSAGES],
    extras: ["volumen", "Audio", "sounds_enabled"]
  },
  email: {
    adapter: "single",
    multiInstance: true,
    manualFilter: true,
    messages: [...BASE_MESSAGES, "title", "header", "footer", ...MANUAL_MESSAGES],
    extras: ["line_break", "Recipients"]
  },
  json: {
    adapter: "none",
    manualFilter: false,
    messages: ["all", "removeAll"],
    extras: ["parse"]
  },
  history: {
    adapter: "none",
    manualFilter: false,
    messages: ["new", "remove"],
    extras: ["allinOne"]
  }
};
function flatEntryToModel(service, flat) {
  const caps = SERVICE_CAPS[service];
  const entry = {
    providers: {
      dwd: !!flat[`${service}_DwdEnabled`],
      uwz: !!flat[`${service}_UwzEnabled`],
      zamg: !!flat[`${service}_ZamgEnabled`],
      // NINA came later: a missing key (older configs) counts as enabled
      nina: flat[`${service}_NinaEnabled`] !== false
    },
    filter: {
      auto: {
        type: flat[`${service}_TypeFilter`] || [],
        level: flat[`${service}_LevelFilter`] ?? 0
      }
    },
    messages: {},
    extras: {}
  };
  if (caps.adapter === "single") {
    entry.adapter = flat[`${service}_Adapter`] ?? "none";
  } else if (caps.adapter === "array") {
    entry.adapters = flat[`${service}_Adapter_Array`] || [];
  }
  if (caps.manualFilter) {
    entry.filter.manual = {
      type: flat[`${service}_ManualTypeFilter`] || [],
      level: flat[`${service}_ManualLevelFilter`] ?? 0
    };
  }
  for (const key of caps.messages) {
    const v = flat[`${service}_${MESSAGE_SUFFIX[key]}`];
    if (v !== void 0) {
      entry.messages[key] = v;
    }
  }
  for (const suffix of caps.extras) {
    const v = flat[`${service}_${suffix}`];
    if (v !== void 0) {
      entry.extras[suffix] = v;
    }
  }
  return entry;
}
function modelEntryToFlat(service, entry) {
  const caps = SERVICE_CAPS[service];
  const flat = {};
  flat[`${service}_DwdEnabled`] = !!entry.providers?.dwd;
  flat[`${service}_UwzEnabled`] = !!entry.providers?.uwz;
  flat[`${service}_ZamgEnabled`] = !!entry.providers?.zamg;
  flat[`${service}_NinaEnabled`] = entry.providers?.nina !== false;
  flat[`${service}_TypeFilter`] = entry.filter?.auto?.type ?? [];
  flat[`${service}_LevelFilter`] = entry.filter?.auto?.level ?? 0;
  if (caps.adapter === "single") {
    flat[`${service}_Adapter`] = entry.adapter ?? "none";
  } else if (caps.adapter === "array") {
    flat[`${service}_Adapter_Array`] = entry.adapters ?? [];
  }
  if (caps.manualFilter) {
    flat[`${service}_ManualTypeFilter`] = entry.filter?.manual?.type ?? [];
    flat[`${service}_ManualLevelFilter`] = entry.filter?.manual?.level ?? 0;
  }
  for (const key of caps.messages) {
    const v = entry.messages?.[key];
    if (v !== void 0) {
      flat[`${service}_${MESSAGE_SUFFIX[key]}`] = v;
    }
  }
  for (const suffix of caps.extras) {
    const v = entry.extras?.[suffix];
    if (v !== void 0) {
      flat[`${service}_${suffix}`] = v;
    }
  }
  return flat;
}
function flatConfigToModel(flat) {
  const model = {};
  for (const service of SERVICE_TYPES) {
    model[service] = flatEntryToModel(service, flat);
  }
  return model;
}
function modelToFlatConfig(model) {
  const flat = {};
  if (!model) {
    return flat;
  }
  for (const service of SERVICE_TYPES) {
    const entry = model[service];
    if (entry) {
      Object.assign(flat, modelEntryToFlat(service, entry));
    }
  }
  return flat;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MESSAGE_SUFFIX,
  SERVICE_CAPS,
  SERVICE_TYPES,
  flatConfigToModel,
  flatEntryToModel,
  modelEntryToFlat,
  modelToFlatConfig
});
//# sourceMappingURL=notificationServicesModel.js.map
