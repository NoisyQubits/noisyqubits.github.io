"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface P {
  hx: number;
  hy: number;
  sx: number;
  sy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  cobalt: boolean;
  light: boolean;
  order: number;
  seed: number;
}

const smooth = (p: number) => p * p * (3 - 2 * p);
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function CoalesceWordmark({
  onProgress,
}: {
  onProgress?: (v: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999, active: 0 });
  const onProgressRef = useRef(onProgress);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    let intro = prefersReducedMotion ? 1 : 0;
    let particles: P[] = [];
    let family = "Georgia, serif";
    let gx = 0;
    let gy = 0;

    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);
    const w = () => canvas.offsetWidth;
    const h = () => canvas.offsetHeight;

    const setFamily = () => {
      const v = getComputedStyle(document.body)
        .getPropertyValue("--font-source-serif")
        .trim();
      if (v) family = `${v}, Georgia, serif`;
    };

    const build = () => {
      const d = dpr();
      const width = w();
      const height = h();
      canvas.width = width * d;
      canvas.height = height * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      const lines = width < 720 ? ["Noisy", "Qubits"] : ["NoisyQubits"];
      let fontSize = 500;
      octx.font = `600 ${fontSize}px ${family}`;
      const widest = Math.max(...lines.map((l) => octx.measureText(l).width));
      fontSize = (fontSize * width * 0.88) / widest;
      fontSize = Math.min(fontSize, height * (lines.length > 1 ? 0.42 : 0.82));
      const lineH = fontSize * 0.94;

      octx.fillStyle = "#fff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.font = `600 ${fontSize}px ${family}`;
      const startY = height / 2 - (lineH * (lines.length - 1)) / 2;
      lines.forEach((l, i) => octx.fillText(l, width / 2, startY + i * lineH));

      const img = octx.getImageData(0, 0, width, height).data;
      const step = 5;
      const pts: P[] = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (img[(y * width + x) * 4 + 3] > 130) {
            const cobalt = Math.random() < 0.26;
            pts.push({
              hx: x,
              hy: y,
              sx: Math.random() * width,
              sy: Math.random() * height,
              x: prefersReducedMotion ? x : Math.random() * width,
              y: prefersReducedMotion ? y : Math.random() * height,
              vx: 0,
              vy: 0,
              size: 0.7 + Math.random() * 0.85,
              alpha: 0.45 + Math.random() * 0.5,
              cobalt,
              light: cobalt ? Math.random() < 0.5 : Math.random() < 0.12,
              order: (x / width) * 0.82 + Math.random() * 0.18,
              seed: Math.random() * Math.PI * 2,
            });
          }
        }
      }
      particles = pts;
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - r.left;
      mouse.current.y = e.clientY - r.top;
      mouse.current.active = 1;
    };
    const onLeave = () => (mouse.current.active = 0);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    // burst: shove particles away from a point; the formation force pulls
    // them home again. Click = local pop, scatter event = full blast.
    const burst = (cx: number, cy: number, radius: number, power: number) => {
      if (prefersReducedMotion) return;
      for (const p of particles) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < radius) {
          const f = (1 - dist / radius) * power;
          p.vx += (dx / dist) * f + (Math.random() - 0.5) * 3;
          p.vy += (dy / dist) * f + (Math.random() - 0.5) * 3;
        }
      }
    };

    const onClick = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      burst(e.clientX - r.left, e.clientY - r.top, 240, 24);
    };
    const onScatter = () => burst(w() / 2, h() / 2, Math.max(w(), h()), 18);
    canvas.addEventListener("click", onClick);
    window.addEventListener("nq-scatter", onScatter);

    const color = (p: P, a: number) => {
      if (p.cobalt) return `rgba(${p.light ? "157,176,255" : "70,102,255"},${a})`;
      return `rgba(${p.light ? "255,255,255" : "237,237,234"},${a})`;
    };

    const SPREAD = 0.5;

    const draw = () => {
      const width = w();
      const height = h();
      ctx.clearRect(0, 0, width, height);

      // scroll disintegration: 0 at top (formed) -> 1 after ~0.7 viewport
      const scatter = clamp01(
        window.scrollY / (window.innerHeight * 0.7)
      );
      // global formation: intro builds it, scroll dissolves it
      const A = intro * (1 - scatter);

      // group parallax from cursor (only meaningful when formed)
      let tgx = 0;
      let tgy = 0;
      if (mouse.current.active) {
        tgx = ((mouse.current.x - width / 2) / width) * 16 * A;
        tgy = ((mouse.current.y - height / 2) / height) * 16 * A;
      }
      gx += (tgx - gx) * 0.05;
      gy += (tgy - gy) * 0.05;

      for (const p of particles) {
        // per-particle formation with left-to-right wipe
        const ai = smooth(clamp01(A * (1 + SPREAD) - p.order * SPREAD));

        let tx = p.sx + (p.hx - p.sx) * ai;
        let ty = p.sy + (p.hy - p.sy) * ai;

        // organic noise while unformed
        const diss = (1 - ai) * 16;
        tx += Math.sin(p.seed + t * 1.6) * diss * 0.5;
        ty += Math.cos(p.seed + t * 1.6) * diss * 0.5;

        if (ai > 0.9) {
          // settled: micro drift + cursor repel
          tx += Math.sin(p.seed + t * 0.8) * 0.4;
          ty += Math.cos(p.seed + t * 0.8) * 0.4;
          if (mouse.current.active) {
            const dx = p.x - mouse.current.x;
            const dy = p.y - mouse.current.y;
            const dist2 = dx * dx + dy * dy;
            if (dist2 < 8000) {
              const f = (1 - dist2 / 8000) * 34;
              const dist = Math.sqrt(dist2) || 1;
              tx += (dx / dist) * f;
              ty += (dy / dist) * f;
            }
          }
        }

        p.x += (tx - p.x) * 0.16 + p.vx;
        p.y += (ty - p.y) * 0.16 + p.vy;
        p.vx *= 0.86;
        p.vy *= 0.86;

        const a = p.alpha * (0.18 + 0.82 * ai);
        ctx.fillStyle = color(p, a);
        ctx.beginPath();
        ctx.arc(p.x + gx, p.y + gy, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        t += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };

    const start = () => {
      setFamily();
      build();
      if (!prefersReducedMotion) {
        gsap.to(
          { v: 0 },
          {
            v: 1,
            duration: 2,
            ease: "power3.out",
            delay: 0.3,
            onUpdate() {
              intro = (this.targets()[0] as { v: number }).v;
              onProgressRef.current?.(intro);
            },
          }
        );
      } else {
        onProgressRef.current?.(1);
      }
      draw();
    };
    if (document.fonts?.status !== "loaded") document.fonts.ready.then(start);
    else start();

    const onResize = () => {
      build();
      if (prefersReducedMotion) draw();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
      window.removeEventListener("nq-scatter", onScatter);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full cursor-crosshair"
    />
  );
}
