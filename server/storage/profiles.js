import { readdir } from "node:fs/promises";
import { HttpError } from "../lib/errors.js";
import { dataPath, readJson, writeJson, removeDir } from "./files.js";

const ID_PATTERN = /^[a-f0-9-]{36}$/;
const COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

const profileFile = (id) => dataPath("profiles", id, "profile.json");

// Ids become folder names, so reject anything that isn't a plain UUID
function assertValidId(id) {
  if (!ID_PATTERN.test(id)) throw new HttpError(400, "Invalid profile id");
}

export async function getProfile(id) {
  assertValidId(id);
  return readJson(profileFile(id), null);
}

export async function listProfiles() {
  let ids = [];
  try {
    ids = await readdir(dataPath("profiles"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
  const profiles = await Promise.all(ids.filter((id) => ID_PATTERN.test(id)).map(getProfile));
  return profiles.filter(Boolean).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

function validName(name) {
  const trimmed = String(name ?? "").trim();
  if (!trimmed || trimmed.length > 24) throw new HttpError(400, "Name must be 1-24 characters");
  return trimmed;
}

function validColor(color) {
  if (!COLOR_PATTERN.test(color ?? "")) throw new HttpError(400, "Invalid color");
  return color;
}

export async function createProfile({ name, color }) {
  const trimmed = validName(name);
  validColor(color);

  const profile = { id: crypto.randomUUID(), name: trimmed, color, createdAt: new Date().toISOString() };
  await writeJson(profileFile(profile.id), profile);
  return profile;
}

// Merges `patch` into the saved profile (used for things like the active theme)
export async function updateProfile(id, patch) {
  const profile = await getProfile(id);
  if (!profile) throw new HttpError(404, "Profile not found");
  const next = { ...profile, ...patch, id };
  await writeJson(profileFile(id), next);
  return next;
}

// Changes the name and/or color only; anything else in the body is ignored
export async function editProfile(id, body) {
  const patch = {};
  if (body && "name" in body) patch.name = validName(body.name);
  if (body && "color" in body) patch.color = validColor(body.color);
  return updateProfile(id, patch);
}

export async function deleteProfile(id) {
  assertValidId(id);
  await removeDir(dataPath("profiles", id));
}
