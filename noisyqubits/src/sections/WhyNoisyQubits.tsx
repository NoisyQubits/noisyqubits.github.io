"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Eyebrow from "@/components/Eyebrow";

gsap.registerPlugin(ScrollTrigger);

const fragments = [
  "A strange thought.",
  "A late-night idea.",
  "A rough sketch.",
  "An unfinished experiment.",
];

export default function WhyNoisyQubits() {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".why-reveal", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} className="shell py-28 lg:py-40">
      <div className="border-rule flex items-baseline justify-between border-b pb-6">
        <div className="why-reveal">
          <Eyebrow>Why NoisyQubits</Eyebrow>
        </div>
        <span className="why-reveal text-ink-faint font-serif text-sm italic">
          01
        </span>
      </div>

      <h2 className="why-reveal text-ink mt-12 max-w-4xl font-serif text-[clamp(2rem,5.5vw,4rem)] leading-[1.05] font-medium tracking-[-0.015em]">
        Every meaningful project starts as{" "}
        <span className="text-cobalt italic">noise</span>.
      </h2>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <ul className="why-reveal col-span-1 space-y-4 lg:col-span-5">
          {fragments.map((f) => (
            <li
              key={f}
              className="border-rule-strong text-ink-muted border-l pl-5 font-serif text-xl italic"
            >
              {f}
            </li>
          ))}
        </ul>

        <div className="why-reveal col-span-1 lg:col-span-6 lg:col-start-7">
          <p className="text-ink-soft font-sans text-xl leading-relaxed">
            NoisyQubits exists to explore those ideas and share what we learn
            along the way. We believe curiosity deserves a place to grow - and
            that the best way to learn is to build in the open.
          </p>
        </div>
      </div>
    </section>
  );
}
