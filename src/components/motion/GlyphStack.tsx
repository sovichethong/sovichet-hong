"use client";

import { useEffect, useRef } from "react";

// Code symbols ordered from light to dark; index 0 is blank.
export const GLYPH_RAMP = " ·:;-=+<>{}#";
const CELL_W = 5.5;
const CELL_H = 8.5;

// Three layers of a backend, in units where a layer is 2 wide.
const HALF_W = 1;
const HALF_H = 0.18;
const GAP = 0.74;
const PITCH = 0.52;

/** A gently swaying stack of service layers drawn in code symbols, with a request passing down it. */
export default function GlyphStack({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const colors = [2, 3, 4].map(
      (i) => css.getPropertyValue(`--color-glyph-${i}`).trim() || "#8aa5de"
    );
    const font = css.getPropertyValue("--font-code").trim() || "monospace";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let elapsed = 0;
    let lastFrame = 0;
    let turn = 0;
    let turnTarget = 0;

    const draw = (ms: number) => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;
      ctx.font = `500 9px ${font}`;
      ctx.textBaseline = "top";

      const unit = Math.min(width / 3, height / 3.35);
      // Sways instead of spinning, which is calmer beside text.
      const yaw = 0.6 + Math.sin(ms * 0.00035) * 0.3 + turn;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(PITCH);
      const sinP = Math.sin(PITCH);
      // The layers start apart and settle together once.
      const gap = GAP + 0.3 * Math.pow(1 - Math.min(1, ms / 1400), 3);
      // The request runs from above the top layer to below the bottom one.
      const pulse = 1.7 - ((ms / 1300) % 4.4);

      // Same view direction for every cell, turned into the stack's own space.
      const dx = -sinY * cosP;
      const dy = -sinP;
      const dz = -cosY * cosP;

      for (let py = 0; py < height; py += CELL_H) {
        const sy = (height / 2 - py) / unit + 0.06;
        for (let px = 0; px < width; px += CELL_W) {
          const sx = (px - width / 2) / unit;
          const wy = sy * cosP + sinP * 10;
          const wz = -sy * sinP + cosP * 10;
          const ox = sx * cosY + wz * sinY;
          const oz = -sx * sinY + wz * cosY;

          let near = Infinity;
          let tone = 0;

          for (let i = -1; i <= 1; i++) {
            const cy = i * gap;
            const tx = (-Math.sign(dx) * HALF_W - ox) / dx;
            const ty = (cy + HALF_H - wy) / dy;
            const tz = (-Math.sign(dz) * HALF_W - oz) / dz;
            const t = Math.max(tx, ty, tz);
            if (t >= near) continue;
            const hx = ox + t * dx;
            const hy = wy + t * dy;
            const hz = oz + t * dz;
            const e = 1e-6;
            if (
              Math.abs(hx) > HALF_W + e ||
              Math.abs(hz) > HALF_W + e ||
              Math.abs(hy - cy) > HALF_H + e
            )
              continue;

            near = t;
            if (t === ty) {
              const edge = Math.max(Math.abs(hx), Math.abs(hz));
              tone = edge > 0.94 ? 0.55 : 0.14;
              // The request lands as a ripple that spreads and fades.
              const age = i - pulse;
              if (age > 0 && age < 1.5) {
                const ring = 1 - Math.abs(Math.hypot(hx, hz) - age * 0.9) / 0.17;
                tone += Math.max(0, ring) * (1.2 - age * 0.6);
              }
            } else {
              // Light comes from the left, so faces turned right are darker.
              const facing =
                t === tx ? -Math.sign(dx) * cosY : Math.sign(dz) * sinY;
              tone = 0.76 + 0.2 * facing;
            }
          }

          if (near === Infinity) {
            // Soft shadow on the ground below the stack.
            const t = (-GAP - 0.5 - wy) / dy;
            const reach = Math.hypot(ox + t * dx, oz + t * dz) / 1.6;
            tone = reach < 1 ? 0.26 * (1 - reach) + 0.06 : 0;
          }
          if (tone < 0.08) continue;

          tone = Math.min(1, tone);
          ctx.fillStyle = colors[Math.min(2, Math.floor(tone * 3))];
          ctx.globalAlpha = 0.55 + tone * 0.45;
          ctx.fillText(GLYPH_RAMP[Math.max(1, Math.round(tone * (GLYPH_RAMP.length - 1)))], px, py);
        }
      }
      ctx.globalAlpha = 1;
    };

    // With reduced motion, one still picture of the settled stack.
    const still = () => draw(1900);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) still();
      else draw(elapsed);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - lastFrame < 33) return;
      // Long gaps (off screen, slow device) count as one short step, so the stack never jumps.
      elapsed += Math.min(now - lastFrame, 100);
      lastFrame = now;
      turn += (turnTarget - turn) * 0.06;
      draw(elapsed);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      turnTarget = (e.clientX / window.innerWidth - 0.5) * 0.5;
    };

    resize();
    if (reduce) document.fonts?.ready.then(still);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // A hidden canvas never intersects, so small screens do no work.
    const io = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
