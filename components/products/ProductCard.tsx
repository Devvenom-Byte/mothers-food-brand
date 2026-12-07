import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { CardDishArt } from "@/components/products/CardDishArt";
import {
  cardBand,
  cardFrame,
  cardHoverArea,
  cardHoverLift,
  cardPress
} from "@/components/products/cardHover";
import { CardButtonCue, CardTitleLink } from "@/components/products/CardLink";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductPills } from "@/components/products/ProductPills";

type ProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  actionLabel: string;
};

// The whole card links to the dish page (see CardLink). The top band takes the category colour
// and carries the dish's polaroid or painted sticker.
export function ProductCard({ product, headingLevel, actionLabel }: ProductCardProps) {
  return (
    <div className={cardHoverArea}>
      <article
        data-sheet-card
        className={cn("flex h-full flex-col", cardFrame, cardHoverLift, cardPress)}
      >
        <div
          className={cn(
            // Same height in two-column rows, so bands with a polaroid line up with bands with a
            // drawing (160px fits the polaroid and a two-line name).
            "flex items-start gap-3 px-6 pb-5 pt-6 md:min-h-40",
            cardBand,
            categoryStyles[product.category].band
          )}
        >
          <div className="min-w-0 flex-1">
            <ProductPills product={product} />
            <CardTitleLink
              product={product}
              headingLevel={headingLevel}
              actionLabel={actionLabel}
              className="mt-3 text-2xl text-white"
            />
          </div>
          {/* Pokes up out of the band, like a photo pinned to the stall. */}
          <CardDishArt product={product} className="-mr-2 -mt-9" />
        </div>
        {/* flex-1 lets the description absorb spare height, so the details and button
          line up across a row whatever the description's length. */}
        <div className="flex flex-1 flex-col p-6">
          <p className="flex-1 text-base leading-relaxed text-brand-charcoal/85">
            {product.description}
          </p>
          <ProductDetails product={product} className="mt-5" />
          <CardButtonCue label={actionLabel} className="mt-6 w-full" />
        </div>
      </article>
    </div>
  );
}
