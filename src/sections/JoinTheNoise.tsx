"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Eyebrow from "@/components/Eyebrow";
import Magnetic from "@/components/Magnetic";
import { padSplitMasks } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function JoinTheNoise() {
  const rootRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    let ctx: gsap.Context | undefined;

    const run = () => {
      ctx = gsap.context(() => {
        const split = new SplitText(headRef.current, {
          type: "lines",
          mask: "lines",
        });
        padSplitMasks(split);
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
        });
        tl.from(".join-eyebrow", { opacity: 0, y: 14, duration: 0.6 })
          .from(
            split.lines,
            { yPercent: 110, duration: 1.05, stagger: 0.12 },
            0.15,
          )
          .from(
            ".join-reveal",
            {
              opacity: 0,
              y: 24,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.55",
          );
      }, rootRef);
    };

    if (document.fonts?.status !== "loaded") document.fonts.ready.then(run);
    else run();

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} id="join" className="shell py-20 lg:py-28">
      {/* rounded gradient card, sarvam-style */}
      <div className="border-rule relative overflow-hidden rounded-[2.5rem] border px-6 py-24 text-center lg:rounded-[3rem] lg:py-36">
        {/* gradient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 80% at 50% 115%, rgba(70,102,255,0.28) 0%, rgba(70,102,255,0.1) 45%, transparent 75%)",
          }}
        />
        {/* concentric arcs radiating from the top edge */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMin slice"
          viewBox="0 0 1200 700"
          fill="none"
        >
          {[120, 220, 320, 420, 520, 620, 720].map((r) => (
            <circle
              key={r}
              cx="600"
              cy="0"
              r={r}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          ))}
          <circle cx="600" cy="0" r="14" fill="rgba(70,102,255,0.5)" />
        </svg>

        <div className="relative">
          <div className="join-eyebrow flex justify-center">
            <Eyebrow>Join the noise</Eyebrow>
          </div>

      <h2
        ref={headRef}
        className="text-ink mx-auto mt-8 max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] font-medium tracking-[-0.02em]"
      >
        Interested in <span className="text-cobalt italic">building</span>?
      </h2>

      <p className="join-reveal text-ink-soft mx-auto mt-6 max-w-xl font-sans text-lg leading-relaxed">
        Come make some noise with us. The destination is uncertain. The journey
        is open.
      </p>

          <div className="join-reveal mt-12 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href="https://github.com/NoisyQubits"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink text-paper hover:bg-cobalt inline-block rounded-full px-8 py-4 text-sm font-medium transition-colors duration-300 hover:text-white"
              >
                Join the noise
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
      </div>
    </section>
  );
}
