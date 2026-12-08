import type { Product } from "@/data/products";
import { ProductOptionNote } from "@/components/products/ProductOptionNote";
import { ProductPills } from "@/components/products/ProductPills";

// The words at the top of a dish page, on its category colour band (white text 6.5:1 or more):
// labels, the dish name (the page's h1), description and any option the customer chooses.
export function ProductOverview({ product }: { product: Product }) {
  return (
    <div>
      <ProductPills product={product} />
      <h1 className="mt-3 text-balance text-[clamp(2.375rem,5.4vw,3.875rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
        {product.name}
      </h1>
      <p className="mt-4 max-w-prose text-pretty text-lg leading-relaxed">{product.description}</p>
      {product.option && <ProductOptionNote option={product.option} className="mt-6" />}
    </div>
  );
}
