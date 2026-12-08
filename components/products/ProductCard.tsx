import { signatureDishLabel, type Product } from "@/data/products";
import { cn } from "@/lib/cn";
import {
  cardFrame,
  cardHoverArea,
  cardHoverLift,
  cardPress
} from "@/components/products/cardHover";
import { CardActionCue, CardTitleLink } from "@/components/products/CardLink";
import { categoryStyles } from "@/components/products/categoryStyles";
import { DishPhoto } from "@/components/products/DishPhoto";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductPills } from "@/components/products/ProductPills";
import { Sticker } from "@/components/ui/Sticker";

type ProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  actionLabel: string;
};

// A dish card in its category colour (theme H, owner pick 2026-12-08): the photo, the name,
// category and size, and "View details →". A signature dish gets a tilted "Signature Dish"
// sticker on its corner. The whole card links to the dish page (see CardLink); its full
// details, price and allergens are one tap away there.
export function ProductCard({ product, headingLevel, actionLabel }: ProductCardProps) {
  return (
    <div className={cardHoverArea}>
      <article
        data-sheet-card
        className={cn(cardFrame, categoryStyles[product.category].fill, cardHoverLift, cardPress)}
      >
        <DishPhoto
          product={product}
          variant="card"
          sizes="(min-width: 1180px) 360px, (min-width: 700px) 45vw, 90vw"
        />
        <CardTitleLink
          product={product}
          headingLevel={headingLevel}
          actionLabel={actionLabel}
          className="text-[1.6875rem] leading-none"
        />
        <ProductPills product={product} showSignature={false} />
        <CardActionCue label={actionLabel} />
        {/* pointer-events-none: clicks on the sticker fall through to the card's link. */}
        {product.isSignature && (
          <Sticker shape="tag" className="pointer-events-none absolute -right-2.5 -top-3.5 z-10">
            {signatureDishLabel}
          </Sticker>
        )}
      </article>
    </div>
  );
}
