import type { Product } from "@/data/products";
import { categoryStyles } from "@/components/products/categoryStyles";
import { ProductDetails } from "@/components/products/ProductDetails";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";

type SignatureProductCardProps = {
  product: Product;
};

// Full-width highlight card for products flagged isSignature.
export function SignatureProductCard({ product }: SignatureProductCardProps) {
  const styles = categoryStyles[product.category];

  return (
    <article className="rounded-2xl border border-l-4 border-brand-sand border-l-brand-turmeric bg-brand-saffron p-8 shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <Pill variant="highlight">Signature Dish</Pill>
        <Pill variant={styles.pill}>{product.category}</Pill>
      </div>
      <h3 className="text-3xl font-semibold text-brand-charcoal">{product.name}</h3>
      <p className="mt-3 max-w-prose text-base leading-relaxed text-brand-charcoal/80">
        {product.description}
      </p>
      {/* Capped width so labels and values stay close on wide screens. */}
      <ProductDetails product={product} className="mt-6 max-w-md" />
      {/* TODO (Phase 3): link to the product detail page, e.g. /shop/[slug]. */}
      <div className="mt-8">
        <Button href="/shop" variant={styles.button}>
          Order Now
        </Button>
      </div>
    </article>
  );
}
