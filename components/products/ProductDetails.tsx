import type { Product } from "@/data/products";
import { productFactLabels } from "@/data/productPage";
import { cn } from "@/lib/cn";
import { describeAllergens } from "@/lib/products";

type ProductDetailsProps = {
  product: Product;
  // Dish pages give allergens their own section, so they leave them out here.
  includeAllergens?: boolean;
  className?: string;
};

// Label and value rows for a dish's key facts.
export function ProductDetails({
  product,
  includeAllergens = true,
  className
}: ProductDetailsProps) {
  const rows = [
    { term: productFactLabels.servingSize, value: product.servingSize },
    { term: productFactLabels.price, value: product.price },
    { term: productFactLabels.leadTime, value: product.leadTime },
    ...(includeAllergens
      ? [{ term: productFactLabels.allergens, value: describeAllergens(product.allergens) }]
      : [])
  ];

  return (
    <dl className={cn("space-y-2 text-sm text-brand-charcoal/85", className)}>
      {rows.map((row) => (
        <div key={row.term} className="flex justify-between gap-4">
          <dt className="shrink-0 font-medium">{row.term}</dt>
          <dd className="text-right text-brand-charcoal">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
