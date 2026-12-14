import { mkdir, readFile, writeFile, rename, rm } from "node:fs/promises";
import { join, dirname } from "node:path";
import { env } from "../config/env.js";

export const dataPath = (...parts) => join(env.dataDir, ...parts);

// Reads a JSON file, or returns `fallback` if it doesn't exist yet
export async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return fallback;
    throw err;
  }
}

// Writes to a temp file first, then renames, so a crash can't leave a half-written file
export async function writeJson(path, data) {
  await mkdir(dirname(path), { recursive: true });
  const tmp = `${path}.tmp`;
  await writeFile(tmp, JSON.stringify(data, null, 2));
  await rename(tmp, path);
}

export function removeFile(path) {
  return rm(path, { force: true });
}

export function removeDir(path) {
  return rm(path, { recursive: true, force: true });
}
