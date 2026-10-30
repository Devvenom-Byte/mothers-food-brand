import type { SectionHeadingContent } from "@/lib/types";

type SectionHeadingProps = SectionHeadingContent & {
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`space-y-3 ${alignClass}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-spice">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold text-brand-charcoal sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-brand-charcoal/80">
          {description}
        </p>
      ) : null}
    </div>
  );
}
