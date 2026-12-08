import type { Product } from "@/data/products";
import { factsHeading } from "@/data/productPage";
import { Panel } from "@/components/ui/Panel";
import { ProductDetails } from "@/components/products/ProductDetails";

// Serving size, price and notice, in a stall panel on the dish page.
export function ProductFactsPanel({ product }: { product: Product }) {
  return (
    <Panel>
      <h2 className="text-[1.375rem] font-extrabold tracking-[-0.02em]">{factsHeading}</h2>
      <ProductDetails product={product} includeAllergens={false} className="mt-3" />
    </Panel>
  );
}
