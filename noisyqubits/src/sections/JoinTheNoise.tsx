"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Eyebrow from "@/components/Eyebrow";

gsap.registerPlugin(ScrollTrigger);

export default function JoinTheNoise() {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".join-reveal", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={rootRef}
      id="join"
      className="shell py-32 text-center lg:py-48"
    >
      <div className="join-reveal flex justify-center">
        <Eyebrow>Join the noise</Eyebrow>
      </div>

      <h2 className="join-reveal mx-auto mt-8 max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[1] tracking-[-0.02em] text-ink">
        Interested in <span className="italic text-cobalt">building</span>?
      </h2>

      <p className="join-reveal mx-auto mt-6 max-w-xl font-sans text-lg leading-relaxed text-ink-soft">
        Come make some noise with us. The destination is uncertain. The journey
        is open.
      </p>

      <div className="join-reveal mt-12 flex flex-wrap items-center justify-center gap-4">
        <a
          href="https://github.com/NoisyQubits"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-ink px-8 py-4 text-sm font-medium text-paper transition-colors duration-300 hover:bg-cobalt"
        >
          Join the noise
        </a>
        <a
          href="https://github.com/NoisyQubits"
          target="_blank"
          rel="noopener noreferrer"
          className="link-ink text-sm font-medium text-ink"
        >
          View GitHub
        </a>
      </div>
    </section>
  );
}
