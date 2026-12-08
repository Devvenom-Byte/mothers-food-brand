import type { SectionHeadingContent } from "@/lib/types";
import { cn } from "@/lib/cn";
import { Chip } from "@/components/ui/Chip";

const titleSizes = {
  lg: "text-[clamp(2.5rem,6vw,4.125rem)]",
  // Long titles in a half-width column (About).
  md: "text-[clamp(2rem,4vw,3rem)]"
};

type SectionHeadingProps = SectionHeadingContent & {
  // h2 for sections within a page; h1 when the heading opens a page (e.g. /shop).
  as?: "h1" | "h2";
  size?: keyof typeof titleSizes;
  // stack: eyebrow, title and description in a column. split: the description sits beside the
  // title on wide screens (the homepage menu).
  layout?: "stack" | "split";
  // White text on the cardamom "How it works" block (7.3:1).
  onDark?: boolean;
};

// Theme H "Bold" (owner pick, 2026-12-08): extra-bold capitals with tight letter spacing, and
// the eyebrow as a peach chip like the hero's.
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  size = "lg",
  layout = "stack",
  onDark = false
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        layout === "split" && "md:flex-row md:items-end md:justify-between md:gap-x-10"
      )}
    >
      <div className="min-w-0 flex-1 space-y-4">
        {eyebrow ? <Chip>{eyebrow}</Chip> : null}
        <HeadingTag
          // The line height comes after the size: tailwind-merge lets a later text size
          // cancel an earlier leading.
          className={cn(
            "text-balance font-extrabold uppercase tracking-[-0.04em]",
            titleSizes[size],
            "leading-[0.9]"
          )}
        >
          {title}
        </HeadingTag>
      </div>
      {description ? (
        <p
          className={cn(
            "max-w-xl text-pretty text-lg leading-relaxed",
            layout === "split" && "md:max-w-xs md:shrink-0",
            onDark ? "text-white/90" : "text-brand-charcoal/80"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
