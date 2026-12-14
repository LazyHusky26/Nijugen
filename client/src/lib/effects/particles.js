import { hexToRgba } from "../theme.js";
import { mulberry32 } from "./rng.js";

const REF_AREA = 1920 * 1080; // counts are written for a 1080p screen and scaled to the real size
const MARGIN = 30;

function petalPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.quadraticCurveTo(s * 0.9, -s * 0.2, 0, s);
  ctx.quadraticCurveTo(-s * 0.9, -s * 0.2, 0, -s);
  ctx.fill();
}

// A soft round dot drawn once per color, then stamped (much cheaper than a gradient per particle)
function glowSprite(color) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const g = sprite.getContext("2d");
  const gradient = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.35, hexToRgba(color, 0.5));
  gradient.addColorStop(1, hexToRgba(color, 0));
  g.fillStyle = gradient;
  g.fillRect(0, 0, 64, 64);
  return sprite;
}

// Many small things moving in one direction: petals, snow, embers, rain, fireflies...
export function createParticles(layer, { w, h }, { low, seed }) {
  const rand = mulberry32(seed);
  const between = (min, max) => min + (max - min) * rand();

  const scaled = layer.count * ((w * h) / REF_AREA) * layer.amount * (low ? 0.5 : 1);
  const count = Math.max(Math.min(layer.count, 4), Math.min(400, Math.round(scaled)));
  const angle = (layer.angle * Math.PI) / 180;
  const dirX = Math.cos(angle);
  const dirY = Math.sin(angle);
  const sprites = layer.shape === "glow" ? new Map(layer.colors.map((c) => [c, glowSprite(c)])) : null;

  const particles = Array.from({ length: count }, () => ({
    x: rand() * w,
    y: rand() * h,
    size: between(layer.sizeMin, layer.sizeMax) * layer.sizeScale,
    speed: between(layer.speedMin, layer.speedMax) * layer.speedScale,
    alpha: between(layer.alphaMin, layer.alphaMax),
    color: layer.colors[Math.floor(rand() * layer.colors.length)],
    swayRate: between(0.4, 1.1),
    flutter: between(1.5, 3.5),
    twinkleRate: between(1, 3),
    phase: rand() * Math.PI * 2,
    rot: rand() * Math.PI * 2,
    spin: (rand() - 0.5) * 1.2,
    t: rand() * 10,
  }));

  return {
    update(dt) {
      for (const p of particles) {
        p.t += dt;
        p.rot += p.spin * dt;
        p.x += dirX * p.speed * dt;
        p.y += dirY * p.speed * dt;
        // Leaving one edge re-enters from the opposite one
        if (p.y > h + MARGIN) { p.y = -MARGIN; p.x = rand() * w; }
        else if (p.y < -MARGIN) { p.y = h + MARGIN; p.x = rand() * w; }
        if (p.x > w + MARGIN) { p.x = -MARGIN; p.y = rand() * h; }
        else if (p.x < -MARGIN) { p.x = w + MARGIN; p.y = rand() * h; }
      }
    },
    draw(ctx) {
      ctx.globalCompositeOperation = layer.glow ? "lighter" : "source-over"; // "lighter" brightens where particles overlap
      ctx.lineCap = "round";

      for (const p of particles) {
        const x = p.x + Math.sin(p.t * p.swayRate + p.phase) * layer.sway;
        const twinkle = layer.twinkle ? 1 - layer.twinkle * (0.5 + 0.5 * Math.sin(p.t * p.twinkleRate + p.phase)) : 1;
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (layer.shape === "petal") {
          ctx.save();
          ctx.translate(x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(0.45 + 0.55 * Math.abs(Math.cos(p.t * p.flutter + p.phase)), 1);
          petalPath(ctx, p.size);
          ctx.restore();
        } else if (layer.shape === "streak") {
          ctx.lineWidth = Math.max(1, p.size * 0.5);
          ctx.beginPath();
          ctx.moveTo(x, p.y);
          ctx.lineTo(x - dirX * p.size * 10, p.y - dirY * p.size * 10);
          ctx.stroke();
        } else if (layer.shape === "glow") {
          ctx.drawImage(sprites.get(p.color), x - p.size * 2, p.y - p.size * 2, p.size * 4, p.size * 4);
        } else {
          ctx.beginPath();
          ctx.arc(x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    },
  };
}
