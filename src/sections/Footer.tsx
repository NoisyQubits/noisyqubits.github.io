"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import QubitMark from "@/components/QubitMark";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

// one clean sine across the page: the noise fully resolved
const SINE_PATH = `M0 30 q 25 -26 50 0 ${"t 50 0 ".repeat(23).trim()}`;

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(dotRef.current, {
        opacity: 0.3,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // the hollow wordmark rises out of the page edge as the footer arrives
      gsap.from(wordmarkRef.current, {
        yPercent: 46,
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 85%" },
      });

      // signal achieved: the resolved sine draws itself across the page
      gsap.from(".footer-sine", {
        drawSVG: "0%",
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: { trigger: rootRef.current, start: "top 80%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <footer ref={rootRef} className="border-rule overflow-hidden border-t">
      <div aria-hidden="true" className="shell pt-14">
        <div className="flex items-center justify-between pb-3">
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            FIG. 04 — SIGNAL, RESOLVED
          </span>
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            SNR 1.00
          </span>
        </div>
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="h-10 w-full"
          fill="none"
        >
          <path
            className="footer-sine"
            d={SINE_PATH}
            stroke="var(--cobalt)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>

      <div className="shell pt-10 pb-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <span className="text-ink flex items-center gap-3 font-serif text-3xl">
              <QubitMark className="text-ink-faint h-5 w-8" />
              <span>
                Noisy<span className="text-cobalt italic">Qubits</span>
              </span>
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

      {/* giant hollow wordmark, cropped at the page edge */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="pointer-events-none mt-4 -mb-[0.26em] select-none"
      >
        <p className="text-ink text-center font-serif text-[clamp(4rem,14.5vw,15rem)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">
          Noisy<span className="text-cobalt italic">Qubits</span>
        </p>
      </div>
    </footer>
  );
}
