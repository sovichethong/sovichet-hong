"use client";

import { useEffect, useRef } from "react";
import { GLYPH_RAMP } from "@/components/motion/GlyphShapes";

/** A word as wide as its container, drawn in code symbols, with a band of light crossing it. */
export default function AsciiWordmark({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const colors = [2, 3, 4].map(
      (i) => css.getPropertyValue(`--color-glyph-${i}`).trim() || "#7a98d6"
    );
    const codeFont = css.getPropertyValue("--font-code").trim() || "monospace";
    const wordFont = css.getPropertyValue("--font-display").trim() || "serif";
    const sansFont = css.getPropertyValue("--font-sans").trim() || "sans-serif";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let cellW = 5.5;
    let cellH = 8.5;
    let cols = 0;
    let rows = 0;
    let mask = new Uint8ClampedArray(0);
    let raf = 0;
    let lastFrame = 0;

    const buildMask = () => {
      // About 24 rows of symbols keep the letters readable at any size.
      cellH = Math.min(8.5, Math.max(2.2, height / 24));
      cellW = cellH * 0.65;
      // Thin serifs vanish at phone size, so phones get the bold sans.
      const small = width < 640;
      cols = Math.floor(width / cellW);
      rows = Math.floor(height / cellH);
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx || !cols || !rows) return;
      octx.scale(1 / cellW, 1 / cellH);
      octx.font = small ? `700 100px ${sansFont}` : `600 100px ${wordFont}`;
      const m = octx.measureText(text);
      const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const inkH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const scale = Math.min(width / inkW, height / inkH);
      octx.scale(scale, scale);
      octx.fillText(text, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent);
      mask = octx.getImageData(0, 0, cols, rows).data;
    };

    const draw = (ms: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `600 ${cellH * 1.1}px ${codeFont}`;
      ctx.textBaseline = "top";
      const band = ((ms / 6500) % 1.5) - 0.25;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cover = mask[(r * cols + c) * 4 + 3] / 255;
          if (cover < 0.2) continue;
          const light = Math.max(0, 1 - Math.abs(c / cols - (r / rows) * 0.12 - band) / 0.14);
          const tone = Math.min(1, cover * (0.72 + 0.28 * light));
          ctx.fillStyle = colors[Math.min(2, Math.floor(tone * 3))];
          ctx.fillText(GLYPH_RAMP[Math.round(tone * (GLYPH_RAMP.length - 1))], c * cellW, r * cellH);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMask();
      draw(lastFrame);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - lastFrame < 40) return;
      lastFrame = now;
      draw(now);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    document.fonts?.ready.then(resize);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [text]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
