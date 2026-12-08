import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ChipProps = {
  children: ReactNode;
  className?: string;
};

// A soft peach label above a heading (theme H): the hero's "Mauritian & Pakistani home
// cooking" and the section eyebrows. Charcoal on peach 12.7:1.
export function Chip({ children, className }: ChipProps) {
  return (
    <p
      className={cn(
        "inline-block rounded-full bg-brand-peach px-4 py-1.5 text-[0.9375rem] font-semibold text-brand-charcoal",
        className
      )}
    >
      {children}
    </p>
  );
}
