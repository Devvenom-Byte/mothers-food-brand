import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { cardBand, cardFrame, cardHoverArea, cardHoverLift } from "@/components/products/cardHover";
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

// The whole card links to the dish page (see CardLink). The top band takes the category colour.
export function ProductCard({ product, headingLevel, actionLabel }: ProductCardProps) {
  return (
    <div className={cardHoverArea}>
      <article className={cn("flex h-full flex-col", cardFrame, cardHoverLift)}>
        <div className={cn("px-6 pb-5 pt-6", cardBand, categoryStyles[product.category].band)}>
          <ProductPills product={product} />
          <CardTitleLink
            product={product}
            headingLevel={headingLevel}
            actionLabel={actionLabel}
            className="mt-3 text-2xl text-white"
          />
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
