"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import QubitMark from "@/components/QubitMark";
import Magnetic from "@/components/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Exploring", href: "#exploring" },
  { label: "The qubit", href: "#qubit" },
  { label: "Collective", href: "#collective" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const setProgress = progressRef.current
      ? gsap.quickSetter(progressRef.current, "scaleX")
      : null;

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        setIsScrolled(self.scroll() > 40);
        setProgress?.(self.progress);
      },
    });

    let ctx: gsap.Context | undefined;
    if (!prefersReducedMotion) {
      ctx = gsap.context(() => {
        gsap.from(".nav-capsule", {
          y: -18,
          opacity: 0,
          duration: 0.9,
          delay: 0.1,
          ease: "power3.out",
        });
        gsap.from(".nav-item", {
          opacity: 0,
          y: -8,
          duration: 0.6,
          stagger: 0.05,
          delay: 0.3,
          ease: "power3.out",
        });
      }, navRef);
    }

    return () => {
      st.kill();
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 lg:pt-4"
    >
      {/* floating capsule */}
      <nav
        className={`nav-capsule border-rule relative mx-auto w-full max-w-[1080px] overflow-hidden border backdrop-blur-xl transition-all duration-500 ${
          menuOpen ? "rounded-3xl" : "rounded-full"
        } ${
          isScrolled
            ? "bg-paper-2/90 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
            : "bg-paper-2/70 shadow-[0_6px_28px_rgba(0,0,0,0.25)]"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 lg:px-7">
          <a
            href="#"
            className="nav-item group text-ink flex items-center gap-2.5"
            aria-label="NoisyQubits home"
          >
            <QubitMark className="text-ink-faint group-hover:text-ink h-4 w-6 transition-colors duration-300" />
            <span className="text-base font-semibold tracking-tight">
              Noisy<span className="text-cobalt font-serif italic">Qubits</span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.label} className="nav-item">
                <a
                  href={link.href}
                  className="text-ink-soft hover:text-ink font-sans text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2.5 md:flex">
            <div className="nav-item">
              <a
                href="https://github.com/NoisyQubits"
                target="_blank"
                rel="noopener noreferrer"
                className="border-rule-strong text-ink hover:border-cobalt hover:text-cobalt inline-block rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300"
              >
                GitHub
              </a>
            </div>
            <div className="nav-item">
              <Magnetic strength={0.2}>
                <a
                  href="#join"
                  className="bg-ink text-paper hover:bg-cobalt inline-block rounded-full px-4.5 py-2 text-sm font-medium transition-colors duration-300 hover:text-white"
                >
                  Join the noise
                </a>
              </Magnetic>
            </div>
          </div>

          <button
            className="text-ink relative p-2 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <div className="relative h-4 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${
                  menuOpen ? "top-2 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute top-2 left-0 h-px w-5 bg-current transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${
                  menuOpen ? "top-2 -rotate-45" : "top-3.5"
                }`}
              />
            </div>
          </button>
        </div>

        {/* mobile menu lives inside the capsule */}
        <div
          className={`overflow-hidden transition-[max-height,opacity] duration-500 md:hidden ${
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-rule border-t px-6 py-6">
            <ul className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-ink block font-serif text-2xl"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 pt-2">
                <a
                  href="#join"
                  className="bg-ink text-paper inline-block rounded-full px-5 py-2.5 text-sm font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Join the noise
                </a>
                <a
                  href="https://github.com/NoisyQubits"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-rule-strong text-ink inline-block rounded-full border px-5 py-2.5 text-sm font-medium"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* scroll progress hairline, clipped by the capsule radius */}
        <span
          ref={progressRef}
          aria-hidden="true"
          className="bg-cobalt absolute right-0 bottom-0 left-0 block h-px origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </nav>
    </header>
  );
}
