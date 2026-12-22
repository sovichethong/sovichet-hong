"use client";

import { useEffect, useRef } from "react";
import { CIPHER, noise } from "@/components/motion/GlyphShapes";

const CELL_W = 11;
const CELL_H = 17;
const RADIUS = 120;

/** Encrypted digits that light up behind the content where the mouse moves, then fade. Fills its parent. */
export default function HoverCipher() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const css = getComputedStyle(canvas);
    const color = css.getPropertyValue("--color-glyph-3").trim() || "#7a98d6";
    const font = css.getPropertyValue("--font-code").trim() || "monospace";

    let width = 0;
    let height = 0;
    let cols = 0;
    let heat = new Float32Array(0);
    let limit = new Float32Array(0);
    let raf = 0;
    let lastFrame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      ({ width, height } = box);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL_W);
      heat = new Float32Array(cols * Math.ceil(height / CELL_H));
      // Digits stay very faint behind sentences and links, so those are easy to read.
      limit = new Float32Array(heat.length).fill(1);
      for (const el of area.querySelectorAll("p, a")) {
        const t = el.getBoundingClientRect();
        const left = Math.max(0, Math.floor((t.left - box.left) / CELL_W) - 1);
        const right = Math.min(cols, Math.ceil((t.right - box.left) / CELL_W) + 1);
        for (let row = Math.max(0, Math.floor((t.top - box.top) / CELL_H)); row * CELL_H < t.bottom - box.top; row++)
          limit.fill(0.2, row * cols + left, row * cols + right);
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - lastFrame < 33) return;
      lastFrame = now;

      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 11px ${font}`;
      ctx.textBaseline = "top";
      ctx.fillStyle = color;
      let warm = false;
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] < 0.04) continue;
        warm = true;
        const c = i % cols;
        const r = Math.floor(i / cols);
        const digit = noise(c + Math.floor(now / 500 + noise(c, r) * 9) * 17, r);
        ctx.globalAlpha = heat[i] * limit[i] * 0.6;
        ctx.fillText(CIPHER[Math.floor(digit * CIPHER.length)], c * CELL_W, r * CELL_H);
        heat[i] *= 0.94;
      }
      // Nothing left to draw, so no work until the mouse moves again.
      if (!warm) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      for (let i = 0; i < heat.length; i++) {
        const dx = ((i % cols) + 0.5) * CELL_W - x;
        const dy = (Math.floor(i / cols) + 0.5) * CELL_H - y;
        const near = 1 - Math.hypot(dx, dy) / RADIUS;
        if (near > 0) heat[i] = Math.max(heat[i], near);
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    area.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      area.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />
  );
}
