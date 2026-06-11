"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Pluck the signal. A real 1D wave simulation: the cursor grabs the line and
 * displaces it; releasing sends ripples travelling outward that damp back to a
 * calm baseline signal. Disturb = noise, settle = signal.
 */
export default function BentoWave({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    let N = 80;
    let u = new Float32Array(N);
    let uPrev = new Float32Array(N);
    let uNext = new Float32Array(N);
    const mouse = { idx: -1, y: 0, active: 0, lastIdx: -1 };

    const C2 = 0.22;
    const DAMP = 0.992;

    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);
    const w = () => canvas.offsetWidth;
    const h = () => canvas.offsetHeight;

    const resize = () => {
      const d = dpr();
      canvas.width = w() * d;
      canvas.height = h() * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      N = Math.max(48, Math.floor(w() / 6));
      u = new Float32Array(N);
      uPrev = new Float32Array(N);
      uNext = new Float32Array(N);
    };
    resize();

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.idx = Math.round((mx / r.width) * (N - 1));
      mouse.active = 1;
    };
    const onLeave = () => {
      mouse.active = 0;
      mouse.idx = -1;
      mouse.lastIdx = -1;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    // typing "noise" anywhere blasts the line with static
    const onScatter = () => {
      const maxD = h() * 0.42;
      for (let i = 1; i < N - 1; i++) {
        u[i] += (Math.random() - 0.5) * maxD * 1.6;
      }
    };
    window.addEventListener("nq-scatter", onScatter);

    // scroll velocity feeds the wave: fast scrolling agitates it,
    // stopping lets it settle - the whole page is one signal system
    let lastScroll = window.scrollY;
    let energy = 0;

    const draw = () => {
      const width = w();
      const height = h();
      const mid = height / 2;
      const maxD = height * 0.42;

      // measure scroll velocity, smooth it into an energy level
      const dScroll = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      const target = Math.min(1, Math.abs(dScroll) / 55);
      energy += (target - energy) * 0.06;

      // agitation: scroll energy kicks random points off the line
      if (energy > 0.06) {
        const kicks = 1 + Math.floor(energy * 3);
        for (let k = 0; k < kicks; k++) {
          const i = 1 + Math.floor(Math.random() * (N - 2));
          u[i] += (Math.random() - 0.5) * maxD * energy * 0.55;
        }
      }

      // wave-equation step
      for (let i = 1; i < N - 1; i++) {
        uNext[i] =
          (2 * u[i] - uPrev[i] + C2 * (u[i + 1] - 2 * u[i] + u[i - 1])) * DAMP;
      }
      uNext[0] = 0;
      uNext[N - 1] = 0;

      // cursor grabs the line
      if (mouse.active && mouse.idx > 0 && mouse.idx < N - 1) {
        const disp = Math.max(-maxD, Math.min(maxD, mouse.y - mid));
        uNext[mouse.idx] = disp;
        if (mouse.idx > 1) uNext[mouse.idx - 1] = disp * 0.6;
        if (mouse.idx < N - 2) uNext[mouse.idx + 1] = disp * 0.6;
      }

      const tmp = uPrev;
      uPrev = u;
      u = uNext;
      uNext = tmp;

      ctx.clearRect(0, 0, width, height);

      // calm baseline signal + displacement; baseline swells with energy
      const baseAmp = height * 0.05 * (1 + energy * 1.6);
      ctx.strokeStyle = "#4666ff";
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const x = (i / (N - 1)) * width;
        const base = Math.sin(i * 0.18 - t * 1.1) * baseAmp;
        const y = mid + base + u[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // node at cursor when active
      if (mouse.active && mouse.idx >= 0) {
        const x = (mouse.idx / (N - 1)) * width;
        const y = mid + u[mouse.idx];
        ctx.fillStyle = "#9db0ff";
        ctx.shadowColor = "rgba(70,102,255,0.6)";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!prefersReducedMotion) {
        t += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };
    draw();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("nq-scatter", onScatter);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
      }}
    />
  );
}
