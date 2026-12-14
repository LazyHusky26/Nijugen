import { HttpError } from "../lib/errors.js";
import { dataPath } from "./files.js";

const TYPES = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };
const MAX_BYTES = 8 * 1024 * 1024;

// Saved names are always "<uuid>.<ext>"; anything else is rejected
export const UPLOAD_NAME = /^[a-f0-9-]{36}\.(png|jpg|webp|gif)$/;

export const uploadPath = (file) => dataPath("uploads", file);

export async function saveUpload(buffer, contentType) {
  const ext = TYPES[contentType];
  if (!ext) throw new HttpError(400, "Only PNG, JPG, WebP or GIF images are allowed");
  if (buffer.byteLength > MAX_BYTES) throw new HttpError(413, "Image must be under 8 MB");

  const file = `${crypto.randomUUID()}.${ext}`;
  await Bun.write(uploadPath(file), buffer);
  return { file };
}
