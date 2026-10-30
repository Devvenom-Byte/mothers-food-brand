import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";

type ProductDetailsProps = {
  product: Product;
  className?: string;
};

export function ProductDetails({ product, className }: ProductDetailsProps) {
  const rows = [
    { term: "Serves", value: product.servingSize },
    { term: "Price", value: product.price },
    { term: "Lead time", value: product.leadTime }
  ];

  return (
    <dl className={cn("space-y-2 text-sm text-brand-charcoal/85", className)}>
      {rows.map((row) => (
        <div key={row.term} className="flex justify-between gap-4">
          <dt className="font-medium">{row.term}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
