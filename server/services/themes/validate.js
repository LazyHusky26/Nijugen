import { HttpError } from "../../lib/errors.js";
import { UPLOAD_NAME } from "../../storage/uploads.js";
import { DEFAULT_THEME } from "./presets.js";

const HEX = /^#[0-9a-f]{6}$/i;
const FONTS = ["sans", "serif", "mono", "rounded"];
const BG_TYPES = ["solid", "gradient", "image"];
const POSITIONS = ["center", "top", "bottom"];
const EFFECT_PRESETS = ["none", "sakura", "snow", "fire", "custom"]; // keep in sync with client lib/effects/presets.js
const ANCHORS = ["top", "middle", "bottom"];
const SHAPES = ["petal", "dot", "streak", "glow"];
const MAX_LAYERS = 3;
const LOGOS = ["spectrum", "accent", "text", "color"];
const WORDMARKS = ["text", "accent", "spectrum", "letters"];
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

function bool(value, label) {
  if (typeof value !== "boolean") throw bad(`${label} must be true or false`);
  return value;
}

function colorList(value, label) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 4) throw bad(`${label} needs 1 to 4 colors`);
  return value.map((color, i) => hex(color, `${label}[${i}]`));
}

function spectrum(value) {
  if (!Array.isArray(value) || value.length < 2 || value.length > 8) throw bad("brand.colors needs 2 to 8 colors");
  return value.map((color, i) => hex(color, `brand.colors[${i}]`));
}

// A min/max pair may arrive in either order
const ordered = (a, b) => [Math.min(a, b), Math.max(a, b)];

// One layer of a custom effect: every field is range-checked and the layer is rebuilt from scratch
function validateLayer(layer, index) {
  const path = `effect.layers[${index}]`;
  if (!layer || typeof layer !== "object") throw bad(`${path} must be an object`);
  const num = (key, min, max) => number(layer[key], `${path}.${key}`, min, max);

  if (layer.kind === "particles") {
    if (!SHAPES.includes(layer.shape)) throw bad(`${path}.shape must be one of ${SHAPES.join(", ")}`);
    const [sizeMin, sizeMax] = ordered(num("sizeMin", 1, 80), num("sizeMax", 1, 80));
    const [speedMin, speedMax] = ordered(num("speedMin", 0, 600), num("speedMax", 0, 600));
    const [alphaMin, alphaMax] = ordered(num("alphaMin", 0.05, 1), num("alphaMax", 0.05, 1));
    return {
      kind: "particles", shape: layer.shape, count: num("count", 1, 400),
      sizeMin, sizeMax, speedMin, speedMax, angle: num("angle", 0, 360), sway: num("sway", 0, 150),
      alphaMin, alphaMax, twinkle: num("twinkle", 0, 1), glow: bool(layer.glow, `${path}.glow`),
      colors: colorList(layer.colors, `${path}.colors`),
    };
  }
  if (layer.kind === "glow") {
    const [radiusMin, radiusMax] = ordered(num("radiusMin", 100, 1000), num("radiusMax", 100, 1000));
    const anchor = layer.anchor ?? "top";
    if (!ANCHORS.includes(anchor)) throw bad(`${path}.anchor must be one of ${ANCHORS.join(", ")}`);
    return {
      kind: "glow", count: num("count", 1, 8), radiusMin, radiusMax, drift: num("drift", 0, 2),
      alpha: num("alpha", 0.02, 0.6), stretch: num("stretch", 1, 4), anchor, colors: colorList(layer.colors, `${path}.colors`),
    };
  }
  if (layer.kind === "waves") {
    if (!["bottom", "top"].includes(layer.from)) throw bad(`${path}.from must be bottom or top`);
    return {
      kind: "waves", count: num("count", 1, 5), height: num("height", 40, 600), amplitude: num("amplitude", 4, 150),
      wavelength: num("wavelength", 150, 1600), speed: num("speed", 0, 400), alpha: num("alpha", 0.05, 0.8),
      from: layer.from, colors: colorList(layer.colors, `${path}.colors`),
    };
  }
  throw bad(`${path}.kind must be particles, glow or waves`);
}

export function validateEffect(input) {
  const fx = { ...DEFAULT_THEME.effect, ...(input && typeof input === "object" ? input : {}) };
  if (!EFFECT_PRESETS.includes(fx.preset)) throw bad(`effect.preset must be one of ${EFFECT_PRESETS.join(", ")}`);
  if (!Array.isArray(fx.layers) || fx.layers.length > MAX_LAYERS) throw bad(`effect.layers must be a list of up to ${MAX_LAYERS} layers`);

  const layers = fx.layers.map(validateLayer);
  if (fx.preset === "custom" && layers.length === 0) throw bad("a custom effect needs at least one layer");

  return {
    preset: fx.preset,
    amount: number(fx.amount, "effect.amount", 10, 200),
    speed: number(fx.speed, "effect.speed", 10, 200),
    size: number(fx.size, "effect.size", 10, 200),
    color: fx.color === null ? null : hex(fx.color, "effect.color"),
    overlay: bool(fx.overlay, "effect.overlay"),
    layers,
  };
}

// Rebuilds the theme from checked values only, so nothing unexpected ever reaches the CSS
function validateBrand(input) {
  const brand = { ...DEFAULT_THEME.brand, ...(input && typeof input === "object" ? input : {}) };
  if (!LOGOS.includes(brand.logo)) throw bad(`brand.logo must be one of ${LOGOS.join(", ")}`);
  if (!WORDMARKS.includes(brand.wordmark)) throw bad(`brand.wordmark must be one of ${WORDMARKS.join(", ")}`);
  return {
    colors: spectrum(brand.colors),
    line: bool(brand.line, "brand.line"),
    logo: brand.logo,
    logoColor: hex(brand.logoColor, "brand.logoColor"),
    wordmark: brand.wordmark,
  };
}

export function validateTheme(input) {
  if (!input || typeof input !== "object") throw bad("expected an object");

  const colors = { ...DEFAULT_THEME.colors, ...input.colors };
  const bg = { ...DEFAULT_THEME.background, ...input.background };

  if (!BG_TYPES.includes(bg.type)) throw bad(`background.type must be one of ${BG_TYPES.join(", ")}`);
  if (!FONTS.includes(input.font ?? DEFAULT_THEME.font)) throw bad(`font must be one of ${FONTS.join(", ")}`);
  if (bg.image !== null && !UPLOAD_NAME.test(bg.image)) throw bad("background.image is not a valid upload");
  if (!POSITIONS.includes(bg.position)) throw bad(`background.position must be one of ${POSITIONS.join(", ")}`);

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
    },
    effect: validateEffect(input.effect),
    brand: validateBrand(input.brand),
    font: input.font ?? DEFAULT_THEME.font,
    radius: number(input.radius ?? DEFAULT_THEME.radius, "radius", 0, 32),
  };
}
