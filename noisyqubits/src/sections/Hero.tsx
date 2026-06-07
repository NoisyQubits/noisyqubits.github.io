"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import CoalesceWordmark from "@/components/CoalesceWordmark";
import Eyebrow from "@/components/Eyebrow";

gsap.registerPlugin(SplitText);

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    let ctx: gsap.Context | undefined;

    const run = () => {
      ctx = gsap.context(() => {
        const split = new SplitText(taglineRef.current, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
        });
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-eyebrow", { opacity: 0, y: 14, duration: 0.6 }, 0.2)
          .from(
            split.lines,
            { yPercent: 120, duration: 0.9, stagger: 0.1 },
            1.4,
          )
          .from(".hero-sub", { opacity: 0, y: 16, duration: 0.7 }, "-=0.4")
          .from(".hero-cta", { opacity: 0, y: 14, duration: 0.6 }, "-=0.45");
      }, rootRef);
    };

    if (document.fonts?.status !== "loaded") document.fonts.ready.then(run);
    else run();

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={rootRef}
      id="about"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
        style={{
          background:
            "radial-gradient(50% 48% at 50% 6%, var(--cobalt-tint), transparent 72%)",
        }}
      />

      <h1 className="sr-only">
        NoisyQubits - from noisy ideas to useful software
      </h1>

      <div className="shell relative flex flex-col items-center text-center">
        <div className="hero-eyebrow">
          <Eyebrow>Student-led open-source collective</Eyebrow>
        </div>

        {/* The name, assembling from noise */}
        <div className="mt-10 h-[40vh] w-full sm:h-[44vh] lg:h-[46vh]">
          <CoalesceWordmark />
        </div>

        <p
          ref={taglineRef}
          className="text-ink mt-4 font-serif text-[clamp(1.4rem,3.2vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.015em]"
        >
          From <span className="text-cobalt italic">noisy</span> ideas to useful
          software.
        </p>

        <p className="hero-sub text-ink-soft mt-6 max-w-lg font-sans text-base leading-relaxed lg:text-lg">
          A place for curious builders exploring technology in public - turning
          half-finished ideas and late-night experiments into tools worth
          sharing.
        </p>

        <div className="hero-cta mt-9 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#exploring"
            className="bg-ink text-paper hover:bg-cobalt rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 hover:text-white"
          >
            Explore the work
          </a>
          <a
            href="https://github.com/NoisyQubits"
            target="_blank"
            rel="noopener noreferrer"
            className="link-ink text-ink text-sm font-medium"
          >
            View GitHub
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="text-ink-faint pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-sans text-[0.68rem] tracking-[0.18em] uppercase lg:flex"
      >
        <span className="bg-cobalt h-1 w-1 animate-pulse rounded-full" />
        move across the name
      </div>
    </section>
  );
}
