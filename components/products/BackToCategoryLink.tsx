import type { Product } from "@/data/products";
import { backToCategoryLabel, backToMenuLabel } from "@/data/productPage";
import { categoryHref, categoryOf, productHref } from "@/lib/products";
import { SheetLink } from "@/components/transitions/SheetLink";
import { buttonClasses } from "@/components/ui/Button";

// "← Back to Dishes", a cream button on the dish page's band: returns to the shop filtered to
// the dish's own category. The dish page slides down off the menu and its photo flies back to
// its card (SheetLink), and the menu opens scrolled to that card.
export function BackToCategoryLink({ product }: { product: Product }) {
  const category = categoryOf(product);

  return (
    <SheetLink
      href={categoryHref(category)}
      direction="down"
      returnToCard={productHref(product)}
      className={buttonClasses("cream", "md", true)}
    >
      <span aria-hidden="true" className="mr-1.5">
        ←
      </span>
      {category ? backToCategoryLabel(category.label) : backToMenuLabel}
    </SheetLink>
  );
}
