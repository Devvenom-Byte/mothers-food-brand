import Link from "next/link";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { productHref } from "@/lib/products";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { buttonClasses } from "@/components/ui/Button";

// Owner pick: the whole card opens the dish page, and it also shows a button.
// The dish name is the one real link (one Tab stop); its ::after stretches over the card
// (which must be `relative`), so a click anywhere opens the page and keyboard focus draws a
// ring around the whole card.

type CardTitleLinkProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  // The visible button text, added to the link's name ("Milk Cake, View details") so voice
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
      <Link
        href={productHref(product)}
        aria-label={`${product.name}, ${actionLabel}`}
        className={cn(
          "after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4",
          categoryStyles[product.category].focusRing
        )}
      >
        {product.name}
      </Link>
    </Heading>
  );
}

type CardButtonCueProps = {
  product: Product;
  label: string;
  className?: string;
};

// Looks like a button and tells phone users what a tap does. Hidden from screen readers:
// the link above already carries this text in its name.
export function CardButtonCue({ product, label, className }: CardButtonCueProps) {
  const styles = categoryStyles[product.category];

  return (
    <span
      aria-hidden="true"
      className={cn(buttonClasses(styles.button), styles.buttonHover, className)}
    >
      {label}
    </span>
  );
}
