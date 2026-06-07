"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Eyebrow from "@/components/Eyebrow";

gsap.registerPlugin(ScrollTrigger);

const areas = [
  {
    n: "01",
    title: "Artificial Intelligence",
    desc: "Understanding how machines learn, reason, and assist.",
  },
  {
    n: "02",
    title: "Quantum Computing",
    desc: "Exploring computation beyond classical systems.",
  },
  {
    n: "03",
    title: "Systems Engineering",
    desc: "Building reliable software from the ground up.",
  },
  {
    n: "04",
    title: "Open Source",
    desc: "Sharing knowledge through code, collaboration, and transparency.",
  },
];

export default function Exploring() {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".explore-row", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".explore-list", start: "top 78%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} id="exploring" className="shell py-28 lg:py-40">
      <div className="border-rule flex items-baseline justify-between border-b pb-6">
        <Eyebrow>Exploring</Eyebrow>
        <span className="text-ink-faint font-serif text-sm italic">02</span>
      </div>

      <p className="text-ink-soft mt-10 max-w-2xl font-serif text-2xl leading-snug lg:text-3xl">
        A few directions we&apos;re following - presented as questions, not
        claims of expertise.
      </p>

      <ul className="explore-list mt-14">
        {areas.map((a) => (
          <li
            key={a.title}
            className="explore-row group border-rule border-t last:border-b"
          >
            <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 py-8 transition-all duration-500 group-hover:px-2 md:grid-cols-[4rem_1fr_auto] md:py-10">
              <span className="text-ink-faint group-hover:text-cobalt font-sans text-sm tabular-nums transition-colors duration-300">
                {a.n}
              </span>
              <div className="md:flex md:items-baseline md:gap-10">
                <h3 className="text-ink font-serif text-3xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1 md:w-80 md:shrink-0 lg:text-4xl">
                  {a.title}
                </h3>
                <p className="text-ink-muted mt-2 max-w-md font-sans md:mt-0">
                  {a.desc}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="text-ink-faint group-hover:text-cobalt col-start-2 mt-3 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 md:col-start-3 md:mt-0 md:self-center"
              >
                →
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
