"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Anchor-jump veil: in-page navigation sweeps a dark panel with a cobalt
 * leading edge up the screen; the jump happens instantly under cover.
 */
export default function Veil() {
  const veilRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const veil = veilRef.current;
    if (!veil) return;

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]');
      if (!a || busyRef.current) return;
      const href = a.getAttribute("href") ?? "#";
      const target =
        href === "#" ? document.body : document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      busyRef.current = true;

      const html = document.documentElement;
      const tl = gsap.timeline({
        onComplete: () => {
          busyRef.current = false;
        },
      });
      tl.set(veil, { display: "block", scaleY: 0, transformOrigin: "bottom" })
        .to(veil, { scaleY: 1, duration: 0.42, ease: "power3.in" })
        .add(() => {
          const prev = html.style.scrollBehavior;
          html.style.scrollBehavior = "auto";
          target.scrollIntoView({ behavior: "auto", block: "start" });
          html.style.scrollBehavior = prev;
        })
        .set(veil, { transformOrigin: "top" })
        .to(veil, { scaleY: 0, duration: 0.55, ease: "expo.out" }, "+=0.05")
        .set(veil, { display: "none" });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [prefersReducedMotion]);

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      className="bg-paper fixed inset-0 z-[70] hidden"
      style={{ borderTop: "2px solid var(--cobalt)" }}
    />
  );
}
