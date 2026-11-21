import type { ProductAllergen } from "@/data/allergens";
import type { SectionHeadingContent } from "@/lib/types";

// A choice the customer makes for a dish, e.g. the biryani's meat. Picked in the cart
// from Phase 4; until then the dish page lists the choices.
export type ProductOption = {
  label: string;
  choices: [string, ...string[]];
};

export type Product = {
  id: string;
  name: string;
  description: string;
  servingSize: string;
  price: string;
  leadTime: string;
  category: ProductCategory;
  // null until the owner confirms them; an empty list means none of the 14 (owner-confirmed only).
  allergens: ProductAllergen[] | null;
  // Signature dishes get the full-width highlight card.
  isSignature?: boolean;
  option?: ProductOption;
};

export type ProductCategory = "Savoury" | "Sweet";

// Button text on each card type. The whole card links to the dish page (owner pick).
export type ProductActions = { card: string; signature: string };

// Badge on dishes flagged isSignature.
export const signatureDishLabel = "Signature Dish";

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
    isSignature: true,
    // TODO (owner): does the price differ by meat?
    option: { label: "Choose your meat", choices: ["chicken", "lamb", "beef"] }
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

// Card button text on the homepage ("Order Now" kept by the owner, 2026-11-08).
export const featuredProductActions: ProductActions = {
  card: "View Product",
  signature: "Order Now"
};
