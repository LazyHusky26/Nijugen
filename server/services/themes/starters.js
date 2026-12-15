// Themes added to the library once, on first run. "Nijugen" is the signature rainbow look. Unlike the built-ins they're ordinary saved themes: editable and deletable
export const STARTER_THEMES = [
  {
    name: "Nijugen",
    theme: {
      colors: { bg: "#0c0c14", surface: "#161622", text: "#f4f4fb", muted: "#9c9cb4", accent: "#db2777" },
      background: { type: "gradient", from: "#10101c", to: "#16203a", angle: 160, image: null, overlay: 40, blur: 0, position: "center" },
      effect: {
        preset: "custom", amount: 100, speed: 100, size: 100, color: null, overlay: true, // over the page: behind it the banner and covers hide most of it
        layers: [
          // Warm light along the top, cool light along the bottom (soft, since they wash over the page), sparkles rising through both
          { kind: "glow", count: 4, radiusMin: 320, radiusMax: 520, drift: 0.25, alpha: 0.1, stretch: 2, anchor: "top", colors: ["#ff5d73", "#ff9f43", "#ffd84d", "#34d399"] },
          { kind: "glow", count: 3, radiusMin: 320, radiusMax: 560, drift: 0.2, alpha: 0.1, stretch: 2, anchor: "bottom", colors: ["#34d399", "#38bdf8", "#3b82f6"] },
          {
            kind: "particles", shape: "glow", count: 70, sizeMin: 3, sizeMax: 7, speedMin: 16, speedMax: 40, angle: 270, sway: 16,
            alphaMin: 0.55, alphaMax: 1, twinkle: 0.5, glow: true, colors: ["#ff5d73", "#ffd84d", "#34d399", "#38bdf8"],
          },
        ],
      },
      // Every letter of "Nijugen" gets its own color along the spectrum
      brand: { colors: ["#ff5d73", "#ff9f43", "#ffd84d", "#34d399", "#38bdf8", "#3b82f6"], line: true, logo: "spectrum", logoColor: "#ffffff", wordmark: "letters" },
      font: "rounded",
      radius: 14,
    },
  },
];
