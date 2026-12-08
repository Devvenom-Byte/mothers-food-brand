import type { ProductCategory } from "@/data/products";
import type { DecorativePhoto, LinkItem } from "@/lib/types";

// A hero button that opens one shop category; `category` sets its colour.
export type CategoryCta = LinkItem & { category: ProductCategory };

export type HeroContent = {
  // The peach chip above the headline.
  chip: string;
  // The h1 in two beats: a saffron lead-in, then the big headline in capitals, whose words
  // rise in one by one.
  kicker: string;
  headline: string;
  subtext: string;
  primaryCta: CategoryCta;
  secondaryCta: CategoryCta;
  // Wrapped round the spinning saffron badge on the dish photo (theme H, owner pick 2026-12-08).
  badge: string;
  // The arched dish photo beside the headline.
  photo: DecorativePhoto;
};

export const heroContent: HeroContent = {
  chip: "Mauritian & Pakistani home cooking",
  kicker: "This is true taste…",
  headline: "The taste of home.",
  subtext:
    "Freshly made Mauritian and Pakistani dishes and cakes, crafted to order for your family.",
  // Slugs match productCategories in data/products.ts.
  primaryCta: { label: "Shop Sweets", href: "/shop?category=sweet", category: "Sweet" },
  secondaryCta: { label: "Shop Dishes", href: "/shop?category=savoury", category: "Savoury" },
  badge: "Cooked to order",
  photo: { src: "/images/dishes/tres-leches-cake.jpg", illustrative: true }
};
