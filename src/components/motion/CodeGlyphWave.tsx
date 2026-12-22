"use client";

import { useEffect, useRef } from "react";

// Soft coding-character ramp ordered by visual weight; index 0 is blank.
const RAMP = " ·:;-=+{}<>";
const CELL_W = 11;
const CELL_H = 18;

/**
 * Subtle, text-free Cobalt coding-glyph wave positioned in the open right side of the hero.
 * Uses only punctuation/code symbols, feathered softly into the paper canvas.
 */
export default function CodeGlyphWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const colors = [1, 2, 3].map(
      (i) => css.getPropertyValue(`--color-glyph-${i}`).trim() || "#8aa5de"
    );
    const font = css.getPropertyValue("--font-code").trim() || "monospace";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols = 0;
    let rows = 0;
    let raf = 0;
    let visible = true;
    let lastFrame = 0;
    const pointer = { x: -1e4, y: -1e4 };

    const draw = (t: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      // Show only on tablet/desktop where right-side breathing room exists
      if (width < 768) return;

      ctx.font = `400 12px ${font}`;
      ctx.textBaseline = "top";

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H;
        const ny = r / Math.max(1, rows);

        // Keep clear of navbar top and frosted bottom stats strip
        if (ny < 0.08 || ny > 0.74) continue;
        const vFade =
          Math.min(1, (ny - 0.08) / 0.14) * Math.min(1, (0.74 - ny) / 0.16);

        for (let c = 0; c < cols; c++) {
          const x = c * CELL_W;
          const nx = c / Math.max(1, cols);

          // Stay strictly in the open right half, feathered smoothly from center
          if (nx < 0.48) continue;
          const hFade =
            Math.min(1, (nx - 0.48) / 0.14) * Math.min(1, (1 - nx) / 0.06);

          // Two soft organic wave clusters (coding-cloud feel)
          const waveA = Math.sin(c * 0.19 - t * 0.00075 + r * 0.42) * 0.5 + 0.5;
          const waveB = Math.cos(r * 0.36 + c * 0.11 - t * 0.00045) * 0.5 + 0.5;
          let v = waveA * waveB * vFade * hFade;

          // Subtle pointer shimmer on hover
          const distPtr = Math.hypot(x - pointer.x, y - pointer.y);
          if (distPtr < 120) {
            v = Math.max(v, (1 - distPtr / 120) * 0.75 * vFade * hFade);
          }

          if (v < 0.24) continue;

          const norm = Math.min(1, (v - 0.24) / 0.62);
          const g = Math.min(RAMP.length - 1, Math.max(1, Math.floor(norm * RAMP.length)));
          const colorIdx = Math.min(colors.length - 1, Math.floor(norm * colors.length));

          ctx.fillStyle = colors[colorIdx];
          ctx.globalAlpha = 0.28 + norm * 0.52;
          ctx.fillText(RAMP[g], x, y);
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL_W);
      rows = Math.ceil(height / CELL_H);
      draw(1400);
    };

    const loop = (t: number) => {
      if (t - lastFrame >= 36) {
        lastFrame = t;
        draw(t);
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!reduce && visible && !raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
    };

    resize();
    document.fonts?.ready.then(resize);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("pointerleave", onLeave);
    }
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
