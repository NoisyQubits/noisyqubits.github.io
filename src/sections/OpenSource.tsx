"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function OpenSource() {
  const rootRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".os-reveal", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={rootRef} className="border-rule bg-paper-2 border-y">
      <div className="shell py-28 lg:py-44">
        <h2 className="text-ink max-w-5xl font-serif text-[clamp(1.875rem,5vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.015em]">
          <span className="os-reveal block">
            Everything we build will be public.
          </span>
          <span className="os-reveal block">
            Everything we learn will be{" "}
            <span className="text-cobalt italic">shared</span>.
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <p className="os-reveal text-ink-soft col-span-1 max-w-xl font-sans text-lg leading-relaxed lg:col-span-7">
            Because progress grows faster when knowledge is open. The GitHub
            organization is the center of everything - the website just points
            the way.
          </p>
          <div className="os-reveal lg:col-span-5 lg:justify-self-end">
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
          </div>
        </div>
      </div>
    </section>
  );
}
