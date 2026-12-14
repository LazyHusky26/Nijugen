import { readdir } from "node:fs/promises";
import { HttpError } from "../lib/errors.js";
import { BUILT_IN_PRESETS, DEFAULT_THEME } from "../services/themes/presets.js";
import { validateTheme } from "../services/themes/validate.js";
import { dataPath, readJson, writeJson } from "./files.js";
import { getProfile } from "./profiles.js";

const ID_PATTERN = /^[a-f0-9-]{36}$/;
const presetFile = (id) => dataPath("themes", `${id}.json`);

// Each profile's active theme; falls back to the default until they save one
export async function getProfileTheme(profileId) {
  if (!(await getProfile(profileId))) throw new HttpError(404, "Profile not found");
  return readJson(dataPath("profiles", profileId, "theme.json"), DEFAULT_THEME);
}

export async function saveProfileTheme(profileId, input) {
  if (!(await getProfile(profileId))) throw new HttpError(404, "Profile not found");
  const theme = validateTheme(input);
  await writeJson(dataPath("profiles", profileId, "theme.json"), theme);
  return theme;
}

// Built-in presets first, then ones users saved in data/themes
export async function listPresets() {
  let files = [];
  try {
    files = await readdir(dataPath("themes"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
  const saved = await Promise.all(
    files.filter((f) => f.endsWith(".json")).map((f) => readJson(dataPath("themes", f), null)),
  );
  const user = saved.filter(Boolean).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  return [...BUILT_IN_PRESETS.map((p) => ({ ...p, builtIn: true })), ...user.map((p) => ({ ...p, builtIn: false }))];
}

export async function createPreset({ name, theme }) {
  const trimmed = String(name ?? "").trim();
  if (!trimmed || trimmed.length > 30) throw new HttpError(400, "Preset name must be 1-30 characters");

  const preset = { id: crypto.randomUUID(), name: trimmed, theme: validateTheme(theme), createdAt: new Date().toISOString() };
  await writeJson(presetFile(preset.id), preset);
  return preset;
}

export async function deletePreset(id) {
  if (!ID_PATTERN.test(id)) throw new HttpError(400, "Invalid preset id");
  await Bun.file(presetFile(id)).delete().catch(() => {});
}
