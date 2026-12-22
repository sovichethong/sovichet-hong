"use client";

import { useEffect, useRef } from "react";

const WORD_RAMP = " .:-=+*#%@";
const WAVE_RAMP = " ·:;-=+{}<>";
const CELL_W = 6.5;
const CELL_H = 10;

interface AsciiWordmarkProps {
  text?: string;
  className?: string;
}

/**
 * Hallmark Cobalt footer signature:
 * rasterizes the wordmark into crisp ASCII glyphs on the left,
 * paired with a soft trailing coding-glyph wave on the right.
 */
export default function AsciiWordmark({ text = "Sovichet", className }: AsciiWordmarkProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue("--color-ink").trim() || "#1b2434";
    const ink2 = css.getPropertyValue("--color-ink-2").trim() || "#425068";
    const glyphs = [1, 2, 3, 4].map(
      (i) => css.getPropertyValue(`--color-glyph-${i}`).trim() || "#7a98d6"
    );
    const monoFont = css.getPropertyValue("--font-code").trim() || "monospace";
    const bodyFont = css.getPropertyValue("--font-sans").trim() || "system-ui, sans-serif";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols = 0;
    let rows = 0;
    let mask = new Float32Array(0);
    let raf = 0;
    let visible = true;
    let lastFrame = 0;

    const buildMask = (width: number, height: number) => {
      cols = Math.max(1, Math.floor(width / CELL_W));
      rows = Math.max(1, Math.floor(height / CELL_H));
      mask = new Float32Array(cols * rows);

      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d");
      if (!octx) return;

      // Fit wordmark cleanly into the left ~64% on desktop, full width on mobile.
      // Scale Y by CELL_W/CELL_H so letters preserve their true aspect ratio on non-square cells.
      const isWide = width >= 768;
      const aspect = CELL_W / CELL_H;
      const targetW = isWide ? cols * 0.64 : cols * 0.94;
      const maxH = (rows * 0.88) / aspect;
      let fontSize = Math.floor(maxH);

      octx.textBaseline = "middle";
      octx.textAlign = "left";
      octx.fillStyle = "#000000";

      while (fontSize > 10) {
        octx.font = `700 ${fontSize}px ${bodyFont}`;
        if (octx.measureText(text).width <= targetW) break;
        fontSize -= 1;
      }

      octx.clearRect(0, 0, cols, rows);
      octx.save();
      octx.scale(1, aspect);
      octx.fillText(text, 0, (rows * 0.52) / aspect);
      octx.restore();

      const data = octx.getImageData(0, 0, cols, rows).data;
      for (let i = 0; i < cols * rows; i++) {
        mask[i] = data[i * 4 + 3] / 255;
      }
    };

    const draw = (t: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      const isWide = width >= 768;
      ctx.font = `500 9.5px ${monoFont}`;
      ctx.textBaseline = "top";

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H;
        const ny = r / Math.max(1, rows);

        for (let c = 0; c < cols; c++) {
          const x = c * CELL_W;
          const m = mask[r * cols + c];

          if (m > 0.14) {
            // Subtle shimmer inside the ASCII wordmark glyphs
            const shimmer = Math.sin(c * 0.24 - t * 0.0011 + r * 0.35) * 0.14;
            const v = Math.min(1, Math.max(0.18, m + shimmer));
            const g = Math.min(WORD_RAMP.length - 1, Math.max(1, Math.floor(v * WORD_RAMP.length)));
            ctx.fillStyle = m > 0.65 ? ink : ink2;
            ctx.globalAlpha = 0.55 + m * 0.42;
            ctx.fillText(WORD_RAMP[g], x, y);
            continue;
          }

          // Trailing soft Cobalt coding-glyph wave on the right side (desktop)
          if (!isWide) continue;
          const nx = c / Math.max(1, cols);
          if (nx < 0.64) continue;

          const hFade = Math.min(1, (nx - 0.64) / 0.1) * Math.min(1, (1 - nx) / 0.05);
          const vFade = Math.min(1, ny / 0.16) * Math.min(1, (1 - ny) / 0.14);
          const waveA = Math.sin(c * 0.2 - t * 0.0008 + r * 0.45) * 0.5 + 0.5;
          const waveB = Math.cos(r * 0.4 - c * 0.1 + t * 0.0005) * 0.5 + 0.5;
          const wv = waveA * waveB * hFade * vFade;

          if (wv < 0.25) continue;

          const norm = Math.min(1, (wv - 0.25) / 0.6);
          const wg = Math.min(WAVE_RAMP.length - 1, Math.max(1, Math.floor(norm * WAVE_RAMP.length)));
          ctx.fillStyle = glyphs[Math.min(glyphs.length - 1, Math.floor(norm * glyphs.length))];
          ctx.globalAlpha = 0.26 + norm * 0.5;
          ctx.fillText(WAVE_RAMP[wg], x, y);
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      if (width < 2 || height < 2) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMask(width, height);
      draw(1200);
    };

    const loop = (t: number) => {
      if (t - lastFrame >= 42) {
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
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [text]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
