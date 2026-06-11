"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * A giant hollow strapline driven entirely by the scroll: it slides as you
 * travel past it and shears with scroll velocity - fast scrolling literally
 * distorts the signal; stopping lets it stand upright again. No idle loop.
 */
export default function NoiseTicker() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { xPercent: 2 },
        {
          xPercent: -28,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );

      const skewTo = gsap.quickTo(trackRef.current, "skewX", {
        duration: 0.5,
        ease: "power3.out",
      });
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          skewTo(gsap.utils.clamp(-6, 6, self.getVelocity() / -350));
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="border-rule overflow-hidden border-y py-8 lg:py-12"
    >
      <div
        ref={trackRef}
        className="flex items-baseline gap-12 whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="text-ink font-serif text-[clamp(3rem,8vw,7.5rem)] leading-none font-semibold tracking-[-0.02em]"
          >
            From <span className="text-cobalt italic">noisy</span> ideas to
            useful software
            <span className="text-ink-faint"> · </span>
          </span>
        ))}
      </div>
    </div>
  );
}
