"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import TickRule from "@/components/TickRule";
import Magnetic from "@/components/Magnetic";

gsap.registerPlugin(ScrollTrigger);

/**
 * The namesake, live: a single qubit on a Bloch sphere, drifting in noise.
 * Hand-rolled 3D wireframe projection on a 2D canvas - no WebGL, no deps.
 * Drag orbits the view. MEASURE (or tap) collapses the state to |0> or |1>
 * by Born's rule (P0 = cos^2(theta/2)); the result lands in a running
 * register, then decoherence wanders the vector back into noise.
 */

const TAU = Math.PI * 2;
const SEG = 56;

interface Sim {
  theta: number;
  phi: number;
  vTheta: number;
  vPhi: number;
  noiseRamp: number; // 0 right after collapse -> 1 fully noisy
  mode: "drift" | "collapse" | "decohere";
  target: number; // collapse target theta (0 or PI)
  pulse: number; // pole ring pulse 0..1
  yaw: number;
  pitch: number;
  yawV: number;
  dragging: boolean;
  trail: { x: number; y: number; z: number }[];
}

export default function Qubit() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const thetaRef = useRef<HTMLSpanElement>(null);
  const phiRef = useRef<HTMLSpanElement>(null);
  const p0Ref = useRef<HTMLSpanElement>(null);
  const p1Ref = useRef<HTMLSpanElement>(null);
  const bar0Ref = useRef<HTMLSpanElement>(null);
  const bar1Ref = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const simRef = useRef<Sim>({
    theta: Math.PI / 3,
    phi: 0.8,
    vTheta: 0,
    vPhi: 0,
    noiseRamp: 1,
    mode: "drift",
    target: 0,
    pulse: 0,
    yaw: -0.6,
    pitch: -0.32,
    yawV: 0,
    dragging: false,
    trail: [],
  });
  const [bits, setBits] = useState<number[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const measure = useCallback(() => {
    const s = simRef.current;
    if (s.mode === "collapse") return;
    const p0 = Math.cos(s.theta / 2) ** 2;
    const result = Math.random() < p0 ? 0 : 1;
    s.target = result === 0 ? 0.02 : Math.PI - 0.02;
    s.mode = "collapse";
    s.vTheta = 0;
    s.vPhi = 0;
    if (statusRef.current)
      statusRef.current.textContent = `COLLAPSED → |${result}⟩`;
    // the aura flashes with the measurement, then settles back
    if (glowRef.current) {
      gsap.fromTo(
        glowRef.current,
        { opacity: 1 },
        { opacity: 0.45, duration: 1.8, ease: "power2.out" },
      );
    }
    setBits((b) => [...b.slice(-23), result]);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const s = simRef.current;

    let raf = 0;
    let running = false;
    let frame = 0;

    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * d;
      canvas.height = canvas.offsetHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (prefersReducedMotion) draw();
    };

    // --- projection -------------------------------------------------------
    const project = (x: number, y: number, z: number, R: number) => {
      const cy = Math.cos(s.yaw);
      const sy = Math.sin(s.yaw);
      const cp = Math.cos(s.pitch);
      const sp = Math.sin(s.pitch);
      const x1 = x * cy - y * sy;
      const y1 = x * sy + y * cy;
      const depth = y1 * cp - z * sp;
      const z2 = y1 * sp + z * cp;
      return { sx: x1 * R, sy: -z2 * R, depth };
    };

    const strokeCircle = (
      pt: (i: number) => [number, number, number],
      R: number,
      cx: number,
      cy: number,
      base: number,
      width = 1,
      color = "255,255,255",
    ) => {
      let prev = null as null | { sx: number; sy: number; depth: number };
      for (let i = 0; i <= SEG; i++) {
        const [x, y, z] = pt(i / SEG);
        const p = project(x, y, z, R);
        if (prev) {
          const d = (p.depth + prev.depth) / 2;
          const a = base * (0.28 + 0.72 * (d + 1) * 0.5);
          ctx.strokeStyle = `rgba(${color},${a})`;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(cx + prev.sx, cy + prev.sy);
          ctx.lineTo(cx + p.sx, cy + p.sy);
          ctx.stroke();
        }
        prev = p;
      }
    };

    // --- physics ----------------------------------------------------------
    const step = () => {
      if (s.mode === "collapse") {
        s.theta += (s.target - s.theta) * 0.16;
        s.pulse = Math.max(s.pulse, 0);
        if (Math.abs(s.theta - s.target) < 0.015) {
          s.theta = s.target;
          s.mode = "decohere";
          s.noiseRamp = 0;
          s.pulse = 1;
        }
      } else {
        if (s.mode === "decohere") {
          s.noiseRamp = Math.min(1, s.noiseRamp + 0.0045);
          if (s.noiseRamp >= 1) {
            s.mode = "drift";
            if (statusRef.current)
              statusRef.current.textContent = "STATE: NOISY DRIFT";
          } else if (s.noiseRamp > 0.25 && statusRef.current) {
            statusRef.current.textContent = "DECOHERING…";
          }
        }
        const n = s.noiseRamp;
        s.vTheta +=
          ((Math.random() - 0.5) * 0.0042 + (Math.PI / 2 - s.theta) * 0.0004) *
          n;
        s.vPhi += (Math.random() - 0.5) * 0.005 * n;
        s.vTheta *= 0.986;
        s.vPhi *= 0.986;
        s.theta += s.vTheta;
        s.phi += s.vPhi + 0.0036 * n; // slow Larmor-style precession
        if (s.theta < 0.04) {
          s.theta = 0.04;
          s.vTheta *= -0.5;
        }
        if (s.theta > Math.PI - 0.04) {
          s.theta = Math.PI - 0.04;
          s.vTheta *= -0.5;
        }
      }

      if (!s.dragging) {
        s.yaw += s.yawV + 0.0014;
        s.yawV *= 0.94;
      }
      s.pulse *= 0.95;

      const v = {
        x: Math.sin(s.theta) * Math.cos(s.phi),
        y: Math.sin(s.theta) * Math.sin(s.phi),
        z: Math.cos(s.theta),
      };
      s.trail.push(v);
      if (s.trail.length > 42) s.trail.shift();
    };

    // --- render -----------------------------------------------------------
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.38;
      ctx.clearRect(0, 0, w, h);

      // outline
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.stroke();

      // latitudes (equator brighter)
      for (const t of [Math.PI / 6, Math.PI / 3, Math.PI / 2, (2 * Math.PI) / 3, (5 * Math.PI) / 6]) {
        const st = Math.sin(t);
        const ct = Math.cos(t);
        strokeCircle(
          (u) => [st * Math.cos(u * TAU), st * Math.sin(u * TAU), ct],
          R,
          cx,
          cy,
          t === Math.PI / 2 ? 0.28 : 0.1,
        );
      }
      // meridians
      for (let m = 0; m < 6; m++) {
        const a = (m / 6) * Math.PI;
        strokeCircle(
          (u) => [
            Math.sin(u * TAU) * Math.cos(a),
            Math.sin(u * TAU) * Math.sin(a),
            Math.cos(u * TAU),
          ],
          R,
          cx,
          cy,
          0.09,
        );
      }

      // z axis + pole labels
      const top = project(0, 0, 1, R);
      const bot = project(0, 0, -1, R);
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(cx + top.sx, cy + top.sy);
      ctx.lineTo(cx + bot.sx, cy + bot.sy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(237,237,234,0.75)";
      ctx.font = "11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("|0⟩", cx + top.sx, cy + top.sy - 10);
      ctx.fillText("|1⟩", cx + bot.sx, cy + bot.sy + 18);

      // trail
      for (let i = 0; i < s.trail.length; i++) {
        const tp = s.trail[i];
        const p = project(tp.x, tp.y, tp.z, R);
        const a = (i / s.trail.length) * 0.4 * (0.3 + 0.7 * (p.depth + 1) * 0.5);
        ctx.fillStyle = `rgba(157,176,255,${a})`;
        ctx.beginPath();
        ctx.arc(cx + p.sx, cy + p.sy, 1.4, 0, TAU);
        ctx.fill();
      }

      // state vector
      const vx = Math.sin(s.theta) * Math.cos(s.phi);
      const vy = Math.sin(s.theta) * Math.sin(s.phi);
      const vz = Math.cos(s.theta);
      const p = project(vx, vy, vz, R);
      const da = 0.55 + 0.45 * (p.depth + 1) * 0.5;
      ctx.strokeStyle = `rgba(70,102,255,${da})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + p.sx, cy + p.sy);
      ctx.stroke();
      const grad = ctx.createRadialGradient(
        cx + p.sx, cy + p.sy, 0,
        cx + p.sx, cy + p.sy, 14,
      );
      grad.addColorStop(0, `rgba(70,102,255,${0.5 * da})`);
      grad.addColorStop(1, "rgba(70,102,255,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx + p.sx, cy + p.sy, 14, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(157,176,255,${da})`;
      ctx.beginPath();
      ctx.arc(cx + p.sx, cy + p.sy, 3.2, 0, TAU);
      ctx.fill();

      // collapse pulse at the nearest pole
      if (s.pulse > 0.02) {
        const pole = s.theta < Math.PI / 2 ? top : bot;
        ctx.strokeStyle = `rgba(70,102,255,${s.pulse * 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx + pole.sx, cy + pole.sy, (1 - s.pulse) * 46 + 6, 0, TAU);
        ctx.stroke();
      }

      // readouts (every other frame is plenty)
      if (frame % 2 === 0) {
        const p0 = Math.cos(s.theta / 2) ** 2;
        const deg = (r: number) => Math.round((r * 180) / Math.PI);
        const phiDeg = ((deg(s.phi) % 360) + 360) % 360;
        if (thetaRef.current)
          thetaRef.current.textContent = `θ ${String(deg(s.theta)).padStart(3, "0")}°`;
        if (phiRef.current)
          phiRef.current.textContent = `φ ${String(phiDeg).padStart(3, "0")}°`;
        if (p0Ref.current)
          p0Ref.current.textContent = `${Math.round(p0 * 100)}%`;
        if (p1Ref.current)
          p1Ref.current.textContent = `${Math.round((1 - p0) * 100)}%`;
        if (bar0Ref.current)
          bar0Ref.current.style.transform = `scaleX(${p0})`;
        if (bar1Ref.current)
          bar1Ref.current.style.transform = `scaleX(${1 - p0})`;
      }
      frame++;
    };

    const loop = () => {
      step();
      draw();
      if (running) raf = requestAnimationFrame(loop);
    };

    // --- interaction ------------------------------------------------------
    let downX = 0;
    let downY = 0;
    let lastDragX = 0;
    let moved = false;

    const onDown = (e: PointerEvent) => {
      downX = lastDragX = e.clientX;
      downY = e.clientY;
      moved = false;
      s.dragging = true;
      canvas.setPointerCapture(e.pointerId);
    };
    const onDrag = (e: PointerEvent) => {
      if (!s.dragging) return;
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 7)
        moved = true;
      s.yaw += dx * 0.008;
      s.yawV = dx * 0.0035;
      if (prefersReducedMotion) draw();
    };
    const onUp = () => {
      s.dragging = false;
      if (!moved) {
        measure();
        if (prefersReducedMotion) {
          // instant collapse without the animation loop
          s.theta = s.target;
          s.mode = "drift";
          s.noiseRamp = 1;
          draw();
        }
      }
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onDrag);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const onScatter = () => {
      s.vTheta += (Math.random() - 0.5) * 0.25;
      s.vPhi += (Math.random() - 0.5) * 0.35;
    };
    window.addEventListener("nq-scatter", onScatter);

    resize();
    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting) {
          running = false;
          cancelAnimationFrame(raf);
        }
      });
      io.observe(canvas);
      return () => {
        running = false;
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", resize);
        window.removeEventListener("nq-scatter", onScatter);
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointermove", onDrag);
        canvas.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("pointercancel", onUp);
      };
    }

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("nq-scatter", onScatter);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onDrag);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, [prefersReducedMotion, measure]);

  // entrance + breathing aura
  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(glowRef.current, {
        opacity: 0.7,
        scale: 1.06,
        repeat: -1,
        yoyo: true,
        duration: 3.6,
        ease: "sine.inOut",
      });
      gsap.from(".qb-in", {
        opacity: 0,
        y: 26,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} id="qubit" className="shell py-24 lg:py-32">
      <div className="qb-in flex items-center justify-between">
        <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
          FIG. 03 — SINGLE QUBIT, LIVE
        </span>
        <span className="text-ink-faint hidden font-mono text-[10px] tracking-[0.2em] sm:inline">
          BORN RULE · P(0) = cos²(θ/2)
        </span>
      </div>
      <div className="qb-in mt-3">
        <TickRule />
      </div>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="qb-in text-ink font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.015em]">
            Meet the <span className="text-cobalt italic">noisy</span> qubit.
          </h2>
          <p className="qb-in text-ink-soft mt-6 max-w-md font-sans leading-relaxed">
            Our namesake, simulated live: a single qubit drifting through
            noise on its Bloch sphere. Drag to orbit it. Measure it, and the
            state collapses to |0⟩ or |1⟩ - chance decides, weighted by where
            the vector points. Then the noise creeps back in.
          </p>

          {/* probability readout */}
          <div className="qb-in mt-10 flex max-w-md flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="text-ink w-8 font-mono text-xs">|0⟩</span>
              <span className="bg-rule relative h-px flex-1">
                <span
                  ref={bar0Ref}
                  className="bg-cobalt absolute inset-0 origin-left"
                  style={{ transform: "scaleX(0.75)" }}
                />
              </span>
              <span ref={p0Ref} className="text-ink-soft w-10 text-right font-mono text-xs tabular-nums">
                75%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-ink w-8 font-mono text-xs">|1⟩</span>
              <span className="bg-rule relative h-px flex-1">
                <span
                  ref={bar1Ref}
                  className="bg-cobalt absolute inset-0 origin-left"
                  style={{ transform: "scaleX(0.25)" }}
                />
              </span>
              <span ref={p1Ref} className="text-ink-soft w-10 text-right font-mono text-xs tabular-nums">
                25%
              </span>
            </div>
          </div>

          <div className="qb-in mt-10 flex flex-wrap items-center gap-6">
            <Magnetic>
              <button
                onClick={measure}
                className="bg-ink text-paper hover:bg-cobalt rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 hover:text-white"
              >
                Measure
              </button>
            </Magnetic>
            <span
              ref={statusRef}
              className="text-ink-faint font-mono text-[10px] tracking-[0.2em]"
            >
              STATE: NOISY DRIFT
            </span>
          </div>

          {/* results register */}
          <div className="qb-in mt-8 max-w-md">
            <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
              REGISTER · RUNS {String(bits.length).padStart(3, "0")}
            </span>
            <div className="border-rule mt-2 flex min-h-[2.4rem] flex-wrap items-center gap-x-2 gap-y-1 border-t pt-2 font-mono text-sm">
              {bits.length === 0 ? (
                <span className="text-ink-faint">— awaiting first measurement —</span>
              ) : (
                bits.map((b, i) => (
                  <span
                    key={i}
                    className={b === 1 ? "text-cobalt" : "text-ink-soft"}
                  >
                    {b}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* the sphere */}
        <div className="qb-in relative mx-auto w-full max-w-[480px]">
          {/* ambient aura - breathes, flashes on measurement */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[14%] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(70,102,255,0.18) 0%, rgba(70,102,255,0.06) 45%, transparent 70%)",
              opacity: 0.45,
            }}
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute -top-1 -left-1 h-3 w-3 border-t border-l"
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute -top-1 -right-1 h-3 w-3 border-t border-r"
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute -bottom-1 -left-1 h-3 w-3 border-b border-l"
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute -right-1 -bottom-1 h-3 w-3 border-r border-b"
          />
          <canvas
            ref={canvasRef}
            data-cursor="measure"
            aria-label="Interactive Bloch sphere - drag to rotate, tap to measure the qubit"
            role="img"
            className="block aspect-square w-full touch-pan-y select-none"
          />
          <div className="text-ink-faint pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-[9px] tracking-[0.25em] whitespace-nowrap">
            <span ref={thetaRef}>θ 060°</span>
            <span>·</span>
            <span ref={phiRef}>φ 045°</span>
            <span>·</span>
            <span>DRAG / TAP</span>
          </div>
        </div>
      </div>
    </section>
  );
}
