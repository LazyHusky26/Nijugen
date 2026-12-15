import { HttpError } from "../lib/errors.js";
import { isChoiceName, PARAM_KEY } from "../services/stream.js";
import { dataPath, readJson, writeJson } from "./files.js";
import { getProfile } from "./profiles.js";

const DEFAULTS = { effects: true, effectsQuality: "high", effectsScope: "all", startupAnimation: true, streamChoices: {}, paramChoices: {} };
const QUALITIES = ["high", "low"];
const SCOPES = ["home", "all"]; // which pages show the background effect (default: every page)

const prefsFile = (profileId) => dataPath("profiles", profileId, "preferences.json");

// Per-profile settings that belong to the person, not to a theme (e.g. effects on/off)
export async function getPreferences(profileId) {
  if (!(await getProfile(profileId))) throw new HttpError(404, "Profile not found");
  return { ...DEFAULTS, ...(await readJson(prefsFile(profileId), {})) };
}

export async function updatePreferences(profileId, patch) {
  if (!patch || typeof patch !== "object") throw new HttpError(400, "Expected an object");
  const next = await getPreferences(profileId);

  if ("effects" in patch) {
    if (typeof patch.effects !== "boolean") throw new HttpError(400, "effects must be true or false");
    next.effects = patch.effects;
  }
  if ("startupAnimation" in patch) {
    if (typeof patch.startupAnimation !== "boolean") throw new HttpError(400, "startupAnimation must be true or false");
    next.startupAnimation = patch.startupAnimation;
  }
  if ("effectsQuality" in patch) {
    if (!QUALITIES.includes(patch.effectsQuality)) throw new HttpError(400, `effectsQuality must be one of ${QUALITIES.join(", ")}`);
    next.effectsQuality = patch.effectsQuality;
  }

  if ("effectsScope" in patch) {
    if (!SCOPES.includes(patch.effectsScope)) throw new HttpError(400, `effectsScope must be one of ${SCOPES.join(", ")}`);
    next.effectsScope = patch.effectsScope;
  }

  // The picks for the user's own stream inserts, e.g. { audio: "dub" }
  if ("streamChoices" in patch) {
    const choices = patch.streamChoices;
    const entries = choices && typeof choices === "object" && !Array.isArray(choices) ? Object.entries(choices) : null;
    if (!entries || entries.length > 5 || !entries.every(([name, value]) => isChoiceName(name) && typeof value === "string" && value.length <= 60)) {
      throw new HttpError(400, "streamChoices must be an object of insert names and choices");
    }
    next.streamChoices = Object.fromEntries(entries);
  }

  // The picks for parameters set to be chosen on the watch page, e.g. { color: "ff7800" }
  if ("paramChoices" in patch) {
    const choices = patch.paramChoices;
    const entries = choices && typeof choices === "object" && !Array.isArray(choices) ? Object.entries(choices) : null;
    if (!entries || entries.length > 12 || !entries.every(([key, value]) => PARAM_KEY.test(key) && typeof value === "string" && value.length <= 500)) {
      throw new HttpError(400, "paramChoices must be an object of parameter names and values");
    }
    next.paramChoices = Object.fromEntries(entries);
  }

  await writeJson(prefsFile(profileId), next);
  return next;
}
