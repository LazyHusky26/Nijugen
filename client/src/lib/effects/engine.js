import { createParticles } from "./particles.js";
import { createGlow } from "./glow.js";
import { createWaves } from "./waves.js";

const KINDS = { particles: createParticles, glow: createGlow, waves: createWaves };

// Builds every layer of an effect for a canvas of `size` and returns update/draw for the whole stack
export function createScene(layers, size, options) {
  const built = layers.map((layer, i) => KINDS[layer.kind](layer, size, { ...options, seed: 1000 + i }));
  return {
    update: (dt) => built.forEach((layer) => layer.update(dt)),
    draw: (ctx) => built.forEach((layer) => layer.draw(ctx)),
  };
}
