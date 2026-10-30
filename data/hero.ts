import type { LinkItem } from "@/lib/types";

export type HeroContent = {
  // "..." splits the headline into two lines (two visual beats).
  headline: string;
  subtext: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  // null until a real photo exists — the sky gradient and palms show instead.
  backgroundImage: string | null;
};

export const heroContent: HeroContent = {
  headline: "This is true taste...the taste of home",
  subtext:
    "Freshly made Mauritian and Pakistani dishes and cakes, crafted to order for your family.",
  // Category filtering arrives with the shop in Phase 3; until then both land on /shop.
  primaryCta: { label: "Shop Cakes", href: "/shop?category=cakes" },
  secondaryCta: { label: "Shop Dishes", href: "/shop?category=dishes" },
  // TODO (owner): add a warm family-meal photo (~1920x1080) to public/images/
  // and set its path here, e.g. "/images/hero.jpg".
  backgroundImage: null
};
