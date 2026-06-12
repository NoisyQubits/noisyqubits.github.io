"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Game-style telemetry stack pinned to the top-right, under the navbar.
 * Every number is genuinely measured in the browser - no theater:
 *   FPS    requestAnimationFrame cadence, with a 60-sample sparkline
 *   FRAME  mean frame time over the sample window
 *   LAG    event-loop latency (drift of a 100ms interval)
 *   VEL    pointer speed, px/s
 *   SCROLL document scroll progress
 * Desktop only; hidden for reduced motion.
 */
export default function SystemHud() {
  const [enabled, setEnabled] = useState(false);
  const fpsRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);
  const lagRef = useRef<HTMLSpanElement>(null);
  const velRef = useRef<HTMLSpanElement>(null);
  const scrollRef = useRef<HTMLSpanElement>(null);
  const graphRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // needs the ultrawide gutter outside the 80vw shell to avoid overlapping content
    const mq = window.matchMedia("(min-width: 1500px)");
    const sync = () => setEnabled(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const graph = graphRef.current;
    const gctx = graph?.getContext("2d");

    if (graph && gctx) {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      graph.width = graph.offsetWidth * d;
      graph.height = graph.offsetHeight * d;
      gctx.setTransform(d, 0, 0, d, 0, 0);
    }

    const history = new Float32Array(60);
    let head = 0;
    let raf = 0;
    let last = performance.now();
    let frames = 0;
    let acc = 0;

    // pointer velocity
    let px = -1;
    let py = -1;
    let pt = 0;
    let vel = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (px >= 0 && now > pt) {
        const v = (Math.hypot(e.clientX - px, e.clientY - py) / (now - pt)) * 1000;
        vel = vel * 0.7 + v * 0.3;
      }
      px = e.clientX;
      py = e.clientY;
      pt = now;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // event-loop lag: how late a 100ms interval actually fires
    let lag = 0;
    let lagLast = performance.now();
    const lagId = window.setInterval(() => {
      const now = performance.now();
      lag = lag * 0.8 + Math.max(0, now - lagLast - 100) * 0.2;
      lagLast = now;
    }, 100);

    const drawGraph = () => {
      if (!graph || !gctx) return;
      const w = graph.offsetWidth;
      const h = graph.offsetHeight;
      gctx.clearRect(0, 0, w, h);
      // 60fps reference line
      gctx.strokeStyle = "rgba(255,255,255,0.12)";
      gctx.lineWidth = 1;
      gctx.beginPath();
      gctx.moveTo(0, h * 0.25);
      gctx.lineTo(w, h * 0.25);
      gctx.stroke();
      // bars, newest on the right
      const bw = w / 60;
      for (let i = 0; i < 60; i++) {
        const f = history[(head + i) % 60];
        if (f <= 0) continue;
        const bh = Math.min(1, f / 80) * h;
        gctx.fillStyle =
          f < 50 ? "rgba(224,169,74,0.9)" : "rgba(70,102,255,0.75)";
        gctx.fillRect(i * bw, h - bh, Math.max(1, bw - 1), bh);
      }
    };

    const loop = (now: number) => {
      frames++;
      acc += now - last;
      last = now;

      // refresh readouts ~4x/s
      if (acc >= 250) {
        const fps = (frames / acc) * 1000;
        const frameMs = acc / frames;
        history[head] = fps;
        head = (head + 1) % 60;
        frames = 0;
        acc = 0;
        vel *= 0.6; // decay so it settles when the pointer rests

        if (fpsRef.current)
          fpsRef.current.textContent = String(Math.round(fps)).padStart(3, "0");
        if (frameRef.current)
          frameRef.current.textContent = `${frameMs.toFixed(1)} MS`;
        if (lagRef.current) lagRef.current.textContent = `${lag.toFixed(1)} MS`;
        if (velRef.current)
          velRef.current.textContent = `${String(Math.round(vel)).padStart(4, "0")} PX/S`;
        if (scrollRef.current) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const p = max > 0 ? (window.scrollY / max) * 100 : 0;
          scrollRef.current.textContent = `${String(Math.round(p)).padStart(3, "0")} %`;
        }
        drawGraph();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(lagId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-24 right-4 z-30 flex w-32 flex-col gap-2 font-mono"
    >
      {/* FPS monitor */}
      <div className="border-rule bg-paper/75 border px-3 py-2 backdrop-blur-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-ink-faint text-[9px] tracking-[0.25em]">FPS</span>
          <span ref={fpsRef} className="text-ink text-lg tabular-nums">
            060
          </span>
        </div>
        <canvas ref={graphRef} className="mt-1.5 h-6 w-full" />
      </div>

      {/* timing monitors */}
      <div className="border-rule bg-paper/75 flex flex-col gap-1.5 border px-3 py-2 backdrop-blur-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-ink-faint text-[9px] tracking-[0.25em]">FRAME</span>
          <span ref={frameRef} className="text-ink-soft text-[10px] tabular-nums">
            16.6 MS
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-ink-faint text-[9px] tracking-[0.25em]">LAG</span>
          <span ref={lagRef} className="text-ink-soft text-[10px] tabular-nums">
            0.0 MS
          </span>
        </div>
      </div>

      {/* input monitors */}
      <div className="border-rule bg-paper/75 flex flex-col gap-1.5 border px-3 py-2 backdrop-blur-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-ink-faint text-[9px] tracking-[0.25em]">VEL</span>
          <span ref={velRef} className="text-ink-soft text-[10px] tabular-nums">
            0000 PX/S
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-ink-faint text-[9px] tracking-[0.25em]">SCROLL</span>
          <span ref={scrollRef} className="text-ink-soft text-[10px] tabular-nums">
            000 %
          </span>
        </div>
      </div>
    </div>
  );
}
