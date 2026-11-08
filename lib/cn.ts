import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about our custom shadows so it conflicts with shadow-lg etc.
// (brand-* colours need no config — any colour name is accepted).
const twMerge = extendTailwindMerge({
  extend: { classGroups: { shadow: [{ shadow: ["soft", "lift"] }] } }
});

// Joins class names and resolves Tailwind conflicts — the last conflicting
// utility wins (e.g. cn("bg-brand-charcoal", "bg-brand-turmeric") → "bg-brand-turmeric").
export function cn(...classes: ClassValue[]) {
  return twMerge(clsx(classes));
}
