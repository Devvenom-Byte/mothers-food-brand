import type { ProductOption } from "@/data/products";
import { optionNote } from "@/data/productPage";
import { cn } from "@/lib/cn";
import { formatChoices } from "@/lib/products";

type ProductOptionNoteProps = {
  option: ProductOption;
  className?: string;
};

// Owner pick: a plain line listing the choices (e.g. the biryani's meat). They become
// real buttons when the cart arrives (Phase 4). A small cream note on the dish page's band.
export function ProductOptionNote({ option, className }: ProductOptionNoteProps) {
  return (
    // A labelled region rather than a heading: the label is a small eyebrow, not a section
    // title.
    <section
      aria-label={option.label}
      className={cn(
        "max-w-prose rounded-2xl border-stall border-brand-charcoal bg-brand-cream px-5 py-4 text-brand-charcoal shadow-stamp-sm",
        className
      )}
    >
      <p aria-hidden="true" className="text-sm font-extrabold uppercase tracking-[0.08em]">
        {option.label}
      </p>
      <p className="mt-1 text-base leading-relaxed text-brand-charcoal/85">
        {optionNote(formatChoices(option.choices))}
      </p>
    </section>
  );
}
