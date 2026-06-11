"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Eyebrow from "@/components/Eyebrow";
import TickRule from "@/components/TickRule";
import { padSplitMasks } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, SplitText);

const fragments = [
  "A strange thought.",
  "A late-night idea.",
  "A rough sketch.",
  "An unfinished experiment.",
];

export default function WhyNoisyQubits() {
  const rootRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    let ctx: gsap.Context | undefined;

    const run = () => {
      ctx = gsap.context(() => {
        gsap.from(".why-reveal", {
          opacity: 0,
          y: 24,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
        });

        const split = new SplitText(headRef.current, {
          type: "lines",
          mask: "lines",
        });
        padSplitMasks(split);
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: headRef.current, start: "top 80%" },
        });

        // fragments: rule grows down, text slides in after it
        gsap.utils.toArray<HTMLElement>(".why-fragment").forEach((el, i) => {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: el, start: "top 88%" },
            delay: i * 0.08,
          });
          tl.from(el.querySelector(".why-fragment-rule"), {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.6,
            ease: "expo.out",
          }).from(
            el.querySelector(".why-fragment-text"),
            { opacity: 0, x: 14, duration: 0.6 },
            0.1,
          );
        });
      }, rootRef);
    };

    if (document.fonts?.status !== "loaded") document.fonts.ready.then(run);
    else run();

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} className="shell py-28 lg:py-40">
      <div className="flex items-baseline justify-between pb-4">
        <div className="why-reveal">
          <Eyebrow>Why NoisyQubits</Eyebrow>
        </div>
        <span className="why-reveal text-ink-faint font-mono text-[10px] tracking-[0.2em]">
          FIG. 01 — WHERE IDEAS BEGIN
        </span>
      </div>
      <TickRule className="why-reveal" />

      <h2
        ref={headRef}
        className="text-ink mt-12 max-w-4xl font-serif text-[clamp(2rem,5.5vw,4rem)] leading-[1.05] font-medium tracking-[-0.015em]"
      >
        Every meaningful project starts as{" "}
        <span className="text-cobalt italic">noise</span>.
      </h2>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <ul className="col-span-1 space-y-4 lg:col-span-5">
          {fragments.map((f) => (
            <li key={f} className="why-fragment relative pl-5">
              <span
                aria-hidden="true"
                className="why-fragment-rule bg-rule-strong absolute top-0 bottom-0 left-0 w-px"
              />
              <span className="why-fragment-text text-ink-muted block font-serif text-xl italic">
                {f}
              </span>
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
