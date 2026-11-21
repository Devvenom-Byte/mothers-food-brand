import type { Product, ProductActions } from "@/data/products";
import { splitSignature } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SignatureProductCard } from "@/components/products/SignatureProductCard";

// h2 when cards sit directly under the page h1 (shop), h3 under a section h2 (homepage).
export type ProductHeadingLevel = "h2" | "h3";

type ProductGridProps = {
  products: Product[];
  headingLevel: ProductHeadingLevel;
  // Button text per card type; every card links to its dish page.
  actions: ProductActions;
};

// Signature dishes as full-width cards first, then the rest in two columns.
// Shared by the homepage and the shop.
export function ProductGrid({ products, headingLevel, actions }: ProductGridProps) {
  const { signature, regular } = splitSignature(products);

  return (
    <div className="space-y-8">
      {signature.map((product) => (
        <SignatureProductCard
          key={product.id}
          product={product}
          headingLevel={headingLevel}
          actionLabel={actions.signature}
        />
      ))}
      {regular.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {regular.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              headingLevel={headingLevel}
              actionLabel={actions.card}
            />
          ))}
        </div>
      )}
    </div>
  );
}
