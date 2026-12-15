import { readdir } from "node:fs/promises";
import { HttpError } from "../lib/errors.js";
import { BUILT_IN_THEMES, DEFAULT_THEME, DEFAULT_THEME_ID } from "../services/themes/presets.js";
import { STARTER_THEMES } from "../services/themes/starters.js";
import { validateTheme } from "../services/themes/validate.js";
import { dataPath, readJson, writeJson, removeFile } from "./files.js";
import { getProfile, listProfiles, updateProfile } from "./profiles.js";
import { getSettings, updateSettings } from "./settings.js";
import { uploadPath } from "./uploads.js";

const ID_PATTERN = /^[a-f0-9-]{36}$/;
const themeFile = (id) => dataPath("themes", `${id}.json`);
const migrations = new Map();

// Fills in fields older saved themes don't have yet
function normalize(theme) {
  try {
    return validateTheme(theme);
  } catch {
    return DEFAULT_THEME;
  }
}

function checkName(name) {
  const trimmed = String(name ?? "").trim();
  if (!trimmed || trimmed.length > 40) throw new HttpError(400, "Theme name must be 1-40 characters");
  return trimmed;
}

async function readUserThemes() {
  let files = [];
  try {
    files = await readdir(dataPath("themes"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
  const saved = await Promise.all(files.filter((f) => f.endsWith(".json")).map((f) => readJson(dataPath("themes", f), null)));
  return saved.filter(Boolean).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

// Built-in themes first, then the user's saved ones (without the first-run seeding below)
async function listAll() {
  const user = (await readUserThemes()).map((t) => ({ ...t, theme: normalize(t.theme), builtIn: false }));
  return [...BUILT_IN_THEMES.map((t) => ({ ...t, builtIn: true })), ...user];
}

// Adds the starter themes the first time ever, then remembers it, so deleting one keeps it deleted.
// Requests can arrive together, so they share one seeding run
let seeding = null;
function ensureStarters() {
  seeding ??= seedStarters().catch((err) => {
    seeding = null;
    throw err;
  });
  return seeding;
}

async function seedStarters() {
  if ((await getSettings()).startersSeeded) return;
  const taken = (await listAll()).map((t) => t.name);
  for (const starter of STARTER_THEMES) {
    const saved = { id: crypto.randomUUID(), name: uniqueName(starter.name, taken), theme: validateTheme(starter.theme), createdAt: new Date().toISOString() };
    taken.push(saved.name);
    await writeJson(themeFile(saved.id), saved);
  }
  await updateSettings({ startersSeeded: true });
}

export async function listThemes() {
  await ensureStarters();
  return listAll();
}

export async function getTheme(id) {
  const builtIn = BUILT_IN_THEMES.find((t) => t.id === id);
  if (builtIn) return { ...builtIn, builtIn: true };

  const saved = ID_PATTERN.test(id) ? await readJson(themeFile(id), null) : null;
  if (!saved) throw new HttpError(404, "Theme not found");
  return { ...saved, theme: normalize(saved.theme), builtIn: false };
}

function uniqueName(name, taken) {
  const lower = new Set(taken.map((n) => n.toLowerCase()));
  let candidate = name;
  for (let n = 2; lower.has(candidate.toLowerCase()); n++) candidate = `${name} (${n})`;
  return candidate;
}

export async function createTheme({ name, theme }) {
  const taken = (await listThemes()).map((t) => t.name);
  const created = {
    id: crypto.randomUUID(),
    name: uniqueName(checkName(name), taken),
    theme: validateTheme(theme),
    createdAt: new Date().toISOString(),
  };
  await writeJson(themeFile(created.id), created);
  return { ...created, builtIn: false };
}

// Deletes an uploaded image once nothing uses it anymore: no theme background and no profile picture
export async function removeImageIfUnused(image) {
  if (!image) return;
  const [themes, profiles] = await Promise.all([listThemes(), listProfiles()]);
  const used = themes.some((t) => t.theme.background.image === image) || profiles.some((p) => p.avatar === image);
  if (!used) await removeFile(uploadPath(image));
}

export async function updateTheme(id, { name, theme }) {
  const existing = await getTheme(id);
  if (existing.builtIn) throw new HttpError(400, "Built-in themes can't be edited; save a copy instead");

  const next = {
    id,
    name: name === undefined ? existing.name : checkName(name),
    theme: theme === undefined ? existing.theme : validateTheme(theme),
    createdAt: existing.createdAt,
  };
  await writeJson(themeFile(id), next);
  if (existing.theme.background.image !== next.theme.background.image) {
    await removeImageIfUnused(existing.theme.background.image);
  }
  return { ...next, builtIn: false };
}

export async function deleteTheme(id) {
  const existing = await getTheme(id);
  if (existing.builtIn) throw new HttpError(400, "Built-in themes can't be deleted");

  await removeFile(themeFile(id));
  // Anyone using the deleted theme goes back to the default
  for (const profile of await listProfiles()) {
    if (profile.themeId === id) await updateProfile(profile.id, { themeId: DEFAULT_THEME_ID });
  }
  await removeImageIfUnused(existing.theme.background.image);
}

// Profiles from before the theme library stored a full theme.json; turn it into a saved theme
async function migrateLegacyTheme(profile) {
  const legacyPath = dataPath("profiles", profile.id, "theme.json");
  const legacy = await readJson(legacyPath, null);
  if (!legacy) return DEFAULT_THEME_ID;

  const created = await createTheme({ name: "My theme", theme: normalize(legacy) });
  await updateProfile(profile.id, { themeId: created.id });
  await removeFile(legacyPath);
  return created.id;
}

export async function getActiveTheme(profileId) {
  const profile = await getProfile(profileId);
  if (!profile) throw new HttpError(404, "Profile not found");

  let themeId = profile.themeId;
  if (!themeId) {
    // Two requests can arrive together, so share one migration per profile
    if (!migrations.has(profileId)) {
      migrations.set(profileId, migrateLegacyTheme(profile).finally(() => migrations.delete(profileId)));
    }
    themeId = await migrations.get(profileId);
  }

  const found = (await getTheme(themeId).catch(() => null)) ?? (await getTheme(DEFAULT_THEME_ID));
  return { themeId: found.id, theme: found.theme };
}

export async function setActiveTheme(profileId, themeId) {
  if (!(await getProfile(profileId))) throw new HttpError(404, "Profile not found");
  await getTheme(themeId);
  await updateProfile(profileId, { themeId });
  return getActiveTheme(profileId);
}
