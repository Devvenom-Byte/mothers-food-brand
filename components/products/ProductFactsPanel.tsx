import type { Product } from "@/data/products";
import { factsHeading, orderingNote } from "@/data/productPage";
import { cn } from "@/lib/cn";
import { categoryStyles } from "@/components/products/categoryStyles";
import { ProductDetails } from "@/components/products/ProductDetails";

// Owner pick: serving size, price and notice in a soft panel in the dish's category colour,
// with "Ordering opens soon" until the cart exists (Phase 4).
export function ProductFactsPanel({ product }: { product: Product }) {
  return (
    <div className={cn("rounded-2xl border p-6", categoryStyles[product.category].panel)}>
      {/* Hidden heading so screen-reader users can jump to the facts like any other section. */}
      <h2 className="sr-only">{factsHeading}</h2>
      <ProductDetails product={product} includeAllergens={false} className="space-y-3 text-base" />
      <div className="mt-5 border-t border-brand-charcoal/10 pt-5">
        <p className="font-semibold text-brand-charcoal">{orderingNote.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-brand-charcoal/80">{orderingNote.body}</p>
      </div>
    </div>
  );
}
