import type { SectionHeadingContent } from "@/lib/types";
import { cn } from "@/lib/cn";

type SectionHeadingProps = SectionHeadingContent & {
  align?: "left" | "center";
  // h2 for sections within a page; h1 when the heading opens a page (e.g. /shop).
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: HeadingTag = "h2"
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={cn("space-y-3", isCentered ? "text-center" : "text-left")}>
      {eyebrow ? (
        <p className="font-heading text-sm font-semibold uppercase tracking-[0.1em] text-brand-spice">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag className="text-3xl font-semibold text-brand-charcoal sm:text-4xl">
        {title}
      </HeadingTag>
      {description ? (
        // The width cap keeps lines readable; only centre the block when the heading is centred.
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-brand-charcoal/80",
            isCentered && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
