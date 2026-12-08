import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about our custom shadows and stall border widths, so they conflict
// with shadow-lg, border-2 etc. Without this it reads border-b-stall as a border *colour* and
// drops it when a brand colour follows. (brand-* colours need no config.)
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      shadow: [
        {
          shadow: ["stamp-sm", "stamp-md", "stamp", "stamp-lg", "stamp-chilli-md", "stamp-chilli"]
        }
      ],
      rounded: [{ rounded: ["card", "panel"] }],
      "border-w": [{ border: ["stall"] }],
      "border-w-y": [{ "border-y": ["stall"] }],
      "border-w-t": [{ "border-t": ["stall"] }],
      "border-w-b": [{ "border-b": ["stall"] }]
    }
  }
});

// Joins class names and resolves Tailwind conflicts — the last conflicting
// utility wins (e.g. cn("bg-brand-charcoal", "bg-brand-saffron") → "bg-brand-saffron").
export function cn(...classes: ClassValue[]) {
  return twMerge(clsx(classes));
}
