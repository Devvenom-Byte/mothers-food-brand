import type { Product } from "@/data/products";
import type { LinkItem } from "@/lib/types";
import { cn } from "@/lib/cn";
import { cardHoverArea, cardHoverLift } from "@/components/products/cardHover";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";

type ProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  action?: LinkItem;
};

export function ProductCard({ product, headingLevel: Heading, action }: ProductCardProps) {
  const styles = categoryStyles[product.category];

  return (
    <div className={cardHoverArea}>
      <article
        className={cn(
          "flex h-full flex-col rounded-2xl border border-brand-sand bg-white p-6 shadow-soft",
          cardHoverLift,
          styles.hoverTint
        )}
      >
        <Pill variant={styles.pill} className="mb-4">
          {product.category}
        </Pill>
        <Heading className="text-xl font-semibold text-brand-charcoal">{product.name}</Heading>
        {/* flex-1 lets the description absorb spare height, so the details (and any button)
          line up across a row whatever the description's length. */}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-charcoal/80">
          {product.description}
        </p>
        <ProductDetails product={product} className="mt-5" />
        {action && (
          <div className="pt-6">
            <Button href={action.href} variant={styles.button} className="w-full">
              {action.label}
            </Button>
          </div>
        )}
      </article>
    </div>
  );
}
