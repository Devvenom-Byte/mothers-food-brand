import { signatureDishLabel, type Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { categoryLabel } from "@/lib/products";
import { categoryStyles } from "@/components/products/categoryStyles";
import { Pill } from "@/components/ui/Pill";

type ProductPillsProps = {
  product: Product;
  // The Signature card shows a sticker instead, so it turns the pill off.
  showSignature?: boolean;
  className?: string;
};

// The "Signature Dish" badge (when flagged) and the category label, in a row.
export function ProductPills({ product, showSignature = true, className }: ProductPillsProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {showSignature && product.isSignature && (
        <Pill variant="highlight">{signatureDishLabel}</Pill>
      )}
      <Pill variant={categoryStyles[product.category].pill}>{categoryLabel(product)}</Pill>
    </div>
  );
}
