import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// A tilted turmeric sticker with a charcoal outline and hard shadow ("Market Stall" style,
// owner pick 2026-12-07). White on turmeric measures 5.0:1.
// - round: the big hero sticker ("Cooked to order")
// - tag: a small label slapped on a card's corner ("Signature Dish")
// - number: a step number in "How it works"
const shapeStyles = {
  round:
    "grid aspect-square w-36 place-items-center rounded-full p-5 text-center font-marker text-xl leading-tight shadow-stamp sm:w-44 sm:text-2xl lg:w-52 lg:text-3xl",
  tag: "rounded-md px-3 py-1 font-body text-sm font-bold shadow-stamp-sm",
  number: "grid h-14 w-14 place-items-center rounded-full font-marker text-2xl shadow-stamp-sm"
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
        "inline-block rotate-6 border-stall border-brand-charcoal bg-brand-turmeric text-white",
        shapeStyles[shape],
        className
      )}
    >
      {children}
    </span>
  );
}
