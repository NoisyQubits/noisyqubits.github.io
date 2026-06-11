"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Magnetic from "@/components/Magnetic";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * The manifesto resolves as you read it: pinned while scroll scrubs each word
 * from faint to full ink - noise becoming signal, one word at a time.
 */
export default function OpenSource() {
  const rootRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    let ctx: gsap.Context | undefined;

    const run = () => {
      ctx = gsap.context(() => {
        const split = new SplitText(headRef.current, { type: "words" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.4,
          },
        });

        split.words.forEach((w, i) => {
          const el = w as HTMLElement;
          const final = el.closest(".text-cobalt")
            ? "var(--cobalt)"
            : "var(--ink)";
          tl.fromTo(
            el,
            { color: "var(--ink-faint)" },
            { color: final, duration: 1, ease: "none" },
            i * 0.6,
          );
        });

        tl.from(
          ".os-reveal",
          {
            opacity: 0,
            y: 24,
            duration: 3,
            stagger: 1.2,
            ease: "power2.out",
          },
          ">-2",
        );
      }, rootRef);
    };

    if (document.fonts?.status !== "loaded") document.fonts.ready.then(run);
    else run();

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} className="border-rule bg-paper-2 border-y">
      <div className="flex min-h-screen flex-col justify-center">
        <div className="shell py-24">
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            THE COMMITMENT
          </span>
          <h2
            ref={headRef}
            className="text-ink mt-6 max-w-5xl font-serif text-[clamp(1.875rem,5vw,3.75rem)] leading-[1.12] font-medium tracking-[-0.015em]"
          >
            Everything we build will be public. Everything we learn will be{" "}
            <span className="text-cobalt italic">shared</span>.
          </h2>

          <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <p className="os-reveal text-ink-soft col-span-1 max-w-xl font-sans text-lg leading-relaxed lg:col-span-7">
              Because progress grows faster when knowledge is open. The GitHub
              organization is the center of everything - the website just
              points the way.
            </p>
            <div className="os-reveal lg:col-span-5 lg:justify-self-end">
              <Magnetic>
                <a
                  href="https://github.com/NoisyQubits"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-ink text-ink hover:bg-ink hover:text-paper inline-flex items-center gap-3 rounded-full border px-7 py-3.5 text-sm font-medium transition-colors duration-300"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  github.com/NoisyQubits
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
