import type { ProductOption } from "@/data/products";
import { optionNote } from "@/data/productPage";
import { cn } from "@/lib/cn";
import { formatChoices } from "@/lib/products";

type ProductOptionNoteProps = {
  option: ProductOption;
  className?: string;
};

// Owner pick: a plain line listing the choices (e.g. the biryani's meat). They become
// real buttons when the cart arrives (Phase 4).
export function ProductOptionNote({ option, className }: ProductOptionNoteProps) {
  return (
    // A labelled region rather than a heading: the label is a small eyebrow, not a section
    // title, so it keeps the body font.
    <section
      aria-label={option.label}
      className={cn(
        "max-w-prose rounded-xl border border-brand-sand bg-white px-5 py-4",
        className
      )}
    >
      <p
        aria-hidden="true"
        className="font-heading text-sm font-semibold uppercase tracking-[0.1em] text-brand-spice"
      >
        {option.label}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-brand-charcoal/85">
        {optionNote(formatChoices(option.choices))}
      </p>
    </section>
  );
}
