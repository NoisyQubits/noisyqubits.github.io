"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import CoalesceWordmark from "@/components/CoalesceWordmark";
import Eyebrow from "@/components/Eyebrow";
import Magnetic from "@/components/Magnetic";
import { padSplitMasks } from "@/lib/utils";

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // live UTC clock in the specimen frame - filled client-side only so the
  // statically exported markup stays stable
  useEffect(() => {
    const tick = () => {
      const el = clockRef.current;
      if (!el) return;
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      el.textContent = `RUN 001 · UTC ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const onCoalesce = (v: number) => {
    const el = readoutRef.current;
    if (!el) return;
    if (v >= 1) {
      el.textContent = "SIGNAL LOCKED";
      gsap.to(el, { opacity: 0, duration: 1.2, delay: 1.6, ease: "power2.out" });
    } else {
      el.textContent = `COALESCING ${String(Math.round(v * 100)).padStart(3, "0")}%`;
    }
  };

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
        padSplitMasks(split);
        const eyebrowTarget =
          rootRef.current?.querySelector<HTMLElement>("[data-scramble]");
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-eyebrow", { opacity: 0, y: 14, duration: 0.6 }, 0.2);
        if (eyebrowTarget) {
          tl.to(
            eyebrowTarget,
            {
              duration: 1.2,
              scrambleText: {
                text: eyebrowTarget.textContent ?? "",
                chars: "upperCase",
                speed: 0.5,
              },
              ease: "none",
            },
            0.25,
          );
        }
        tl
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

        {/* The name, assembling from noise, framed like a specimen */}
        <div className="relative mt-10 h-[40vh] w-full sm:h-[44vh] lg:h-[46vh]">
          <span
            aria-hidden="true"
            className="border-rule-strong absolute top-0 left-0 h-3 w-3 border-t border-l"
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute top-0 right-0 h-3 w-3 border-t border-r"
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute bottom-0 left-0 h-3 w-3 border-b border-l"
          />
          <span
            aria-hidden="true"
            className="border-rule-strong absolute right-0 bottom-0 h-3 w-3 border-r border-b"
          />
          <CoalesceWordmark onProgress={onCoalesce} />
          <span
            ref={clockRef}
            aria-hidden="true"
            className="text-ink-faint absolute top-2 left-3 font-mono text-[10px] tracking-[0.2em] tabular-nums"
          >
            RUN 001 · UTC --:--:--
          </span>
          <span
            ref={readoutRef}
            aria-hidden="true"
            className="text-ink-faint absolute right-3 bottom-2 font-mono text-[10px] tracking-[0.2em] tabular-nums"
          >
            COALESCING 000%
          </span>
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
          <Magnetic>
            <a
              href="#exploring"
              className="bg-ink text-paper hover:bg-cobalt inline-block rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 hover:text-white"
            >
              Explore the work
            </a>
          </Magnetic>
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

    </section>
  );
}
