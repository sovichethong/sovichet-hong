"use client";

import { useEffect, useRef } from "react";

// Code symbols ordered from light to dark; index 0 is blank.
const GLYPH_RAMP = " ·:;-=+<>{}#";

export const CIPHER = "0123456789abcdef";
const HOLD_MS = 5500;
const MORPH_MS = 1300;

const box = (x: number, y: number, z: number, w: number, h: number, d: number) => {
  const qx = Math.abs(x) - w;
  const qy = Math.abs(y) - h;
  const qz = Math.abs(z) - d;
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) +
    Math.min(Math.max(qx, qy, qz), 0)
  );
};

/** Repeatable random number from 0 to 1 for a position. */
export const noise = (x: number, y: number) => {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
};

/** Distance from a point to the shape's surface, negative inside. Each shape fits a radius of 1.8. */
type Shape = {
  distance: (x: number, y: number, z: number) => number;
  yaw: number;
  pitch: number;
  /** Drawn in changing hex digits, like encrypted text. */
  cipher?: boolean;
};

const KEY_COS = Math.cos(0.6);
const KEY_SIN = Math.sin(0.6);

// What the work is about: sign-in, encryption, services and data.
const SHAPES: Shape[] = [
  {
    // Key
    yaw: 0.12,
    pitch: 0.2,
    distance: (px, py, z) => {
      const x = px * KEY_COS - py * KEY_SIN;
      const y = px * KEY_SIN + py * KEY_COS;
      const ring = Math.abs(Math.hypot(x + 0.87, y) - 0.52) - 0.15;
      const depth = Math.abs(z) - 0.13;
      const bow =
        Math.hypot(Math.max(ring, 0), Math.max(depth, 0)) + Math.min(Math.max(ring, depth), 0);
      return Math.min(
        bow,
        box(x - 0.56, y, z, 0.96, 0.13, 0.13),
        box(x - 0.87, y + 0.33, z, 0.12, 0.25, 0.13),
        box(x - 1.4, y + 0.38, z, 0.12, 0.3, 0.13)
      );
    },
  },
  {
    // Padlock
    yaw: 0.3,
    pitch: 0.24,
    cipher: true,
    distance: (x, y, z) => {
      const hole = Math.min(
        Math.hypot(x, y + 0.36) - 0.23,
        Math.max(Math.abs(x) - 0.13, Math.abs(y + 0.64) - 0.26)
      );
      const body = Math.max(box(x, y + 0.5, z, 0.86, 0.64, 0.24), -hole);
      const bend = Math.hypot(x, Math.max(y - 0.5, 0)) - 0.52;
      const shackle = Math.max(Math.hypot(bend, z) - 0.15, -y);
      return Math.min(body, shackle);
    },
  },
  {
    // Stack of service layers
    yaw: 0.6,
    pitch: 0.52,
    distance: (x, y, z) => box(x, y - 0.74 * Math.max(-1, Math.min(1, Math.round(y / 0.74))), z, 1, 0.18, 1),
  },
  {
    // Database
    yaw: 0.6,
    pitch: 0.45,
    distance: (x, y, z) => {
      const side = Math.hypot(x, z) - 0.95;
      const lid = Math.abs(y - 0.68 * Math.max(-1, Math.min(1, Math.round(y / 0.68)))) - 0.28;
      return Math.hypot(Math.max(side, 0), Math.max(lid, 0)) + Math.min(Math.max(side, lid), 0);
    },
  },
];

