import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variantStyles = {
  // Highlight label, e.g. "Signature Dish".
  highlight: "bg-brand-turmeric text-white",
  // Neutral default for non-category labels (e.g. allergens, serving notes in Phase 3).
  soft: "bg-brand-cream text-brand-spice",
  // Category labels, tinted to match their category's button colour. The hairline ring
  // keeps the pill's shape visible on pale cards such as the saffron Signature card.
  lagoon: "bg-brand-lagoon-soft text-brand-lagoon ring-1 ring-inset ring-brand-lagoon/30",
  bougainvillea:
    "bg-brand-bougainvillea-soft text-brand-bougainvillea ring-1 ring-inset ring-brand-bougainvillea/30"
};

export type PillVariant = keyof typeof variantStyles;

type PillProps = {
  children: ReactNode;
  variant?: PillVariant;
  className?: string;
};

// Small rounded label for categories and badges.
export function Pill({ children, variant = "soft", className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
