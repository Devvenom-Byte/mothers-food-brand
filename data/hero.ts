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
  // A photo in public/images, or null for the drawn sunset (sun and palm silhouettes).
  backgroundImage: string | null;
};

export const heroContent: HeroContent = {
  headline: "This is true taste...the taste of home",
  subtext:
    "Freshly made Mauritian and Pakistani dishes and cakes, crafted to order for your family.",
  // Slugs match productCategories in data/products.ts.
  primaryCta: { label: "Shop Sweets", href: "/shop?category=sweet", category: "Sweet" },
  secondaryCta: { label: "Shop Dishes", href: "/shop?category=savoury", category: "Savoury" },
  // Sunset through palm fronds (owner's pick, 2026-11-03). Credited in data/imageCredits.ts.
  // TODO (owner): longer term, a photo of Mum's own cooking could replace this.
  backgroundImage: "/images/hero-sunset-palms.jpg"
};
