import type { Product } from "@/data/products";
import { backToCategoryLabel, backToMenuLabel } from "@/data/productPage";
import { categoryOf, productHref } from "@/lib/products";
import { SheetLink } from "@/components/transitions/SheetLink";

// "← Back to Dishes": returns to the shop filtered to the dish's own category.
// The dish page slides down off the menu (SheetLink, owner pick 2B), which opens scrolled to
// this dish's card.
// py-3 -my-3 gives a 44px tap target without adding visible space.
export function BackToCategoryLink({ product }: { product: Product }) {
  const category = categoryOf(product);
  const href = category ? `/shop?category=${category.slug}` : "/shop";

  return (
    <SheetLink
      href={href}
      direction="down"
      returnToCard={productHref(product)}
      className="-my-3 inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-brand-lagoon underline underline-offset-4 hover:text-brand-lagoon-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal"
    >
      <span aria-hidden="true">←</span>
      {category ? backToCategoryLabel(category.label) : backToMenuLabel}
    </SheetLink>
  );
}
