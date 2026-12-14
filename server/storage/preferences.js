import { HttpError } from "../lib/errors.js";
import { dataPath, readJson, writeJson } from "./files.js";
import { getProfile } from "./profiles.js";

const DEFAULTS = { effects: true, effectsQuality: "high" };
const QUALITIES = ["high", "low"];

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
  if ("effectsQuality" in patch) {
    if (!QUALITIES.includes(patch.effectsQuality)) throw new HttpError(400, `effectsQuality must be one of ${QUALITIES.join(", ")}`);
    next.effectsQuality = patch.effectsQuality;
  }

  await writeJson(prefsFile(profileId), next);
  return next;
}
