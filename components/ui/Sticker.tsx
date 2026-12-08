import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// A tilted saffron sticker with a charcoal outline and hard shadow (theme H, owner pick
// 2026-12-08). Charcoal on saffron measures 9.8:1.
// - tag: a label slapped on a card's corner ("Signature Dish")
// - number: a step number in "How it works"
const shapeStyles = {
  tag: "rotate-[8deg] rounded-full px-3.5 py-1.5 text-[0.9375rem]",
  number: "grid h-[4.5rem] w-[4.5rem] -rotate-6 place-items-center rounded-full text-4xl"
};

type StickerProps = {
  children: ReactNode;
  shape: keyof typeof shapeStyles;
  // Placement (absolute positioning, margins) and a different tilt if needed.
  className?: string;
};

export function Sticker({ children, shape, className }: StickerProps) {
  return (
    <span
      className={cn(
        "inline-block border-stall border-brand-charcoal bg-brand-saffron font-extrabold text-brand-charcoal shadow-stamp-sm",
        shapeStyles[shape],
        className
      )}
    >
      {children}
    </span>
  );
}
