import type { Product } from "@/data/products";
import { categoryStyles } from "@/components/products/categoryStyles";
import { ProductDetails } from "@/components/products/ProductDetails";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const styles = categoryStyles[product.category];

  return (
    <article className="flex h-full flex-col rounded-2xl border border-brand-sand bg-white p-6 shadow-soft">
      <Pill variant={styles.pill} className="mb-4">
        {product.category}
      </Pill>
      <h3 className="text-xl font-semibold text-brand-charcoal">{product.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/80">{product.description}</p>
      <ProductDetails product={product} className="mt-5" />
      {/* TODO (Phase 3): link to the product detail page, e.g. /shop/[slug]. */}
      {/* mt-auto pins the button to the card's bottom so buttons line up across a row. */}
      <div className="mt-auto pt-6">
        <Button href="/shop" variant={styles.button} className="w-full">
          View Product
        </Button>
      </div>
    </article>
  );
}
