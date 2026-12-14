import { useEffect, useRef } from "react";
import { createScene } from "../../lib/effects/engine.js";
import { resolveEffect } from "../../lib/effects/presets.js";

// Draws an effect on a canvas that fills its parent. Rests on one still frame under "reduce motion".
export default function BackgroundEffects({ effect, quality = "high" }) {
  const canvasRef = useRef(null);
  const settings = JSON.stringify([effect, quality]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const layers = resolveEffect(effect);
    if (!canvas || !layers) return;

    const ctx = canvas.getContext("2d");
    const low = quality === "low";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene;
    let size;
    let frameId;
    let last = 0;

    function draw() {
      ctx.clearRect(0, 0, size.w, size.h);
      scene.draw(ctx);
    }

    function build() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, low ? 1 : 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = { w: rect.width, h: rect.height };
      scene = createScene(layers, size, { low });
      draw();
    }

    function frame(now) {
      frameId = requestAnimationFrame(frame);
      if (low && now - last < 33) return; // Low quality: about 30 frames a second
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      scene.update(dt);
      draw();
    }

    build();
    if (!reduceMotion) frameId = requestAnimationFrame(frame);
    const observer = new ResizeObserver(build);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [settings]);

  if (effect.preset === "none") return null;
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
