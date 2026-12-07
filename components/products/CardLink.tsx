import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { productHref } from "@/lib/products";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { SheetLink } from "@/components/transitions/SheetLink";
import { buttonClasses } from "@/components/ui/Button";

// Owner pick: the whole card opens the dish page, and it also shows a button.
// The dish name is the one real link (one Tab stop); its ::after stretches over the card
// (which must be `relative`), so a click anywhere opens the page and keyboard focus draws a
// ring around the whole card. A click pops the card forward and slides the dish page up
// (SheetLink, owner pick 2B).

type CardTitleLinkProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  // The visible button text, added to the link's name ("Tres Leches Cake, View details") so voice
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
    <Heading className={cn("font-semibold text-brand-charcoal", className)}>
      <SheetLink
        href={productHref(product)}
        direction="up"
        aria-label={`${product.name}, ${actionLabel}`}
        className={cn(
          // While pressed, the card slides 6px right and up to 10px down (out of its hover lift); the
          // click area stretches back over where it sat (plus the 3px outline), or a click released
          // near the top or left edge would land outside the link and do nothing.
          "[-webkit-tap-highlight-color:transparent] after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:z-20 focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4 motion-safe:group-active:after:-left-[9px] motion-safe:group-active:after:-top-[13px]",
          categoryStyles[product.category].focusRing
        )}
      >
        {product.name}
      </SheetLink>
    </Heading>
  );
}

type CardButtonCueProps = {
  label: string;
  className?: string;
};

// Looks like a button and tells phone users what a tap does. Hidden from screen readers:
// the link above already carries this text in its name. A flat charcoal pill: the card around
// it already has the stall outline and shadow, and it darkens when the card is hovered.
export function CardButtonCue({ label, className }: CardButtonCueProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(buttonClasses("primary"), "shadow-none group-hover:bg-brand-spice", className)}
    >
      {label}
    </span>
  );
}
