"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export interface Member {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
}

export default function PeopleGrid({ members }: { members: Member[] }) {
  const rootRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".person", {
        opacity: 0,
        y: 26,
        scale: 0.92,
        duration: 0.75,
        stagger: { each: 0.07, from: "start" },
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 82%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <ul
      ref={rootRef}
      className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:flex md:flex-wrap md:gap-x-10 md:gap-y-10"
    >
      {members.map((m) => (
        <li key={m.login} className="person">
          <a
            href={m.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 text-center transition-transform duration-300 hover:-translate-y-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={m.avatar_url}
              alt={m.name}
              width={72}
              height={72}
              loading="lazy"
              className="border-rule group-hover:border-cobalt/50 h-[72px] w-[72px] rounded-full border grayscale transition-all duration-300 group-hover:grayscale-0"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-ink font-sans text-sm font-medium">
                {m.name}
              </span>
              <span className="text-ink-faint group-hover:text-cobalt font-mono text-xs transition-colors">
                @{m.login}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
