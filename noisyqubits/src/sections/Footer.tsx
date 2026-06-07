"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Footer() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!dotRef.current || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(dotRef.current, {
        opacity: 0.3,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <footer className="border-rule border-t">
      <div className="shell py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <span className="text-ink font-serif text-3xl">
              Noisy<span className="text-cobalt italic">Qubits</span>
            </span>
            <p className="text-ink-muted mt-4 font-sans leading-relaxed">
              Student-led open-source collective. Exploring the future one
              experiment at a time.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex items-center gap-2.5">
              <span
                ref={dotRef}
                className="bg-green inline-block h-2 w-2 rounded-full"
              />
              <span className="text-ink-muted font-sans text-[0.72rem] tracking-[0.16em] uppercase">
                Signal status - online
              </span>
            </div>
            <a
              href="https://github.com/NoisyQubits"
              target="_blank"
              rel="noopener noreferrer"
              className="link-ink text-ink font-sans text-sm font-medium"
            >
              github.com/NoisyQubits
            </a>
          </div>
        </div>

        <div className="border-rule text-ink-faint mt-14 flex flex-col gap-3 border-t pt-6 font-sans text-[0.72rem] tracking-[0.16em] uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} NoisyQubits</span>
          <span>Built by students · Powered by curiosity</span>
        </div>
      </div>
    </footer>
  );
}
