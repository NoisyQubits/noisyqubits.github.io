"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reading progress as a refined "scanner": a centered hairline rail with a
 * glowing cobalt node riding a soft comet trail, plus a quiet percent readout.
 */
export default function SignalSpine() {
  const trailRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        const pct = `${p * 100}%`;
        if (trailRef.current) trailRef.current.style.height = pct;
        if (nodeRef.current) nodeRef.current.style.top = pct;
        if (pctRef.current) {
          pctRef.current.style.top = pct;
          pctRef.current.textContent = `${Math.round(p * 100)
            .toString()
            .padStart(2, "0")}`;
        }
      },
    });

    return () => st.kill();
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-6 top-1/2 z-30 hidden h-[44vh] w-px -translate-y-1/2 lg:block xl:left-10"
    >
      {/* base track, faded at both ends */}
      <div
        className="absolute inset-0 bg-rule"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)",
        }}
      />
      {/* comet trail up to the node */}
      <div
        ref={trailRef}
        className="absolute left-0 top-0 w-px"
        style={{
          height: "0%",
          background: "linear-gradient(to bottom, transparent, var(--cobalt))",
        }}
      />
      {/* glowing node */}
      <div
        ref={nodeRef}
        className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt"
        style={{ top: "0%", boxShadow: "0 0 10px 1px rgba(70,102,255,0.65)" }}
      />
      {/* quiet percent readout following the node */}
      <span
        ref={pctRef}
        className="absolute left-3 -translate-y-1/2 font-mono text-[10px] tabular-nums tracking-wider text-ink-faint"
        style={{ top: "0%" }}
      >
        00
      </span>
    </div>
  );
}
