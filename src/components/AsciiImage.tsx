"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const RAMPS = [
  " .·:;+*#%@",
  "  .,:;irsXA253hMHGS#9B&@",
  "  `.-~=+*xX#%@",
];

export default function AsciiImage({
  src,
  className = "",
  columns = 86,
}: {
  src: string;
  className?: string;
  columns?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [art, setArt] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let disposed = false;
    let timer = 0;
    let phase = 0;
    const image = new window.Image();
    image.decoding = "async";

    image.onload = () => {
      const rows = Math.max(
        18,
        Math.round(columns * (image.naturalHeight / image.naturalWidth) * 0.48),
      );
      const canvas = document.createElement("canvas");
      canvas.width = columns;
      canvas.height = rows;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      context.drawImage(image, 0, 0, columns, rows);
      const pixels = context.getImageData(0, 0, columns, rows).data;

      const render = () => {
        const ramp = RAMPS[phase % RAMPS.length];
        let output = "";
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < columns; x++) {
            const i = (y * columns + x) * 4;
            const luminance =
              (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722) /
              255;
            const drift = reducedMotion ? 0 : Math.sin(x * 0.31 + y * 0.17 + phase) * 0.018;
            const index = Math.max(
              0,
              Math.min(ramp.length - 1, Math.round((luminance + drift) * (ramp.length - 1))),
            );
            output += ramp[index];
          }
          output += "\n";
        }
        if (!disposed) setArt(output);
      };

      render();
      if (!reducedMotion) {
        timer = window.setInterval(() => {
          phase += 1;
          render();
        }, 1050);
      }
    };

    image.src = src;
    return () => {
      disposed = true;
      window.clearInterval(timer);
    };
  }, [columns, reducedMotion, src]);

  return (
    <div ref={rootRef} className={className} aria-hidden="true">
      <pre>{art}</pre>
    </div>
  );
}
