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
  // Signature dishes come first on the menu, with a "Signature Dish" sticker on their card.
  isSignature?: boolean;
  option?: ProductOption;
  // The painted picture shown in place of a photo, while a dish has none.
  drawing: DishDrawingName;
  // The dish photo, or null to show the drawing. Stock photos (owner's call, 2026-12-07)
  // are `illustrative` and labelled so, until Mum's own photos replace them. Stock shots must
  // not show ingredients the dish may not have, such as nuts or cheese, while allergens are
  // unconfirmed.
  photo: ProductPhoto | null;
};

export type DishDrawingName = "biryani" | "pakora" | "tresLeches" | "brownie";

export type ProductPhoto = {
  // A file in public/images/dishes, credited in data/imageCredits.ts (a unit test checks).
  src: `/images/dishes/${string}`;
  // What the photo shows. A stock photo's alt gets "Illustrative photo: " in front.
  alt: string;
  illustrative: boolean;
};

// Written under every stock photo, so nobody mistakes it for Mum's own dish.
export const illustrativePhotoLabel = "Illustrative photo";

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

// No eyebrow: theme H's headings stand alone (owner pick, 2026-12-08).
export const featuredProductsHeading: SectionHeadingContent = {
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
    drawing: "biryani",
    photo: {
      src: "/images/dishes/chicken-biryani.jpg",
      alt: "A plate of chicken biryani with fried onions, mint and cucumber",
      illustrative: true
    },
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
    allergens: null,
    drawing: "biryani",
    photo: {
      src: "/images/dishes/sindhi-chicken-biryani.jpg",
      alt: "A plate of chicken biryani with fried onions and mint",
      illustrative: true
    }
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
    allergens: null,
    drawing: "pakora",
    photo: {
      src: "/images/dishes/mixed-pakora-box.jpg",
      alt: "Golden, crispy pakora with herbs",
      illustrative: true
    }
  },
  {
    id: "tres-leches-cake",
    name: "Tres Leches Cake",
    description: "Soft and moist milk-based cake with a comforting sweetness and light crumb.",
    servingSize: "8-inch tray, serves 8–10",
    price: "£__",
    leadTime: "24–48 hours",
    category: "Sweet",
    allergens: null,
    drawing: "tresLeches",
    photo: {
      src: "/images/dishes/tres-leches-cake.jpg",
      alt: "A slice of tres leches cake with raspberries",
      illustrative: true
    }
  },
  {
    id: "chocolate-brownie-box",
    name: "Chocolate Brownie Box",
    description: "Fudgy homemade brownies with deep cocoa flavour and a soft, rich centre.",
    servingSize: "6 pieces",
    price: "£__",
    leadTime: "24 hours",
    category: "Sweet",
    allergens: null,
    drawing: "brownie",
    photo: {
      src: "/images/dishes/chocolate-brownie.jpg",
      alt: "A square of fudgy chocolate brownie on a white plate",
      illustrative: true
    }
  }
];

// Card button text on the homepage ("Order Now" kept by the owner, 2026-11-08).
export const featuredProductActions: ProductActions = {
  card: "View Product",
  signature: "Order Now"
};
