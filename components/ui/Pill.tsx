import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variantStyles = {
  // Labels on a coloured card or dish band (white on chilli 6.5:1, on cardamom 7.3:1).
  onColour: "border-white text-white",
  // A highlight in a row of labels, e.g. "Signature Dish" on the dish page.
  highlight: "border-brand-charcoal bg-brand-saffron text-brand-charcoal"
};

export type PillVariant = keyof typeof variantStyles;

type PillProps = {
  children: ReactNode;
  variant: PillVariant;
  className?: string;
};

// Small outlined label for categories, sizes and badges.
export function Pill({ children, variant, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full border-2 px-3 py-0.5 text-sm font-semibold",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
