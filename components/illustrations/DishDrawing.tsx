import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ink } from "@/components/illustrations/ink";
import type { DishDrawingName } from "@/data/products";

// Painted dish stickers ("Market Stall" style, owner pick 1A on 2026-12-07): charcoal outlines
// and flat food colours. Brand colours use their tokens; the extra food colours (rice, chilli,
// lime, browns) are decorative one-offs that only appear inside these drawings, never behind
// text, so they stay out of the brand tokens.
const drawings: Record<DishDrawingName, ReactNode> = {
  biryani: (
    <g {...ink}>
      <path
        d="M40 22c-4 6 4 9 0 15M58 16c-4 6 4 9 0 15M76 22c-4 6 4 9 0 15"
        fill="none"
        opacity=".7"
      />
      <path className="fill-brand-clay" d="M18 56h84l-6 30c-2 9-10 14-19 14H43c-9 0-17-5-19-14z" />
      <ellipse className="fill-brand-spice" cx="60" cy="56" rx="44" ry="10" />
      <path
        className="fill-brand-saffron"
        d="M22 54c4-14 20-22 38-22s34 8 38 22c-10 5-24 7-38 7s-28-2-38-7z"
      />
      <path
        d="M40 44l3-2M50 40l3-1M62 41l3 1M72 44l3 1M46 50l3-1M58 48l3 1M70 51l3-1"
        stroke="#F2B705"
        strokeWidth={3.5}
      />
      <path d="M66 36c8-6 18-6 24 2" fill="none" stroke="#B3261E" strokeWidth={5} />
      <path className="stroke-brand-leaf" d="M44 40c3 2 6 2 9 0" fill="none" />
    </g>
  ),
  pakora: (
    <g {...ink}>
      <ellipse className="fill-brand-cream" cx="60" cy="86" rx="50" ry="10" />
      <path
        d="M18 76c-4-14 8-24 20-20 6-12 22-10 24 0 10-6 22 2 18 14 10 2 12 14 4 18H22c-6-2-8-8-4-12z"
        fill="#D9962B"
      />
      <path
        d="M38 52c-2-14 12-22 22-14 8-8 22-2 20 10 8 4 6 16-4 16H44c-8 0-10-8-6-12z"
        fill="#E7AE45"
      />
      <path
        className="stroke-brand-spice"
        d="M34 74h.1M52 80h.1M70 76h.1M88 80h.1M54 52h.1M66 58h.1"

        strokeWidth={5}
      />
      <path d="M96 40l12 8-6 10z" fill="#A8D046" />
    </g>
  ),
  tresLeches: (
    <g {...ink}>
      <path d="M16 46l44-18 44 18v30L60 94 16 76z" fill="#E8C690" />
      <path d="M16 46l44-18 44 18-44 18z" fill="#C98B3A" />
      <path d="M60 64v30" fill="none" />
      <path d="M46 44h.1M60 38h.1M74 46h.1M58 52h.1" stroke="#A8D046" strokeWidth={6} />
      <path d="M86 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#F2B705" />
    </g>
  ),
  brownie: (
    <g {...ink}>
      <path d="M20 66l40-14 40 14v20L60 100 20 86z" fill="#5A3A26" />
      <path d="M20 66l40-14 40 14-40 14z" fill="#7A4E33" />
      <path d="M30 44l32-12 32 12v16L62 72 30 60z" fill="#5A3A26" />
      <path d="M30 44l32-12 32 12-32 12z" fill="#7A4E33" />
      <path d="M86 18l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#F2B705" />
    </g>
  )
};

type DishDrawingProps = {
  drawing: DishDrawingName;
  className?: string;
};

// Decorative: the dish's name is always written next to it.
export function DishDrawing({ drawing, className }: DishDrawingProps) {
  return (
    <svg viewBox="0 0 120 104" className={cn("text-brand-charcoal", className)} aria-hidden="true">
      {drawings[drawing]}
    </svg>
  );
}
