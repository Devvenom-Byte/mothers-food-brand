import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ink } from "@/components/illustrations/ink";

// Painted spice stickers scattered round the hero ("Market Stall" style, owner pick 1A on
// 2026-12-07). Like the dish drawings, brand colours use their tokens and the extra food
// colours are decorative one-offs that never sit behind text.
export type Spice = "chilli" | "lime" | "anise" | "curryLeaf";

const spices: Record<Spice, { viewBox: string; body: ReactNode }> = {
  chilli: {
    viewBox: "0 0 60 40",
    body: (
      <g {...ink}>
        <path d="M10 12c10 6 28 8 40 22-18 2-34-6-42-16z" fill="#B3261E" />
        <path className="stroke-brand-leaf" d="M10 12c-2-4-6-6-8-4" fill="none" />
      </g>
    )
  },
  lime: {
    viewBox: "0 0 50 50",
    body: (
      <g {...ink}>
        <circle cx="25" cy="25" r="21" fill="#A8D046" />
        <circle cx="25" cy="25" r="15" fill="#e4f2b8" />
        <path d="M25 10v30M10 25h30M14 14l22 22M36 14L14 36" stroke="#A8D046" strokeWidth={2.5} />
      </g>
    )
  },
  anise: {
    viewBox: "0 0 50 50",
    body: (
      <g {...ink} strokeWidth={2.5}>
        <path
          className="fill-brand-spice"
          d="M25 3l5 16 16-6-11 13 12 12-16-3-6 13-6-13-16 3 12-12L4 13l16 6z"
        />
        <circle className="fill-brand-turmeric" cx="25" cy="25" r="4" />
      </g>
    )
  },
  curryLeaf: {
    viewBox: "0 0 50 30",
    body: (
      <g {...ink} strokeWidth={2.5}>
        <path className="fill-brand-leaf" d="M3 15c12-14 34-14 44 0-10 14-32 14-44 0z" />
        <path d="M6 15h38" fill="none" stroke="#a8c08a" strokeWidth={2} />
      </g>
    )
  }
};

type SpiceStickerProps = {
  spice: Spice;
  // Size and placement.
  className?: string;
};

export function SpiceSticker({ spice, className }: SpiceStickerProps) {
  const { viewBox, body } = spices[spice];
  return (
    <svg viewBox={viewBox} className={cn("text-brand-charcoal", className)} aria-hidden="true">
      {body}
    </svg>
  );
}
