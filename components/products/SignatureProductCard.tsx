import { signatureDishLabel, type Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { CardDishArt } from "@/components/products/CardDishArt";
import {
  cardFrame,
  cardHoverArea,
  cardHoverLift,
  cardPress
} from "@/components/products/cardHover";
import { CardActionCue, CardTitleLink } from "@/components/products/CardLink";
import { categoryStyles } from "@/components/products/categoryStyles";
import type { ProductHeadingLevel } from "@/components/products/ProductGrid";
import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductPills } from "@/components/products/ProductPills";
import { Sticker } from "@/components/ui/Sticker";

type SignatureProductCardProps = {
  product: Product;
  headingLevel: ProductHeadingLevel;
  actionLabel: string;
};

// Full-width highlight card for products flagged isSignature, with a "Signature Dish" sticker
// on its corner in place of the pill. The whole card links to the dish page (see CardLink).
export function SignatureProductCard({
  product,
  headingLevel,
  actionLabel
}: SignatureProductCardProps) {
  return (
    <div className={cardHoverArea}>
      <article
        data-sheet-card
        className={cn(cardFrame, "bg-brand-saffron", cardHoverLift, cardPress)}
      >
        {/* pointer-events-none: clicks on the sticker fall through to the card's link. */}
        <Sticker shape="tag" className="pointer-events-none absolute -top-4 right-6 z-10">
          {signatureDishLabel}
        </Sticker>
        <div
          className={cn(
            "flex items-start gap-4 px-8 pb-6 pt-8 sm:items-center",
            "rounded-t-[13px] border-b-stall border-brand-charcoal",
            categoryStyles[product.category].fill
          )}
        >
          <div className="min-w-0 flex-1">
            <ProductPills product={product} showSignature={false} />
            <CardTitleLink
              product={product}
              headingLevel={headingLevel}
              actionLabel={actionLabel}
              className="mt-3 text-2xl text-white sm:text-4xl"
            />
          </div>
          {/* Sits left of the "Signature Dish" sticker on wider screens, and below it on
              phones, so the sticker never covers its tape. */}
          <CardDishArt product={product} className="-mr-3 mt-2 sm:mr-32 sm:mt-0" />
        </div>
        <div className="grid gap-6 p-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <p className="max-w-prose text-base leading-relaxed text-brand-charcoal/85 sm:text-lg">
            {product.description}
          </p>
          <div>
            <ProductDetails product={product} />
            <CardActionCue label={actionLabel} />
          </div>
        </div>
      </article>
    </div>
  );
}
