"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Easter egg: type "noise" anywhere and every particle system on the page
 * scatters for a moment before finding its way back to order.
 */
export default function ScatterEgg() {
  const toastRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    let buffer = "";

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-5);
      if (buffer === "noise") {
        buffer = "";
        window.dispatchEvent(new Event("nq-scatter"));
        const toast = toastRef.current;
        if (toast) {
          gsap.timeline()
            .set(toast, { display: "block" })
            .fromTo(
              toast,
              { opacity: 0, y: -8 },
              { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" },
            )
            .to(toast, {
              opacity: 0,
              duration: 0.5,
              delay: 1.4,
              ease: "power2.out",
            })
            .set(toast, { display: "none" });
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prefersReducedMotion]);

  return (
    <div
      ref={toastRef}
      aria-hidden="true"
      className="border-rule bg-paper-2 text-ink-muted fixed top-20 left-1/2 z-[60] hidden -translate-x-1/2 rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-[0.2em]"
    >
      NOISE INJECTED — RECALIBRATING
    </div>
  );
}
