import type { ReactNode } from "react";
import {
  productCategories,
  type Product,
  type ProductActions,
  type ProductCategory
} from "@/data/products";
import { allCategoriesLabel, categoryTabsLabel } from "@/data/shop";
import { categoryHref, splitSignature } from "@/lib/products";
import { categoryStyles } from "@/components/products/categoryStyles";
import { ProductCard } from "@/components/products/ProductCard";
import type { MenuTab } from "@/components/shop/CategoryTabs";
import { MenuFilter } from "@/components/shop/MenuFilter";
import { ShopMenuFilter } from "@/components/shop/ShopMenuFilter";

// h2 when cards sit directly under the page h1 (shop), h3 under a section h2 (homepage).
export type ProductHeadingLevel = "h2" | "h3";

type ProductGridProps = {
  products: Product[];
  headingLevel: ProductHeadingLevel;
  // Action text per card type; every card links to its dish page.
  actions: ProductActions;
  // shop: the tabs are links and the address bar follows them. home: they filter in place.
  mode: "shop" | "home";
  activeCategory?: ProductCategory | null;
  empty?: ReactNode;
  className?: string;
};

const tabs: MenuTab[] = [
  {
    value: null,
    slug: null,
    label: allCategoriesLabel,
    href: categoryHref(null),
    fill: "bg-brand-charcoal"
  },
  ...productCategories.map((category) => ({
    value: category.value,
    slug: category.slug,
    label: category.label,
    href: categoryHref(category),
    fill: categoryStyles[category.value].fill
  }))
];

// The menu: category tabs over a grid of dish cards, signature dishes first. Shared by the
// homepage and the shop. The cards render here, on the server; MenuFilter only shows and
// hides them.
export function ProductGrid({
  products,
  headingLevel,
  actions,
  mode,
  activeCategory = null,
  empty,
  className
}: ProductGridProps) {
  const { signature, regular } = splitSignature(products);
  const items = [...signature, ...regular].map((product) => ({
    id: product.id,
    category: product.category,
    card: (
      <ProductCard
        product={product}
        headingLevel={headingLevel}
        actionLabel={product.isSignature ? actions.signature : actions.card}
      />
    )
  }));
  const shared = {
    items,
    tabs,
    tabsLabel: categoryTabsLabel,
    initial: activeCategory,
    empty,
    className
  };

  return mode === "shop" ? (
    <ShopMenuFilter {...shared} tabsAs="links" />
  ) : (
    <MenuFilter {...shared} tabsAs="buttons" />
  );
}
