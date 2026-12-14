import { validateStream } from "../services/stream.js";
import { dataPath, readJson, writeJson } from "./files.js";

const file = dataPath("stream.json");
const NONE = { url: "", inserts: [], params: [], sandbox: true };

// The streaming link settings, shared by everyone on this site; nothing is set up until the user adds a link
export async function getStream() {
  try {
    return validateStream(await readJson(file, NONE));
  } catch {
    return NONE; // a hand-edited file that no longer makes sense counts as "not set up"
  }
}

export async function saveStream(input) {
  const stream = validateStream(input);
  await writeJson(file, stream);
  return stream;
}
