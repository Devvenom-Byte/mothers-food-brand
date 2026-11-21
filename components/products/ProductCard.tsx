import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { cardHoverArea, cardHoverLift } from "@/components/products/cardHover";
import { CardButtonCue, CardTitleLink } from "@/components/products/CardLink";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { Pill } from "@/components/ui/Pill";

type ProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  actionLabel: string;
};

// The whole card links to the dish page (see CardLink).
export function ProductCard({ product, headingLevel, actionLabel }: ProductCardProps) {
  const styles = categoryStyles[product.category];

  return (
    <div className={cardHoverArea}>
      <article
        className={cn(
          "relative flex h-full flex-col rounded-2xl border border-brand-sand bg-white p-6 shadow-soft",
          cardHoverLift,
          styles.hoverTint
        )}
      >
        <Pill variant={styles.pill} className="mb-4">
          {product.category}
        </Pill>
        <CardTitleLink
          product={product}
          headingLevel={headingLevel}
          actionLabel={actionLabel}
          className="text-xl"
        />
        {/* flex-1 lets the description absorb spare height, so the details and button
          line up across a row whatever the description's length. */}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-charcoal/80">
          {product.description}
        </p>
        <ProductDetails product={product} className="mt-5" />
        <CardButtonCue product={product} label={actionLabel} className="mt-6 w-full" />
      </article>
    </div>
  );
}
