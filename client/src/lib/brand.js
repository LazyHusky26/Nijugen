// Helpers for a theme's `brand` (the spectrum behind the logo, navbar line and other rainbow touches)
// Plain (what Dark gives): no rainbow anywhere; used only if a theme arrives without a brand
export const DEFAULT_BRAND = { colors: ["#3b82f6", "#3b82f6"], line: false, logo: "accent", logoColor: "#3b82f6", wordmark: "text" };

// The full rainbow look, one click away in the Brand editor
export const RAINBOW_BRAND = {
  colors: ["#ff5d73", "#ff9f43", "#ffd84d", "#34d399", "#38bdf8", "#3b82f6"],
  line: true,
  logo: "spectrum",
  wordmark: "letters",
};

export const spectrumCss = (colors) => `linear-gradient(90deg, ${colors.join(", ")})`;

const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

// The color a fraction `t` (0 to 1) of the way along the spectrum, blending between neighbouring colors
export function sampleColor(colors, t) {
  const x = Math.min(Math.max(t, 0), 1) * (colors.length - 1);
  const i = Math.min(Math.floor(x), colors.length - 2);
  const [a, b] = [rgb(colors[i]), rgb(colors[i + 1])];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * (x - i))).join(", ")})`;
}
