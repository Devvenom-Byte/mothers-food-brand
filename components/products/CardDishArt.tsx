import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { DishDrawing } from "@/components/illustrations/DishDrawing";
import { Polaroid } from "@/components/products/Polaroid";

type CardDishArtProps = {
  product: Product;
  className?: string;
};

// The picture poking out of a card's coloured band (owner pick 1A, 2026-12-07): a taped
// polaroid when the dish has a photo, otherwise its painted sticker. Decorative, and
// pointer-events-none so a click on it still opens the dish page through the card's link.
export function CardDishArt({ product, className }: CardDishArtProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none shrink-0", className)}>
      {product.photo ? (
        <Polaroid product={product} size="sm" decorative imageSizes="128px" className="rotate-3" />
      ) : (
        <DishDrawing
          drawing={product.drawing}
          className="h-24 w-28 drop-shadow-[3px_3px_0_theme(colors.brand.charcoal)]"
        />
      )}
    </div>
  );
}
