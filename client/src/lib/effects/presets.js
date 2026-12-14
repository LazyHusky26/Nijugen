// Effects are plain data: a list of layers the engine draws. Sizes and speeds are pixels (per second) on a 1080p screen.
// Keep the preset ids and layer fields in sync with the server's validate.js.
export const EFFECT_PRESETS = {
  sakura: {
    label: "Sakura petals",
    layers: [
      {
        kind: "particles", shape: "petal", count: 38, sizeMin: 7, sizeMax: 15, speedMin: 28, speedMax: 65, angle: 78, sway: 45,
        alphaMin: 0.55, alphaMax: 0.95, twinkle: 0, glow: false, colors: ["#ffb7d1", "#ff8fb8", "#ffd1e1"],
      },
    ],
  },
  snow: {
    label: "Snow",
    layers: [
      {
        kind: "particles", shape: "dot", count: 130, sizeMin: 1.5, sizeMax: 4.5, speedMin: 24, speedMax: 65, angle: 90, sway: 18,
        alphaMin: 0.45, alphaMax: 0.95, twinkle: 0, glow: false, colors: ["#ffffff", "#dbeafe"],
      },
    ],
  },
  fire: {
    label: "Fire & embers",
    layers: [
      // A warm glow along the bottom, with embers rising through it
      {
        kind: "glow", count: 3, radiusMin: 350, radiusMax: 600, drift: 0.4, alpha: 0.28, stretch: 2, anchor: "bottom",
        colors: ["#ff4d00", "#ff7a00", "#ffb000"],
      },
      {
        kind: "particles", shape: "glow", count: 70, sizeMin: 2, sizeMax: 6, speedMin: 50, speedMax: 140, angle: 270, sway: 30,
        alphaMin: 0.5, alphaMax: 1, twinkle: 0.6, glow: true, colors: ["#ff5a00", "#ff8c1a", "#ffc233"],
      },
    ],
  },
};

// What a freshly added layer starts as in the effect maker
export const LAYER_DEFAULTS = {
  particles: {
    kind: "particles", shape: "dot", count: 60, sizeMin: 2, sizeMax: 6, speedMin: 20, speedMax: 60, angle: 90, sway: 10,
    alphaMin: 0.4, alphaMax: 0.9, twinkle: 0, glow: false, colors: ["#ffffff"],
  },
  glow: { kind: "glow", count: 3, radiusMin: 300, radiusMax: 500, drift: 0.3, alpha: 0.2, stretch: 1.5, anchor: "top", colors: ["#60a5fa"] },
  waves: { kind: "waves", count: 3, height: 220, amplitude: 30, wavelength: 700, speed: 40, alpha: 0.3, from: "bottom", colors: ["#38bdf8"] },
};

export const KIND_LABELS = { particles: "Particles", glow: "Glow", waves: "Waves" };
export const MAX_LAYERS = 3;

export const EFFECT_LIST = [
  ["none", "None"],
  ...Object.entries(EFFECT_PRESETS).map(([id, preset]) => [id, preset.label]),
  ["custom", "Custom"],
];

// A built-in effect rewritten as a custom one (same look, but its layers can be edited)
export function toCustom(effect) {
  return Object.hasOwn(EFFECT_PRESETS, effect.preset) ? { ...effect, preset: "custom", layers: EFFECT_PRESETS[effect.preset].layers } : effect;
}

// The layers to draw, with the theme's amount/speed/size sliders (100 = as written) and optional color override applied
export function resolveEffect(effect) {
  const layers = effect.preset === "custom" ? effect.layers : EFFECT_PRESETS[effect.preset]?.layers;
  if (!layers?.length) return null;

  return layers.map((layer) => ({
    ...layer,
    amount: effect.amount / 100,
    speedScale: effect.speed / 100,
    sizeScale: effect.size / 100,
    colors: effect.color ? [effect.color] : layer.colors,
  }));
}
