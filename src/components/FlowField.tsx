"use client";

import { useEffect, useRef } from "react";

/** A field of short strokes that turn to follow the pointer. */
export default function FlowField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let lastMove = -1e9;
    const target = { x: 0, y: 0 };
    const p = { x: 0, y: 0 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      if (t - lastMove > 2200) {
        // idle: wander on its own
        target.x = w * (0.5 + 0.36 * Math.cos(t / 2300));
        target.y = h * (0.5 + 0.34 * Math.sin(t / 1700));
      }
      p.x += (target.x - p.x) * 0.07;
      p.y += (target.y - p.y) * 0.07;

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      const gap = w < 520 ? 22 : 28;
      const cols = Math.floor(w / gap);
      const rows = Math.floor(h / gap);
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const reach = Math.max(150, w * 0.24);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = ox + i * gap;
          const y = oy + j * gap;
          const dx = p.x - x;
          const dy = p.y - y;
          const d = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - d / reach);
          const a = Math.atan2(dy, dx) + Math.sin(t / 1400 + i * 0.35 + j * 0.3) * 0.35 * (1 - near);
          const len = 3 + near * 9;
          ctx.strokeStyle = near > 0.42 ? "#ff4b1f" : `rgba(242,238,230,${0.16 + near * 0.8})`;
          ctx.lineWidth = 1.1 + near * 1.5;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(a) * len, y - Math.sin(a) * len);
          ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
          ctx.stroke();
        }
      }
      if (!still && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      lastMove = performance.now();
    };

    resize();
    p.x = target.x = w * 0.7;
    p.y = target.y = h * 0.4;

    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    if (!still) window.addEventListener("pointermove", onMove, { passive: true });
    if (still) draw(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
