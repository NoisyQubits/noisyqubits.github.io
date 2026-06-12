"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Custom probe cursor for fine pointers on desktop. A cobalt dot tracks the
 * pointer tightly; a hairline ring trails behind it. Over links the ring
 * tightens; over [data-cursor] regions it opens into a crosshair and prints
 * the region's label (PROBE, DISTURB...). Native cursor is hidden via the
 * body.nq-cursor rule in globals.css.
 */
export default function ProbeCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const sync = () => setEnabled(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const circle = circleRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !circle || !label) return;

    document.body.classList.add("nq-cursor");

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });

    let visible = false;

    const onMove = (e: PointerEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.25 });
      }
    };

    const setMode = (mode: "default" | "link" | "probe", text = "") => {
      label.textContent = text;
      gsap.to(label, { opacity: text ? 1 : 0, duration: 0.3 });
      if (mode === "link") {
        gsap.to(circle, { scale: 1.5, opacity: 0.95, duration: 0.35, ease: "power3.out" });
        gsap.to(dot, { scale: 0.45, duration: 0.35, ease: "power3.out" });
        circle.classList.remove("nq-cursor-probe");
      } else if (mode === "probe") {
        gsap.to(circle, { scale: 1.9, opacity: 1, duration: 0.4, ease: "power3.out" });
        gsap.to(dot, { scale: 0.3, duration: 0.4, ease: "power3.out" });
        circle.classList.add("nq-cursor-probe");
      } else {
        gsap.to(circle, { scale: 1, opacity: 0.55, duration: 0.4, ease: "power3.out" });
        gsap.to(dot, { scale: 1, duration: 0.4, ease: "power3.out" });
        circle.classList.remove("nq-cursor-probe");
      }
    };

    const resolve = (target: EventTarget | null) => {
      const el =
        target instanceof Element
          ? target.closest<HTMLElement>("[data-cursor], a, button, [role='button']")
          : null;
      if (!el) return setMode("default");
      const tag = el.getAttribute("data-cursor");
      if (tag !== null) return setMode("probe", tag.toUpperCase());
      setMode("link");
    };

    const onOver = (e: PointerEvent) => resolve(e.target);
    const onOut = (e: PointerEvent) => resolve(e.relatedTarget);
    const onLeaveDoc = () => {
      visible = false;
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 });
    };
    const onDown = () => gsap.to(dot, { scale: 1.8, duration: 0.15, ease: "power2.out" });
    const onUp = () => gsap.to(dot, { scale: 1, duration: 0.3, ease: "power3.out" });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveDoc);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      document.body.classList.remove("nq-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.documentElement.removeEventListener("pointerleave", onLeaveDoc);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* tight dot — centered on the pointer via negative margins (gsap owns transform) */}
      <div
        ref={dotRef}
        className="bg-cobalt invisible absolute top-0 left-0 h-1.5 w-1.5 rounded-full opacity-0"
        style={{ marginLeft: "-3px", marginTop: "-3px" }}
      />
      {/* trailing ring wrapper; the inner circle scales, the wrapper only moves */}
      <div
        ref={ringRef}
        className="invisible absolute top-0 left-0 h-8 w-8 opacity-0"
        style={{ marginLeft: "-16px", marginTop: "-16px" }}
      >
        <span ref={circleRef} className="nq-cursor-ring block h-full w-full">
          <span className="nq-cursor-line nq-cursor-line-h" />
          <span className="nq-cursor-line nq-cursor-line-v" />
        </span>
        <span
          ref={labelRef}
          className="text-cobalt absolute top-12 left-1/2 -ml-px -translate-x-1/2 font-mono text-[9px] tracking-[0.3em] whitespace-nowrap opacity-0"
        />
      </div>
    </div>
  );
}
