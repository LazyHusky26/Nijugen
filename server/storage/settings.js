import { dataPath, readJson, writeJson } from "./files.js";

const file = dataPath("settings.json");

// App-wide settings; activeProfileId remembers who was watching last
export function getSettings() {
  return readJson(file, { activeProfileId: null });
}

export async function updateSettings(patch) {
  const next = { ...(await getSettings()), ...patch };
  await writeJson(file, next);
  return next;
}
