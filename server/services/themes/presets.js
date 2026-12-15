const background = { type: "solid", from: "#0f0f14", to: "#1a1a24", angle: 180, image: null, overlay: 40, blur: 0, position: "center" };
// The brand: a spectrum (2-8 colors) behind the logo mark, the navbar line and other touches. Dark and Light are plain on purpose
// (one color, no navbar line); the rainbow look belongs to the "Nijugen" starter theme and to anyone who builds their own.
// logo: spectrum|accent|text|color (logoColor is the color for "color"); wordmark (the "Nijugen" text): text|accent|spectrum|letters
const plainBrand = (accent) => ({ colors: [accent, accent], line: false, logo: "accent", logoColor: accent, wordmark: "text" });
const effect = { preset: "none", amount: 100, speed: 100, size: 100, color: null, overlay: false, layers: [] };

// The only built-in themes; users build everything else themselves
export const BUILT_IN_THEMES = [
  {
    id: "builtin-dark",
    name: "Dark",
    theme: {
      colors: { bg: "#0f0f14", surface: "#1a1a24", text: "#f2f2f7", muted: "#9a9ab0", accent: "#3b82f6" },
      background,
      effect,
      brand: plainBrand("#3b82f6"),
      font: "sans",
      radius: 8,
    },
  },
  {
    id: "builtin-light",
    name: "Light",
    theme: {
      colors: { bg: "#f7f7fb", surface: "#ffffff", text: "#1a1a24", muted: "#6b6b80", accent: "#2563eb" },
      background: { ...background, from: "#f7f7fb", to: "#ffffff" },
      effect,
      brand: plainBrand("#2563eb"),
      font: "sans",
      radius: 8,
    },
  },
];

export const DEFAULT_THEME_ID = "builtin-dark";
export const DEFAULT_THEME = BUILT_IN_THEMES[0].theme;
