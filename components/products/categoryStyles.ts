import type { ProductCategory } from "@/data/products";
import type { ButtonVariant } from "@/components/ui/Button";

type CategoryStyle = {
  // The category's button on the chilli hero.
  heroButton: ButtonVariant;
  // The category colour: dish cards, the dish page's top band and the menu tab's sliding pill.
  // White text on it: chilli 6.5:1, cardamom 7.3:1.
  fill: `bg-brand-${string}`;
};

// Each category has its own colour (theme H, owner pick 2026-12-08): cardamom green for savoury
// dishes, chilli for sweets. Cards, dish pages, menu tabs and hero buttons read it from here, so
// a new category only needs one entry.
export const categoryStyles: Record<ProductCategory, CategoryStyle> = {
  Savoury: {
    // Cream beside the saffron "Shop Sweets", so the two buttons read as a pair.
    heroButton: "cream",
    fill: "bg-brand-cardamom"
  },
  Sweet: {
    heroButton: "saffron",
    fill: "bg-brand-chilli"
  }
};