/** A gently swaying object drawn in code symbols that turns from a key into a padlock, a stack and a database. */
export default function GlyphShapes({ className }: { className?: string }) {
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
      // About 40 rows of symbols, so the shape keeps its detail when it is small on a phone.
      const cellH = Math.min(8.5, Math.max(5, height / 40));
      const cellW = cellH * 0.65;
      ctx.font = `500 ${cellH + 0.5}px ${font}`;
      ctx.textBaseline = "top";

      const step = Math.floor(ms / (HOLD_MS + MORPH_MS));
      const from = SHAPES[step % SHAPES.length];
      const to = SHAPES[(step + 1) % SHAPES.length];
      const m = Math.max(0, (ms % (HOLD_MS + MORPH_MS)) - HOLD_MS) / MORPH_MS;
      const morph = m * m * (3 - 2 * m);
      const distance = (x: number, y: number, z: number) => {
        const d = from.distance(x, y, z);
        return morph ? d + (to.distance(x, y, z) - d) * morph : d;
      };

      // Symbols scramble while one shape turns into the next, and stay scrambled on the padlock.
      const cipher = Math.max(
        Math.sin(m * Math.PI),
        (from.cipher ? 1 - morph : 0) + (to.cipher ? morph : 0)
      );

      const unit = Math.min(width / 3, height / 3.35);
      // Sways instead of spinning, which is calmer beside text.
      const yaw = from.yaw + (to.yaw - from.yaw) * morph + Math.sin(ms * 0.00035) * 0.3 + turn;
      const pitch = from.pitch + (to.pitch - from.pitch) * morph;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      // A ring of light spreads over the top faces, like a request arriving.
      const ripple = ((ms / 1300) % 2.2) * 0.9;

      // Same view direction for every cell, turned into the object's own space.
      const dx = -sinY * cosP;
      const dy = -sinP;
      const dz = -cosY * cosP;

      for (let py = 0; py < height; py += cellH) {
        const sy = (height / 2 - py) / unit + 0.06;
        for (let px = 0; px < width; px += cellW) {
          const sx = (px - width / 2) / unit;
          const wy = sy * cosP + sinP * 10;
          const wz = -sy * sinP + cosP * 10;
          const ox = sx * cosY + wz * sinY;
          const oz = -sx * sinY + wz * cosY;

          let hit = false;
          let tone = 0;

          // Walk along the view line, each time by the distance to the nearest surface.
          let t = sx * sx + sy * sy < 3.3 ? 8.2 : Infinity;
          for (let i = 0; i < 40 && t < 11.8; i++) {
            const d = distance(ox + t * dx, wy + t * dy, oz + t * dz);
            if (d < 0.008) {
              hit = true;
              break;
            }
            t += d;
          }

          if (hit) {
            const hx = ox + t * dx;
            const hy = wy + t * dy;
            const hz = oz + t * dz;
            // A wide sample blurs the direction at corners, which draws the edges.
            const e = 0.05;
            let nx = distance(hx + e, hy, hz) - distance(hx - e, hy, hz);
            let ny = distance(hx, hy + e, hz) - distance(hx, hy - e, hz);
            let nz = distance(hx, hy, hz + e) - distance(hx, hy, hz - e);
            const len = Math.hypot(nx, ny, nz) || 1;
            nx /= len;
            ny /= len;
            nz /= len;
            // Light comes from the upper left, so tops are pale and faces turned right are dark.
            const top = Math.max(0, ny);
            tone = (0.76 + 0.2 * (nx * cosY - nz * sinY)) * (1 - top) + 0.14 * top;
            if (top > 0.9) {
              const ring = 1 - Math.abs(Math.hypot(hx, hz) - ripple) / 0.17;
              tone += Math.max(0, ring) * (1 - ripple * 0.4);
            }
          }

          if (!hit) {
            // Soft shadow on the ground below the object.
            const g = (-1.24 - wy) / dy;
            const reach = Math.hypot(ox + g * dx, oz + g * dz) / 1.6;
            tone = reach < 1 ? 0.26 * (1 - reach) + 0.06 : 0;
          }
          if (tone < 0.08) continue;

          tone = Math.min(1, tone);
          ctx.fillStyle = colors[Math.min(2, Math.floor(tone * 3))];
          ctx.globalAlpha = 0.55 + tone * 0.45;
          let glyph = GLYPH_RAMP[Math.max(1, Math.round(tone * (GLYPH_RAMP.length - 1)))];
          if (hit && tone > 0.3 && cipher) {
            // Each cell keeps its own clock, so digits change here and there, not all at once.
            const seed = noise(px, py);
            if (seed < cipher)
              glyph = CIPHER[Math.floor(noise(px + Math.floor(ms / 1400 + seed * 9) * 17, py) * 16)];
          }
          ctx.fillText(glyph, px, py);
        }
      }
      ctx.globalAlpha = 1;
    };

    // With reduced motion, one still picture of the key.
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
      // Long gaps (off screen, slow device) count as one short step, so the object never jumps.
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
    // No work while the shape is off screen.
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
