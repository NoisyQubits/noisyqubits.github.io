"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Mote {
  rx: number; // free position
  ry: number;
  gx: number; // assigned grid position
  gy: number;
  x: number;
  y: number;
  seed: number;
  order: number; // when this mote falls into place (0..1 of scroll)
  cobalt: boolean;
  alpha: number;
}

const smooth = (p: number) => p * p * (3 - 2 * p);
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * The page-wide thesis, made physical: a fixed field of drifting motes that
 * align themselves to a quiet lattice as you scroll. Top of page = noise,
 * bottom of page = order. Deliberately faint - felt, not watched.
 */
export default function NoiseField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    let motes: Mote[] = [];
    let scramble = 0; // easter egg: 1 = full chaos, decays back to order

    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const d = dpr();
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * d;
      canvas.height = height * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);

      const gap = 88;
      const cols = Math.ceil(width / gap);
      const rows = Math.ceil(height / gap);
      const cells: { x: number; y: number }[] = [];
      for (let r = 0; r <= rows; r++)
        for (let c = 0; c <= cols; c++)
          cells.push({ x: c * gap + gap / 2, y: r * gap + gap / 2 });

      // sparse: only a fraction of lattice points get a mote
      const count = Math.min(170, Math.floor((width * height) / 14000));
      const picked = cells.sort(() => Math.random() - 0.5).slice(0, count);

      motes = picked.map((cell) => ({
        rx: Math.random() * width,
        ry: Math.random() * height,
        gx: cell.x,
        gy: cell.y,
        x: 0,
        y: 0,
        seed: Math.random() * Math.PI * 2,
        order: Math.random() * 0.75,
        cobalt: Math.random() < 0.12,
        alpha: 0.05 + Math.random() * 0.1,
      }));
    };

    const docProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? clamp01(window.scrollY / max) : 0;
    };

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const p = docProgress();

      scramble *= 0.985;

      for (const m of motes) {
        // each mote locks to the lattice at its own point in the scroll;
        // a scatter event temporarily undoes the order
        const a = smooth(clamp01((p - m.order) / 0.25)) * (1 - scramble);

        const driftX = Math.sin(m.seed + t * 0.5) * 26 * (1 - a);
        const driftY = Math.cos(m.seed * 1.3 + t * 0.4) * 26 * (1 - a);

        m.x = m.rx + (m.gx - m.rx) * a + driftX;
        m.y = m.ry + (m.gy - m.ry) * a + driftY;

        const alpha = m.alpha * (1 - a * 0.35);
        ctx.fillStyle = m.cobalt
          ? `rgba(70,102,255,${alpha * 1.6})`
          : `rgba(237,237,234,${alpha})`;
        ctx.fillRect(m.x, m.y, a > 0.85 ? 1.5 : 1, a > 0.85 ? 1.5 : 1);
      }

      if (!prefersReducedMotion) {
        t += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };

    build();
    draw();

    const onScatter = () => {
      scramble = 1;
    };
    window.addEventListener("nq-scatter", onScatter);

    const onResize = () => {
      build();
      if (prefersReducedMotion) draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("nq-scatter", onScatter);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
