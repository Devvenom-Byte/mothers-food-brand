import type { Product } from "@/data/products";
import { ProductDetails } from "@/components/products/ProductDetails";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-brand-sand bg-white p-6 shadow-soft">
      <Pill className="mb-4">{product.category}</Pill>
      <h3 className="text-xl font-semibold text-brand-charcoal">{product.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/80">{product.description}</p>
      <ProductDetails product={product} className="mt-5" />
      {/* TODO (Phase 3): link to the product detail page, e.g. /shop/[slug]. */}
      <div className="mt-6">
        <Button href="/shop" variant="accent" className="w-full">
          View Product
        </Button>
      </div>
    </article>
  );
}
