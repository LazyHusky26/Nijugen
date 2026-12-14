// The sliders each layer kind shows in the effect maker: [key, label, min, max, step, unit]
export const LAYER_FIELDS = {
  particles: [
    ["count", "Amount", 1, 400, 1],
    ["sizeMin", "Smallest size", 1, 80, 0.5, "px"],
    ["sizeMax", "Largest size", 1, 80, 0.5, "px"],
    ["speedMin", "Slowest speed", 0, 600, 1],
    ["speedMax", "Fastest speed", 0, 600, 1],
    ["angle", "Direction", 0, 360, 1, "°"],
    ["sway", "Sway", 0, 150, 1, "px"],
    ["alphaMin", "Faintest", 0.05, 1, 0.05],
    ["alphaMax", "Strongest", 0.05, 1, 0.05],
    ["twinkle", "Twinkle", 0, 1, 0.05],
  ],
  glow: [
    ["count", "Blobs", 1, 8, 1],
    ["radiusMin", "Smallest radius", 100, 1000, 10, "px"],
    ["radiusMax", "Largest radius", 100, 1000, 10, "px"],
    ["drift", "Drift speed", 0, 2, 0.05],
    ["alpha", "Strength", 0.02, 0.6, 0.02],
    ["stretch", "Sideways stretch", 1, 4, 0.1, "×"],
  ],
  waves: [
    ["count", "Waves", 1, 5, 1],
    ["height", "Band height", 40, 600, 10, "px"],
    ["amplitude", "Wave height", 4, 150, 1, "px"],
    ["wavelength", "Wavelength", 150, 1600, 10, "px"],
    ["speed", "Speed", 0, 400, 5],
    ["alpha", "Strength", 0.05, 0.8, 0.05],
  ],
};

export const SHAPES = [["petal", "Petal"], ["dot", "Dot"], ["streak", "Streak"], ["glow", "Soft"]];
