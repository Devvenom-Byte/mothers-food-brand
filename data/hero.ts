import type { ProductCategory } from "@/data/products";
import type { LinkItem } from "@/lib/types";

// A hero button that opens one shop category; `category` sets its colour.
export type CategoryCta = LinkItem & { category: ProductCategory };

export type HeroContent = {
  // "..." splits the headline into two lines (two visual beats).
  headline: string;
  subtext: string;
  primaryCta: CategoryCta;
  secondaryCta: CategoryCta;
  // null until a real photo exists — the sky gradient and palms show instead.
  backgroundImage: string | null;
};

export const heroContent: HeroContent = {
  headline: "This is true taste...the taste of home",
  subtext:
    "Freshly made Mauritian and Pakistani dishes and cakes, crafted to order for your family.",
  // Slugs match productCategories in data/products.ts.
  primaryCta: { label: "Shop Sweets", href: "/shop?category=sweet", category: "Sweet" },
  secondaryCta: { label: "Shop Dishes", href: "/shop?category=savoury", category: "Savoury" },
  // TODO (owner): add a warm family-meal photo (~1920x1080) to public/images/
  // and set its path here, e.g. "/images/hero.jpg".
  backgroundImage: null
};
