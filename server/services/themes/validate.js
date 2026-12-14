import { HttpError } from "../../lib/errors.js";
import { UPLOAD_NAME } from "../../storage/uploads.js";
import { DEFAULT_THEME } from "./presets.js";

const HEX = /^#[0-9a-f]{6}$/i;
const FONTS = ["sans", "serif", "mono", "rounded"];
const BG_TYPES = ["solid", "gradient", "image"];
const POSITIONS = ["center", "top", "bottom"];
const EFFECTS = ["none"]; // animated backgrounds get added here later
const COLOR_KEYS = ["bg", "surface", "text", "muted", "accent"];

const bad = (msg) => new HttpError(400, `Invalid theme: ${msg}`);

function hex(value, label) {
  if (typeof value !== "string" || !HEX.test(value)) throw bad(`${label} must be a color like #8b5cf6`);
  return value.toLowerCase();
}

function number(value, label, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw bad(`${label} must be between ${min} and ${max}`);
  return n;
}

// Rebuilds the theme from checked values only, so nothing unexpected ever reaches the CSS
export function validateTheme(input) {
  if (!input || typeof input !== "object") throw bad("expected an object");

  const colors = { ...DEFAULT_THEME.colors, ...input.colors };
  const bg = { ...DEFAULT_THEME.background, ...input.background };

  if (!BG_TYPES.includes(bg.type)) throw bad(`background.type must be one of ${BG_TYPES.join(", ")}`);
  if (!FONTS.includes(input.font ?? DEFAULT_THEME.font)) throw bad(`font must be one of ${FONTS.join(", ")}`);
  if (bg.image !== null && !UPLOAD_NAME.test(bg.image)) throw bad("background.image is not a valid upload");
  if (!POSITIONS.includes(bg.position)) throw bad(`background.position must be one of ${POSITIONS.join(", ")}`);
  if (!EFFECTS.includes(bg.effect)) throw bad(`background.effect must be one of ${EFFECTS.join(", ")}`);

  return {
    colors: Object.fromEntries(COLOR_KEYS.map((key) => [key, hex(colors[key], `colors.${key}`)])),
    background: {
      type: bg.type,
      from: hex(bg.from, "background.from"),
      to: hex(bg.to, "background.to"),
      angle: number(bg.angle, "background.angle", 0, 360),
      image: bg.image,
      overlay: number(bg.overlay, "background.overlay", 0, 90),
      blur: number(bg.blur, "background.blur", 0, 20),
      position: bg.position,
      effect: bg.effect,
    },
    font: input.font ?? DEFAULT_THEME.font,
    radius: number(input.radius ?? DEFAULT_THEME.radius, "radius", 0, 32),
  };
}
