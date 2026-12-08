import { signatureDishLabel, type Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { categoryLabel } from "@/lib/products";
import { Pill } from "@/components/ui/Pill";

type ProductPillsProps = {
  product: Product;
  // Cards show a "Signature Dish" sticker instead, so they turn the pill off.
  showSignature?: boolean;
  className?: string;
};

// The "Signature Dish" badge (when flagged), the category and the size, in a row, on the
// card or dish page's category colour.
export function ProductPills({ product, showSignature = true, className }: ProductPillsProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {showSignature && product.isSignature && (
        <Pill variant="highlight">{signatureDishLabel}</Pill>
      )}
      <Pill variant="onColour">{categoryLabel(product)}</Pill>
      <Pill variant="onColour">{product.servingSize}</Pill>
    </div>
  );
}
