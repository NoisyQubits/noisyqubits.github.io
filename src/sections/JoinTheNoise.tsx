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
    <section
      ref={rootRef}
      id="join"
      className="shell py-32 text-center lg:py-48"
    >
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
    </section>
  );
}
