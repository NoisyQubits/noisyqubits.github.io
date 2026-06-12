"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import QubitMark from "@/components/QubitMark";

gsap.registerPlugin(ScrollTrigger);

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "EXPLORE",
    links: [
      { label: "About", href: "#about" },
      { label: "Fields of study", href: "#exploring" },
      { label: "The qubit", href: "#qubit" },
      { label: "The collective", href: "#collective" },
    ],
  },
  {
    title: "OPEN SOURCE",
    links: [
      { label: "GitHub org", href: "https://github.com/NoisyQubits", external: true },
      {
        label: "Repositories",
        href: "https://github.com/orgs/NoisyQubits/repositories",
        external: true,
      },
      { label: "Join the noise", href: "#join" },
    ],
  },
];

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // visitor's local time in the bottom bar - client-side only
  useEffect(() => {
    const tick = () => {
      const el = clockRef.current;
      if (!el) return;
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      el.textContent = `LOCAL ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(dotRef.current, {
        opacity: 0.3,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // the giant wordmark rises out of the page edge as the footer arrives
      gsap.from(wordmarkRef.current, {
        yPercent: 46,
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 85%" },
      });

      // columns settle in as a quiet stagger
      gsap.from(".footer-col", {
        opacity: 0,
        y: 22,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 82%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <footer ref={rootRef} className="border-rule relative overflow-hidden border-t">
      {/* aurora bloom rising from the bottom edge - cobalt with a warm core */}
      <div
        aria-hidden="true"
        className="footer-aurora pointer-events-none absolute inset-x-0 bottom-0 h-[440px]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 62% at 50% 104%, rgba(70,102,255,0.34) 0%, rgba(70,102,255,0.12) 48%, transparent 76%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(34% 36% at 50% 108%, rgba(224,169,74,0.38) 0%, rgba(224,169,74,0.1) 55%, transparent 78%)",
          }}
        />
      </div>

      <div className="shell relative pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
          <div className="footer-col max-w-sm">
            <span className="text-ink flex items-center gap-3 font-serif text-3xl">
              <QubitMark className="text-ink-faint h-5 w-8" />
              <span>
                Noisy<span className="text-cobalt italic">Qubits</span>
              </span>
            </span>
            <p className="text-ink-muted mt-4 font-sans leading-relaxed">
              Student-led open-source collective. Exploring the future one
              experiment at a time.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <span
                ref={dotRef}
                className="bg-green inline-block h-2 w-2 rounded-full"
              />
              <span className="text-ink-muted font-sans text-[0.72rem] tracking-[0.16em] uppercase">
                Signal status - online
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={col.title}>
              <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
                {col.title}
              </span>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="link-ink text-ink-soft hover:text-ink font-sans text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-rule text-ink-faint mt-14 flex flex-col gap-3 border-t pt-6 font-sans text-[0.72rem] tracking-[0.16em] uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} NoisyQubits</span>
          <span className="hidden md:inline">
            Built by students · Powered by curiosity
          </span>
          <span className="flex items-center gap-6">
            <span ref={clockRef} className="font-mono tabular-nums">
              LOCAL --:--:--
            </span>
            <a
              href="#"
              className="link-ink text-ink-soft hover:text-ink font-mono"
            >
              TOP ↑
            </a>
          </span>
        </div>
      </div>

      {/* giant wordmark, cropped at the page edge, lit by the aurora */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="pointer-events-none relative mt-2 -mb-[0.26em] select-none"
      >
        <p className="text-ink text-center font-serif text-[clamp(4rem,14.5vw,15rem)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">
          Noisy<span className="text-cobalt italic">Qubits</span>
        </p>
      </div>
    </footer>
  );
}
