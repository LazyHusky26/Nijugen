// Themes added to the library once, on first run. Unlike the built-ins they're ordinary saved themes: editable and deletable
export const STARTER_THEMES = [
  {
    name: "Rainbow",
    theme: {
      colors: { bg: "#0c0c14", surface: "#161622", text: "#f4f4fb", muted: "#9c9cb4", accent: "#db2777" },
      background: { type: "gradient", from: "#10101c", to: "#16203a", angle: 160, image: null, overlay: 40, blur: 0, position: "center" },
      effect: {
        preset: "custom", amount: 100, speed: 100, size: 100, color: null, overlay: false,
        layers: [
          // Warm light along the top, cool light along the bottom, sparkles rising through both
          { kind: "glow", count: 4, radiusMin: 320, radiusMax: 520, drift: 0.25, alpha: 0.16, stretch: 2, anchor: "top", colors: ["#ff5d73", "#ff9f43", "#ffd84d", "#34d399"] },
          { kind: "glow", count: 3, radiusMin: 320, radiusMax: 560, drift: 0.2, alpha: 0.16, stretch: 2, anchor: "bottom", colors: ["#34d399", "#38bdf8", "#3b82f6"] },
          {
            kind: "particles", shape: "glow", count: 36, sizeMin: 2, sizeMax: 5, speedMin: 14, speedMax: 36, angle: 270, sway: 14,
            alphaMin: 0.4, alphaMax: 0.9, twinkle: 0.5, glow: true, colors: ["#ff5d73", "#ffd84d", "#34d399", "#38bdf8"],
          },
        ],
      },
      font: "rounded",
      radius: 14,
    },
  },
];
