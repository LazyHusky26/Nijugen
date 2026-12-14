import { createHash } from "node:crypto";
import { readdir, rm } from "node:fs/promises";
import { dataPath, readJson, writeJson } from "../storage/files.js";

const memory = new Map();
const MAX_IN_MEMORY = 500; // oldest entries go first, so unique searches can't fill memory

function remember(key, entry) {
  memory.delete(key);
  memory.set(key, entry);
  if (memory.size > MAX_IN_MEMORY) memory.delete(memory.keys().next().value);
}

// Checks memory, then data/cache on disk, then runs `load`; results are saved to both
export async function cached(key, ttlMs, load) {
  const file = dataPath("cache", `${createHash("sha1").update(key).digest("hex")}.json`);

  let entry = memory.get(key) ?? (await readJson(file, null));
  if (entry && entry.expires > Date.now()) {
    remember(key, entry);
    return entry.value;
  }

  entry = { value: await load(), expires: Date.now() + ttlMs };
  remember(key, entry);
  writeJson(file, entry).catch((err) => console.error("Cache write failed:", err.message));
  return entry.value;
}

// Deletes cache files whose answers have expired (or can't be read)
export async function pruneCache() {
  let names;
  try {
    names = await readdir(dataPath("cache"));
  } catch {
    return; // no cache folder yet
  }
  const now = Date.now();
  for (const name of names.filter((n) => n.endsWith(".json"))) {
    const path = dataPath("cache", name);
    const entry = await readJson(path, null).catch(() => null);
    if (!(entry?.expires > now)) await rm(path, { force: true });
  }
}
