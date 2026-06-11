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
  { label: "The collective", href: "#collective" },
  {
    label: "GitHub",
    href: "https://github.com/NoisyQubits",
    external: true,
  },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "max",
      onUpdate: (self) => setIsScrolled(self.scroll() > 40),
    });

    let ctx: gsap.Context | undefined;
    if (!prefersReducedMotion) {
      ctx = gsap.context(() => {
        gsap.from(".nav-item", {
          opacity: 0,
          y: -12,
          duration: 0.7,
          stagger: 0.06,
          delay: 0.15,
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
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        isScrolled
          ? "border-b border-rule bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="shell flex items-center justify-between py-5">
        <a
          href="#"
          className="nav-item group flex items-center gap-2.5 text-ink"
          aria-label="NoisyQubits home"
        >
          <QubitMark className="text-ink-faint group-hover:text-ink h-4 w-6 transition-colors duration-300" />
          <span className="text-base font-semibold tracking-tight">
            Noisy<span className="font-serif italic text-cobalt">Qubits</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label} className="nav-item">
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="link-ink text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-item">
            <Magnetic strength={0.2}>
              <a
                href="#join"
                className="inline-block rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper transition-colors duration-300 hover:bg-cobalt hover:text-white"
              >
                Join the noise
              </a>
            </Magnetic>
          </div>
        </div>

        <button
          className="relative p-2 text-ink md:hidden"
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
              className={`absolute left-0 top-2 h-px w-5 bg-current transition-opacity duration-300 ${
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
      </nav>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-500 md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-rule bg-paper/95 px-6 py-6 backdrop-blur-md">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="block font-serif text-2xl text-ink"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#join"
                className="inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper"
                onClick={() => setMenuOpen(false)}
              >
                Join the noise
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
