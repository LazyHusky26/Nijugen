import { hexToRgba } from "../theme.js";

const STEP = 10; // horizontal gap between sampled points on a wave

// Layers of rolling waves along the bottom (or top) edge, back ones fainter and slower
export function createWaves(layer, { w, h }) {
  const scale = h / 1080;
  const band = layer.height * scale;
  const amplitude = layer.amplitude * scale * layer.sizeScale;
  const alpha = Math.min(0.9, layer.alpha * layer.amount);
  const fromTop = layer.from === "top";
  let t = 0;

  const waves = Array.from({ length: layer.count }, (_, i) => ({
    phase: i * 1.7,
    direction: i % 2 ? -1 : 1,
    color: layer.colors[i % layer.colors.length],
    depth: (i + 1) / layer.count, // 1 is the wave nearest the edge
  }));

  return {
    update(dt) {
      t += dt * layer.speed * layer.speedScale;
    },
    draw(ctx) {
      for (const wave of waves) {
        const baseline = fromTop ? band * wave.depth : h - band * wave.depth;
        const edge = fromTop ? 0 : h;

        ctx.beginPath();
        ctx.moveTo(0, edge);
        for (let x = 0; x <= w + STEP; x += STEP) {
          const angle = ((x + wave.direction * t * (0.6 + wave.depth * 0.4)) / layer.wavelength) * Math.PI * 2 + wave.phase;
          ctx.lineTo(x, baseline + Math.sin(angle) * amplitude);
        }
        ctx.lineTo(w, edge);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(wave.color, alpha * (0.5 + 0.5 * wave.depth));
        ctx.fill();
      }
    },
  };
}
