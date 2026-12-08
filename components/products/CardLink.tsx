import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { productHref } from "@/lib/products";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { SheetLink } from "@/components/transitions/SheetLink";

// Owner pick: the whole card opens the dish page.
// The dish name is the one real link (one Tab stop); its ::after stretches over the card
// (which must be `relative`), so a click anywhere opens the page and keyboard focus draws a
// ring around the whole card. A click pops the card forward, then its photo flies into the
// dish page as the page slides up (SheetLink, owner pick 2B and theme H motion).

type CardTitleLinkProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  // The visible action text, added to the link's name ("Tres Leches Cake, View details") so voice
  // control users can say what they see (WCAG 2.5.3, label in name).
  actionLabel: string;
  className?: string;
};

export function CardTitleLink({
  product,
  headingLevel: Heading,
  actionLabel,
  className
}: CardTitleLinkProps) {
  return (
    <Heading className={cn("font-extrabold tracking-[-0.03em]", className)}>
      <SheetLink
        href={productHref(product)}
        direction="up"
        aria-label={`${product.name}, ${actionLabel}`}
        // While pressed, the card slides 6px right and up to 10px down (out of its hover lift); the
        // click area stretches back over where it sat (plus the 3px outline), or a click released
        // near the top or left edge would land outside the link and do nothing.
        className="[-webkit-tap-highlight-color:transparent] after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:z-20 focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-charcoal motion-safe:group-active:after:-left-[9px] motion-safe:group-active:after:-top-[13px]"
      >
        {product.name}
      </SheetLink>
    </Heading>
  );
}

// "View details →": tells phone users what a tap does, and its arrow nudges forward on hover.
// Hidden from screen readers: the link above already carries this text in its name.
export function CardActionCue({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="mt-auto inline-flex items-center gap-1.5 self-start pt-1 font-extrabold"
    >
      {label}
      <span className="transition-transform duration-200 ease-smooth motion-safe:group-hover:translate-x-1">
        →
      </span>
    </span>
  );
}
