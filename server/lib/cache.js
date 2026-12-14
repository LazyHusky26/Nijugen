import { createHash } from "node:crypto";
import { dataPath, readJson, writeJson } from "../storage/files.js";

const memory = new Map();

// Checks memory, then data/cache on disk, then runs `load`; results are saved to both
export async function cached(key, ttlMs, load) {
  const file = dataPath("cache", `${createHash("sha1").update(key).digest("hex")}.json`);

  let entry = memory.get(key) ?? (await readJson(file, null));
  if (entry && entry.expires > Date.now()) {
    memory.set(key, entry);
    return entry.value;
  }

  entry = { value: await load(), expires: Date.now() + ttlMs };
  memory.set(key, entry);
  writeJson(file, entry).catch((err) => console.error("Cache write failed:", err.message));
  return entry.value;
}
