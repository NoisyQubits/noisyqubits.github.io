"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Eyebrow from "@/components/Eyebrow";
import TickRule from "@/components/TickRule";
import FieldIcon, { type FieldIconName } from "@/components/FieldIcon";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const areas: {
  n: string;
  icon: FieldIconName;
  title: string;
  desc: string;
}[] = [
  {
    n: "01",
    icon: "ai",
    title: "Artificial Intelligence",
    desc: "Understanding how machines learn, reason, and assist.",
  },
  {
    n: "02",
    icon: "quantum",
    title: "Quantum Computing",
    desc: "Exploring computation beyond classical systems.",
  },
  {
    n: "03",
    icon: "systems",
    title: "Systems Engineering",
    desc: "Building reliable software from the ground up.",
  },
  {
    n: "04",
    icon: "oss",
    title: "Open Source",
    desc: "Sharing knowledge through code, collaboration, and transparency.",
  },
];

export default function Exploring() {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    // ---- desktop: pinned chapter, scroll scrubs through the four fields ----
    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const titles = gsap.utils.toArray<HTMLElement>(".exp-title");
        const nums = gsap.utils.toArray<HTMLElement>(".exp-num");
        const descs = gsap.utils.toArray<HTMLElement>(".exp-desc");
        const icons = gsap.utils.toArray<HTMLElement>(".exp-icon");
        const ghosts = gsap.utils.toArray<HTMLElement>(".exp-ghost");
        const counter = document.querySelector<HTMLElement>(".exp-count");
        let active = -1;

        const setActive = (i: number) => {
          if (i === active) return;
          active = i;
          if (counter) counter.textContent = `FIELD 0${i + 1} / 04`;
          ghosts.forEach((el, j) => {
            gsap.to(el, {
              opacity: j === i ? 0.05 : 0,
              y: j === i ? 0 : 24,
              duration: 0.6,
              ease: "power3.out",
            });
          });
          titles.forEach((el, j) => {
            gsap.to(el, {
              color: j === i ? "var(--ink)" : "var(--ink-faint)",
              x: j === i ? 12 : 0,
              duration: 0.5,
              ease: "power3.out",
            });
          });
          nums.forEach((el, j) => {
            gsap.to(el, {
              color: j === i ? "var(--cobalt)" : "var(--ink-faint)",
              duration: 0.5,
              ease: "power3.out",
            });
          });
          descs.forEach((el, j) => {
            gsap.to(el, {
              opacity: j === i ? 1 : 0,
              y: j === i ? 0 : 14,
              duration: 0.5,
              ease: "power3.out",
            });
          });
          icons.forEach((el, j) => {
            if (j === i) {
              gsap.set(el, { opacity: 1 });
              gsap.fromTo(
                el.querySelectorAll(".fi-draw"),
                { drawSVG: "0%" },
                {
                  drawSVG: "100%",
                  duration: 0.9,
                  stagger: 0.08,
                  ease: "power2.out",
                },
              );
            } else {
              gsap.to(el, { opacity: 0, duration: 0.3, ease: "power2.out" });
            }
          });
        };

        // initial paint, then hand control to the scrub
        setActive(0);

        ScrollTrigger.create({
          trigger: ".exp-stage",
          start: "top top",
          end: "+=260%",
          pin: true,
          onUpdate: (self) => {
            const i = Math.min(
              areas.length - 1,
              Math.floor(self.progress * areas.length),
            );
            setActive(i);
            const bar = document.querySelector<HTMLElement>(".exp-progress");
            if (bar) bar.style.height = `${self.progress * 100}%`;
          },
        });

        gsap.from(".exp-head", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".exp-stage", start: "top 60%" },
        });
      }, rootRef);
      return () => ctx.revert();
    });

    // ---- mobile: plain editorial list ----
    mm.add("(max-width: 1023px)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".exp-row-m").forEach((row) => {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: row, start: "top 88%" },
          });
          tl.from(row, { opacity: 0, y: 22, duration: 0.7 }).from(
            row.querySelectorAll(".fi-draw"),
            { drawSVG: "0%", duration: 0.7, stagger: 0.06, ease: "power2.out" },
            0.15,
          );
        });
      }, rootRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} id="exploring">
      {/* ================= desktop: pinned chapter ================= */}
      <div className="exp-stage hidden min-h-screen flex-col justify-center lg:flex">
        <div className="shell">
          <div className="flex items-baseline justify-between pb-4">
            <div className="exp-head">
              <Eyebrow>Exploring</Eyebrow>
            </div>
            <span className="exp-head text-ink-faint font-mono text-[10px] tracking-[0.2em]">
              FIG. 02 — FIELDS OF STUDY
            </span>
          </div>
          <TickRule className="exp-head" />

          <div className="mt-16 grid grid-cols-12 items-center gap-10">
            {/* scrub progress rail */}
            <div className="relative col-span-7">
              <div className="bg-rule absolute top-2 bottom-2 -left-6 w-px">
                <div
                  className="exp-progress bg-cobalt absolute top-0 left-0 w-px"
                  style={{ height: "0%" }}
                />
              </div>

              <ul>
                {areas.map((a, i) => (
                  <li
                    key={a.title}
                    className={`flex items-baseline gap-6 py-6 ${
                      i < areas.length - 1 ? "border-rule border-b" : ""
                    }`}
                  >
                    <span
                      className={`exp-num font-mono text-sm tabular-nums ${
                        i === 0 ? "text-cobalt" : "text-ink-faint"
                      }`}
                    >
                      {a.n}
                    </span>
                    <h3
                      className={`exp-title font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.05] font-medium tracking-tight ${
                        i === 0 ? "text-ink" : "text-ink-faint"
                      }`}
                    >
                      {a.title}
                    </h3>
                  </li>
                ))}
              </ul>
            </div>

            {/* active field: ghost numeral, traced icon, crossfading description */}
            <div className="relative col-span-4 col-start-9">
              {/* giant ghost numeral behind the panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 right-0 select-none"
              >
                {areas.map((a, i) => (
                  <span
                    key={a.n}
                    className="exp-ghost text-ink absolute top-0 right-0 font-serif text-[11rem] leading-none font-semibold"
                    style={{ opacity: i === 0 ? 0.05 : 0 }}
                  >
                    {a.n}
                  </span>
                ))}
              </div>

              <div className="relative h-32 w-32">
                {areas.map((a, i) => (
                  <FieldIcon
                    key={a.icon}
                    name={a.icon}
                    className={`exp-icon text-ink-soft absolute inset-0 h-full w-full ${
                      i === 0 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
              <div className="relative mt-8 h-28">
                {areas.map((a, i) => (
                  <p
                    key={a.title}
                    className={`exp-desc text-ink-muted absolute inset-x-0 top-0 max-w-sm font-sans text-lg leading-relaxed ${
                      i === 0 ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {a.desc}
                  </p>
                ))}
              </div>
              <div className="text-ink-faint flex items-center gap-4 font-mono text-[10px] tracking-[0.2em]">
                <span className="exp-count text-cobalt">FIELD 01 / 04</span>
                <span>·</span>
                <span>SCROLL TO TUNE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= mobile: editorial list ================= */}
      <div className="shell py-28 lg:hidden">
        <div className="flex items-baseline justify-between pb-4">
          <Eyebrow>Exploring</Eyebrow>
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            FIG. 02
          </span>
        </div>
        <TickRule />

        <ul className="mt-12 space-y-12">
          {areas.map((a) => (
            <li key={a.title} className="exp-row-m">
              <div className="flex items-center gap-4">
                <FieldIcon name={a.icon} className="text-ink-faint h-7 w-7" />
                <span className="text-ink-faint font-mono text-sm">{a.n}</span>
              </div>
              <h3 className="text-ink mt-3 font-serif text-3xl font-medium tracking-tight">
                {a.title}
              </h3>
              <p className="text-ink-muted mt-2 max-w-md font-sans">{a.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
