import { HttpError } from "../../lib/errors.js";
import { getTheme, createTheme } from "../../storage/themes.js";
import { saveUpload, uploadPath } from "../../storage/uploads.js";
import { validateTheme } from "./validate.js";

const MIME = { png: "image/png", jpg: "image/jpeg", webp: "image/webp", gif: "image/gif" };

// A theme file carries its background image inside it, so it works on any machine
export async function exportTheme(id) {
  const { name, theme } = await getTheme(id);
  const file = theme.background.image;

  let image = null;
  if (file) {
    const bytes = await Bun.file(uploadPath(file)).arrayBuffer().catch(() => null);
    if (bytes) image = { type: MIME[file.split(".").pop()], data: Buffer.from(bytes).toString("base64") };
  }

  return {
    app: "nijugen",
    version: 1,
    name,
    theme: { ...theme, background: { ...theme.background, image: null } },
    image,
  };
}

// Accepts an exported file, or a bare theme object
export async function importTheme(input) {
  if (!input || typeof input !== "object") throw new HttpError(400, "Not a theme file");
  const raw = input.theme ?? input;
  if (typeof raw !== "object") throw new HttpError(400, "Not a theme file");

  const theme = validateTheme({ ...raw, background: { ...raw.background, image: null } });
  if (input.image) {
    if (typeof input.image.data !== "string") throw new HttpError(400, "Invalid image data");
    const { file } = await saveUpload(Buffer.from(input.image.data, "base64"), input.image.type);
    theme.background.image = file;
  }

  return createTheme({ name: input.theme ? input.name ?? "Imported theme" : "Imported theme", theme });
}
