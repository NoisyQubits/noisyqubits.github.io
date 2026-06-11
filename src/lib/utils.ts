import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { SplitText } from "gsap/SplitText";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * SplitText `mask:"lines"` clips at the line box, which cuts italic
 * descenders (y, g, p) at tight leading. Extend each mask's clip box
 * below the baseline - same trick as the `.reveal-line` CSS class.
 */
export function padSplitMasks(split: SplitText) {
  for (const m of split.masks) {
    const el = m as HTMLElement;
    el.style.paddingBottom = "0.18em";
    el.style.marginBottom = "-0.18em";
  }
}
