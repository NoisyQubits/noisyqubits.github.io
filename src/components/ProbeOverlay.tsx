"use client";

import { useEffect, useRef } from "react";

/**
 * Instrument probe: crosshair hairlines + normalized coordinates that track
 * the cursor inside the parent element. Mount inside a `position:relative`
 * container; it attaches its listeners to the parent.
 */
export default function ProbeOverlay() {
  const rootRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLSpanElement>(null);
  const hRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const parent = root?.parentElement;
    if (!root || !parent) return;

    const onMove = (e: MouseEvent) => {
      const r = parent.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      root.style.opacity = "1";
      if (vRef.current) vRef.current.style.left = `${x}px`;
      if (hRef.current) hRef.current.style.top = `${y}px`;
      if (labelRef.current) {
        const lx = x > r.width - 110 ? x - 104 : x + 10;
        const ly = y > r.height - 30 ? y - 22 : y + 12;
        labelRef.current.style.transform = `translate(${lx}px, ${ly}px)`;
        labelRef.current.textContent = `x ${(x / r.width).toFixed(3)}  y ${(
          y / r.height
        ).toFixed(3)}`;
      }
    };
    const onLeave = () => {
      root.style.opacity = "0";
    };

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 lg:block"
    >
      <span
        ref={vRef}
        className="bg-rule-strong absolute top-0 bottom-0 w-px"
        style={{ left: "-9999px" }}
      />
      <span
        ref={hRef}
        className="bg-rule-strong absolute right-0 left-0 h-px"
        style={{ top: "-9999px" }}
      />
      <span
        ref={labelRef}
        className="text-ink-faint absolute top-0 left-0 font-mono text-[10px] tracking-wider whitespace-pre tabular-nums"
      />
    </div>
  );
}
