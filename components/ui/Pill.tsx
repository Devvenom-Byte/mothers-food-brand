import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variantStyles = {
  // Highlight label, e.g. "Signature Dish".
  accent: "bg-brand-turmeric text-white",
  // Quiet label, e.g. a product category.
  soft: "bg-brand-cream text-brand-spice"
};

type PillProps = {
  children: ReactNode;
  variant?: keyof typeof variantStyles;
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
