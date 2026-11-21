import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { cardHoverArea, cardHoverLift } from "@/components/products/cardHover";
import { CardButtonCue, CardTitleLink } from "@/components/products/CardLink";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductPills } from "@/components/products/ProductPills";

type SignatureProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  actionLabel: string;
};

// Full-width highlight card for products flagged isSignature. The whole card links to the
// dish page (see CardLink).
export function SignatureProductCard({
  product,
  headingLevel,
  actionLabel
}: SignatureProductCardProps) {
  return (
    // Lift only, no edge tint: a hover border colour would also repaint the turmeric edge.
    <div className={cardHoverArea}>
      <article
        className={cn(
          "relative rounded-2xl border border-l-4 border-brand-sand border-l-brand-turmeric bg-brand-saffron p-8 shadow-soft",
          cardHoverLift
        )}
      >
        <ProductPills product={product} className="mb-4" />
        <CardTitleLink
          product={product}
          headingLevel={headingLevel}
          actionLabel={actionLabel}
          className="text-3xl"
        />
        <p className="mt-3 max-w-prose text-base leading-relaxed text-brand-charcoal/80">
          {product.description}
        </p>
        {/* Capped width so labels and values stay close on wide screens. */}
        <ProductDetails product={product} className="mt-6 max-w-md" />
        <CardButtonCue product={product} label={actionLabel} className="mt-8" />
      </article>
    </div>
  );
}
