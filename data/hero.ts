import type { ProductCategory } from "@/data/products";
import type { LinkItem } from "@/lib/types";

// A hero button that opens one shop category; `category` sets its colour.
export type CategoryCta = LinkItem & { category: ProductCategory };

export type HeroContent = {
  // "..." splits the headline into two beats, joined by an ellipsis; the line wraps naturally.
  headline: string;
  subtext: string;
  primaryCta: CategoryCta;
  secondaryCta: CategoryCta;
  // The round turmeric sticker beside the headline ("Market Stall" style, owner pick 2026-12-07).
  sticker: string;
};

export const heroContent: HeroContent = {
  headline: "This is true taste...the taste of home",
  subtext:
    "Freshly made Mauritian and Pakistani dishes and cakes, crafted to order for your family.",
  // Slugs match productCategories in data/products.ts.
  primaryCta: { label: "Shop Sweets", href: "/shop?category=sweet", category: "Sweet" },
  secondaryCta: { label: "Shop Dishes", href: "/shop?category=savoury", category: "Savoury" },
  sticker: "Cooked to order"
};
