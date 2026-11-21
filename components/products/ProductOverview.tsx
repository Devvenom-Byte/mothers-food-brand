import type { Product } from "@/data/products";
import { ProductOptionNote } from "@/components/products/ProductOptionNote";
import { ProductPills } from "@/components/products/ProductPills";

// The text-led top of a dish page: labels, dish name (the page's h1), description and any
// option the customer chooses.
export function ProductOverview({ product }: { product: Product }) {
  return (
    <div>
      <ProductPills product={product} className="mb-4" />
      <h1 className="text-4xl font-semibold text-brand-charcoal sm:text-5xl">{product.name}</h1>
      <p className="mt-4 max-w-prose text-base leading-relaxed text-brand-charcoal/80 sm:text-lg">
        {product.description}
      </p>
      {product.option && <ProductOptionNote option={product.option} className="mt-6" />}
    </div>
  );
}
