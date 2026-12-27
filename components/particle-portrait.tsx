"use client";

// Your photo, drawn as thousands of small dots that gather into your portrait.
// The picture comes from public/portrait.png (black-and-white, no background).

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; fromX: number; fromY: number; homeX: number; homeY: number; vx: number; vy: number };

const SHADES = 14;
// How long the dots take to gather into the portrait (milliseconds).
const GATHER = 1600;

export default function ParticlePortrait({ delay }: { delay: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new window.Image();
    const pointer = { x: -999, y: -999 };
    const startAt = performance.now() + (still ? 0 : delay);

    let buckets: Dot[][] = [];
    let stars: { x: number; y: number; a: number }[] = [];
    let width = 0;
    let height = 0;
    let size = 2;
    let frame = 0;
    let visible = true;

    // Works out where every dot belongs, for the current screen size.
    const build = () => {
      if (!image.complete || !image.naturalWidth) return;
      const box = { width: canvas.clientWidth, height: canvas.clientHeight };
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const shape = image.naturalWidth / image.naturalHeight;
      const phone = width < 820 && height > width;
      const picHeight = phone ? Math.min(height * 0.62, (width * 1.04) / shape) : height * 0.9;
      const picWidth = picHeight * shape;
      const left = (width - picWidth) / 2;
      const top = phone ? height * 0.14 : height - picHeight;

      const gap = phone ? 2.4 : 2.8;
      size = gap * 0.74;
      const columns = Math.floor(picWidth / gap);
      const rows = Math.floor(picHeight / gap);
      const sample = document.createElement("canvas");
      sample.width = columns;
      sample.height = rows;
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleCtx) return;
      sampleCtx.drawImage(image, 0, 0, columns, rows);
      const pixels = sampleCtx.getImageData(0, 0, columns, rows).data;
      const solid = (c: number, r: number) =>
        c >= 0 && r >= 0 && c < columns && r < rows && pixels[(r * columns + c) * 4 + 3] > 140;

      // If the portrait already gathered once (e.g. the phone was turned), don't replay it.
      const placed = still || performance.now() > startAt + GATHER;
      buckets = Array.from({ length: SHADES }, () => []);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
          if (!solid(c, r)) continue;
          const light = pixels[(r * columns + c) * 4] / 255;
          // a bright rim around the outline, so dark hair still shows on black
          const rim = !solid(c - 2, r) || !solid(c + 2, r) || !solid(c, r - 2);
          let value = 0.05 + 0.95 * Math.min(1, Math.max(0, light - 0.05) * 1.18);
          if (rim) value = Math.max(value, 0.45);
          // fade out towards the bottom edge
          value *= Math.min(1, ((rows - r) / rows) * 4);
          if (value < 0.04) continue;
          const shade = Math.min(SHADES - 1, Math.floor(value * SHADES));
          const homeX = left + c * gap;
          const homeY = top + r * gap;
          const fromX = placed ? homeX : Math.random() * width;
          const fromY = placed ? homeY : Math.random() * height;
          buckets[shade].push({ x: fromX, y: fromY, fromX, fromY, homeX, homeY, vx: 0, vy: 0 });
        }
      }

      stars = Array.from({ length: Math.round((width * height) / 5200) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        a: 0.08 + Math.random() * 0.3
      }));
      wake();
    };

    const draw = (now: number) => {
      frame = 0;
      // 0 = scattered, 1 = gathered. Based on the clock, so slow devices take no longer.
      const progress = Math.min(1, Math.max(0, (now - startAt) / GATHER));
      const eased = 1 - Math.pow(1 - progress, 3);
      let moving = progress < 1;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      for (const star of stars) {
        ctx.globalAlpha = star.a;
        ctx.fillRect(star.x, star.y, 1.2, 1.2);
      }

      for (let shade = 0; shade < SHADES; shade++) {
        ctx.globalAlpha = (shade + 1) / SHADES;
        for (const dot of buckets[shade] ?? []) {
          if (progress < 1 && !still) {
            dot.x = dot.fromX + (dot.homeX - dot.fromX) * eased;
            dot.y = dot.fromY + (dot.homeY - dot.fromY) * eased;
          } else if (!still) {
            const dx = dot.x - pointer.x;
            const dy = dot.y - pointer.y;
            const near = dx * dx + dy * dy;
            if (near < 4900) {
              const push = (1 - near / 4900) * 2.4;
              const length = Math.sqrt(near) || 1;
              dot.vx += (dx / length) * push;
              dot.vy += (dy / length) * push;
            }
            dot.vx = (dot.vx + (dot.homeX - dot.x) * 0.022) * 0.84;
            dot.vy = (dot.vy + (dot.homeY - dot.y) * 0.022) * 0.84;
            dot.x += dot.vx;
            dot.y += dot.vy;
            if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.05) moving = true;
          }
          ctx.fillRect(dot.x, dot.y, size, size);
        }
      }
      ctx.globalAlpha = 1;

      // Stop drawing once everything has settled, to save battery.
      if (moving && visible && !still) frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const scale = box.width / width || 1;
      pointer.x = (e.clientX - box.left) / scale;
      pointer.y = (e.clientY - box.top) / scale;
      wake();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -999;
      wake();
    };

    const sizes = new ResizeObserver(build);
    sizes.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    view.observe(canvas);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onLeave);
    window.addEventListener("pointercancel", onLeave);
    image.onload = build;
    image.src = "/portrait.png";

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      view.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onLeave);
      window.removeEventListener("pointercancel", onLeave);
      image.onload = null;
    };
  }, [delay]);

  return <canvas ref={canvasRef} className="portrait" role="img" aria-label="Portrait of Vamsi Krishna Singuru" />;
}
