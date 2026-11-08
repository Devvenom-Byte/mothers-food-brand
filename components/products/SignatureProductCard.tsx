import type { Product } from "@/data/products";
import type { LinkItem } from "@/lib/types";
import { cn } from "@/lib/cn";
import { cardHoverArea, cardHoverLift } from "@/components/products/cardHover";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";

type SignatureProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  action?: LinkItem;
};

// Full-width highlight card for products flagged isSignature.
export function SignatureProductCard({
  product,
  headingLevel: Heading,
  action
}: SignatureProductCardProps) {
  const styles = categoryStyles[product.category];

  return (
    // Lift only, no edge tint: a hover border colour would also repaint the turmeric edge.
    <div className={cardHoverArea}>
      <article
        className={cn(
          "rounded-2xl border border-l-4 border-brand-sand border-l-brand-turmeric bg-brand-saffron p-8 shadow-soft",
          cardHoverLift
        )}
      >
        <div className="mb-4 flex items-center gap-3">
          <Pill variant="highlight">Signature Dish</Pill>
          <Pill variant={styles.pill}>{product.category}</Pill>
        </div>
        <Heading className="text-3xl font-semibold text-brand-charcoal">{product.name}</Heading>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-brand-charcoal/80">
          {product.description}
        </p>
        {/* Capped width so labels and values stay close on wide screens. */}
        <ProductDetails product={product} className="mt-6 max-w-md" />
        {action && (
          <div className="mt-8">
            <Button href={action.href} variant={styles.button}>
              {action.label}
            </Button>
          </div>
        )}
      </article>
    </div>
  );
}
