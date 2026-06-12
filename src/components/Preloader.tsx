"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import QubitMark from "./QubitMark";

/**
 * Instrument boot sequence. A fast calibration pass - counter, filling
 * hairline - then the panel sweeps up to reveal the page. Total ~1.3s so it
 * never outstays its welcome; the hero wordmark is still coalescing when the
 * cover lifts, so the reveal lands mid-measurement.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        html.style.overflow = prevOverflow;
        setDone(true);
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate: () => {
        const n = Math.round(counter.v);
        if (pctRef.current)
          pctRef.current.textContent = String(n).padStart(3, "0");
        if (barRef.current)
          barRef.current.style.transform = `scaleX(${counter.v / 100})`;
      },
    })
      .set(statusRef.current, { textContent: "CALIBRATED" })
      .to(rootRef.current, {
        yPercent: -100,
        duration: 0.65,
        delay: 0.12,
        ease: "expo.inOut",
      });

    return () => {
      tl.kill();
      html.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  // reduced motion skips the boot entirely (render gate, not effect state)
  if (done || prefersReducedMotion) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="bg-paper fixed inset-0 z-[80] flex flex-col"
    >
      {/* corner annotations */}
      <div className="text-ink-faint flex items-start justify-between p-6 font-mono text-[10px] tracking-[0.2em]">
        <span>NOISYQUBITS — INSTRUMENT 01</span>
        <span ref={statusRef}>CALIBRATING</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-5">
        <QubitMark className="text-ink-faint h-5 w-8" />
        <span
          ref={pctRef}
          className="text-ink font-mono text-5xl tracking-[0.08em] tabular-nums sm:text-6xl"
        >
          000
        </span>
        <span className="text-ink-faint font-mono text-[10px] tracking-[0.3em]">
          NOISE → SIGNAL
        </span>
      </div>

      {/* filling hairline pinned to the bottom edge */}
      <div className="bg-rule relative h-px w-full">
        <span
          ref={barRef}
          className="bg-cobalt absolute inset-0 origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
