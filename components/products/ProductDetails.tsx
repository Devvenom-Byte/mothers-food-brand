import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { describeAllergens } from "@/lib/products";

type ProductDetailsProps = {
  product: Product;
  className?: string;
};

export function ProductDetails({ product, className }: ProductDetailsProps) {
  const rows = [
    { term: "Serves", value: product.servingSize },
    { term: "Price", value: product.price },
    { term: "Lead time", value: product.leadTime },
    { term: "Allergens", value: describeAllergens(product.allergens) }
  ];

  return (
    <dl className={cn("space-y-2 text-sm text-brand-charcoal/85", className)}>
      {rows.map((row) => (
        <div key={row.term} className="flex justify-between gap-4">
          <dt className="shrink-0 font-medium">{row.term}</dt>
          <dd className="text-right">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
