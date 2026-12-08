import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const toneStyles = {
  white: "bg-white",
  peach: "bg-brand-peach"
};

type PanelProps = {
  children: ReactNode;
  tone?: keyof typeof toneStyles;
  className?: string;
} & (
  | { as?: "div"; labelledBy?: never }
  // A labelled region, named by its heading's id (e.g. the dish page's allergens).
  | { as: "section"; labelledBy: string }
);

// A stall panel: charcoal outline and stamp shadow, like the cards. Used for dish facts,
// allergens, notes and messages, so none of them reads like small print.
export function Panel({ children, tone = "white", className, ...region }: PanelProps) {
  const Tag = region.as ?? "div";
  return (
    <Tag
      aria-labelledby={region.labelledBy}
      className={cn(
        "rounded-panel border-stall border-brand-charcoal p-5 shadow-stamp sm:p-6",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </Tag>
  );
}
