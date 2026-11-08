import type { Allergen } from "@/data/allergens";
import type { LinkItem, SectionHeadingContent } from "@/lib/types";

export type Product = {
  id: string;
  name: string;
  description: string;
  servingSize: string;
  price: string;
  leadTime: string;
  category: ProductCategory;
  // null until the owner confirms them; an empty list means none of the 14 (owner-confirmed only).
  allergens: Allergen[] | null;
  // Signature dishes get the full-width highlight card.
  isSignature?: boolean;
};

export type ProductCategory = "Savoury" | "Sweet";

// Button shown on each card type; omit for cards with no action yet.
export type ProductActions = { card: LinkItem; signature: LinkItem };

// Shop filters. `slug` is the URL value (/shop?category=...), `label` the tab text —
// matching the hero's "Shop Dishes" / "Shop Sweets" — and `value` the Product.category.
export const productCategories: { slug: string; label: string; value: ProductCategory }[] = [
  { slug: "savoury", label: "Dishes", value: "Savoury" },
  { slug: "sweet", label: "Sweets", value: "Sweet" }
];

export const featuredProductsHeading: SectionHeadingContent = {
  eyebrow: "Featured Products",
  title: "Our launch menu favourites",
  description:
    "Start with our top homemade dishes and sweets, crafted for family meals and sharing."
};

// TODO (owner): confirm each dish's allergens and price before launch (food-info skill).
export const products: Product[] = [
  {
    id: "mauritian-biryani",
    name: "Mauritian Biryani",
    description:
      "A fragrant, slow-cooked biryani rooted in Mauritian tradition. Layered basmati rice with your choice of tender spiced chicken, lamb or beef.",
    category: "Savoury",
    allergens: null,
    servingSize: "Family tray, serves 4–6",
    price: "£__",
    leadTime: "24 hours",
    isSignature: true
  },
  {
    id: "sindhi-chicken-biryani",
    name: "Sindhi Chicken Biryani",
    description:
      "Fragrant basmati rice, spiced chicken, and potatoes in a rich Sindhi-style masala.",
    servingSize: "Family tray, serves 4–5",
    price: "£__",
    leadTime: "24 hours",
    category: "Savoury",
    allergens: null
  },
  {
    id: "mixed-pakora-box",
    name: "Mixed Pakora Box",
    description:
      "Aubergine, chicken wings and classic pakora in one crispy sharing box with bold flavour.",
    servingSize: "Sharing box, serves 3–4",
    price: "£__",
    leadTime: "12–24 hours",
    category: "Savoury",
    allergens: null
  },
  {
    id: "milk-cake",
    name: "Milk Cake",
    description: "Soft and moist milk-based cake with a comforting sweetness and light crumb.",
    servingSize: "8-inch tray, serves 8–10",
    price: "£__",
    leadTime: "24–48 hours",
    category: "Sweet",
    allergens: null
  },
  {
    id: "chocolate-brownie-box",
    name: "Chocolate Brownie Box",
    description: "Fudgy homemade brownies with deep cocoa flavour and a soft, rich centre.",
    servingSize: "Box of 6 pieces",
    price: "£__",
    leadTime: "24 hours",
    category: "Sweet",
    allergens: null
  }
];

// Card buttons on the homepage. The shop shows none until product pages exist (M3).
// TODO (Phase 3): point these at the product detail pages.
export const featuredProductActions: ProductActions = {
  card: { label: "View Product", href: "/shop" },
  signature: { label: "Order Now", href: "/shop" }
};
