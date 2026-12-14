// A theme is plain data; the client turns it into CSS variables
function theme(colors, background, font, radius) {
  return { colors, background: { type: "solid", from: colors.bg, to: colors.surface, angle: 180, image: null, overlay: 40, ...background }, font, radius };
}

export const BUILT_IN_PRESETS = [
  {
    id: "builtin-nijugen",
    name: "Nijugen",
    theme: theme({ bg: "#0f0f14", surface: "#1a1a24", text: "#f2f2f7", muted: "#9a9ab0", accent: "#8b5cf6" }, {}, "sans", 8),
  },
  {
    id: "builtin-sakura",
    name: "Sakura",
    theme: theme(
      { bg: "#1a0f16", surface: "#2a1823", text: "#fdf0f6", muted: "#c79bb2", accent: "#ff6fa5" },
      { type: "gradient", from: "#1a0f16", to: "#3a1a32", angle: 160 },
      "rounded",
      16,
    ),
  },
  {
    id: "builtin-midnight",
    name: "Midnight Ocean",
    theme: theme(
      { bg: "#070d1a", surface: "#101a2e", text: "#e6f0ff", muted: "#8aa0c0", accent: "#38bdf8" },
      { type: "gradient", from: "#070d1a", to: "#0b2a4d", angle: 180 },
      "sans",
      6,
    ),
  },
  {
    id: "builtin-ember",
    name: "Ember",
    theme: theme({ bg: "#140c0a", surface: "#221512", text: "#fff1ea", muted: "#c0a090", accent: "#ff7a3d" }, {}, "mono", 4),
  },
  {
    id: "builtin-paper",
    name: "Paper (light)",
    theme: theme({ bg: "#f7f5ef", surface: "#ffffff", text: "#1f1d1a", muted: "#6b665c", accent: "#c2410c" }, {}, "serif", 10),
  },
];

export const DEFAULT_THEME = BUILT_IN_PRESETS[0].theme;
