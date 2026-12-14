import { hexToRgba } from "../theme.js";
import { mulberry32 } from "./rng.js";

// Big soft colored blobs drifting slowly (aurora, haze, light leaks)
export function createGlow(layer, { w, h }, { seed }) {
  const rand = mulberry32(seed);
  const between = (min, max) => min + (max - min) * rand();
  const scale = Math.min(w, h) / 1080;
  const alpha = Math.min(0.6, layer.alpha * layer.amount);

  // Where on the screen the blobs float: [lowest, highest] as a fraction of the height
  const [yMin, yMax] = { top: [0.1, 0.5], middle: [0.3, 0.7], bottom: [0.65, 0.95] }[layer.anchor ?? "top"];

  const blobs = Array.from({ length: layer.count }, (_, i) => ({
    x: 0.15 + rand() * 0.7,
    y: between(yMin, yMax),
    r: between(layer.radiusMin, layer.radiusMax) * scale * layer.sizeScale,
    color: layer.colors[i % layer.colors.length],
    rate: 0.6 + rand() * 0.8,
    phase: rand() * Math.PI * 2,
  }));
  let t = rand() * 10;

  return {
    update(dt) {
      t += dt * layer.drift * layer.speedScale;
    },
    draw(ctx) {
      for (const b of blobs) {
        const x = (b.x + Math.sin(t * b.rate + b.phase) * 0.18) * w;
        const y = (b.y + Math.cos(t * b.rate * 0.8 + b.phase) * 0.1) * h;

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(layer.stretch, 1);
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, b.r);
        gradient.addColorStop(0, hexToRgba(b.color, alpha));
        gradient.addColorStop(1, hexToRgba(b.color, 0));
        ctx.fillStyle = gradient;
        ctx.fillRect(-b.r, -b.r, b.r * 2, b.r * 2);
        ctx.restore();
      }
    },
  };
}
