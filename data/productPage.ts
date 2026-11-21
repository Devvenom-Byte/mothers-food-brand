import type { MessageContent } from "@/lib/types";

// Copy for the dish pages (/shop/[slug]). Owner picks (2026-11-08): text-led layout with a
// tinted facts panel, a plain line for the meat choice, "Ordering opens soon" until the cart
// exists (Phase 4), and the allergen wording below.

// Labels for a dish's key facts, shared by the cards and the dish pages.
export const productFactLabels = {
  // "Size" fits every dish ("Family tray, serves 4–6", "6 pieces"); owner pick 2026-11-21.
  servingSize: "Size",
  price: "Price",
  leadTime: "Order ahead",
  allergens: "Allergens"
};

// Screen-reader heading for the facts panel.
export const factsHeading = "Key facts";

export const backToCategoryLabel = (categoryLabel: string) => `Back to ${categoryLabel}`;
// Used if a dish's category has no shop tab.
export const backToMenuLabel = "Back to the menu";

// Until the cart exists (Phase 4). No button: there's no contact route yet.
export const orderingNote = {
  title: "Ordering opens soon",
  body: "Collection or local delivery, cooked to order in our home kitchen."
};

// Shown under a dish's option (e.g. the biryani's meat), until it can be picked in the cart.
export const optionNote = (choices: string) =>
  `Made with ${choices}. Tell us which when you order.`;

export const allergenSection = {
  title: "Allergens",
  // TODO (owner): once allergens are confirmed, name the allergens used in the kitchen and
  // add the contact route for allergy questions (food-info skill).
  pending:
    "We're confirming the allergens in this dish. They'll be listed here before ordering opens.",
  confirmedIntro: "This dish contains:",
  kitchenStatement:
    "Everything is cooked in one home kitchen. Please tell us about any allergy when you order."
};

// Page title and search description for a dish; the layout appends the brand to the title.
export const productMetaTitle = (name: string) => `Homemade ${name}`;
export const productMetaDescription = (name: string, servingSize: string, leadTime: string) =>
  `${name}, ${servingSize.toLowerCase()}. Cooked to order in our home kitchen for collection or local delivery. Order ${leadTime} ahead.`;

export const productNotFound: MessageContent = {
  title: "We couldn't find that dish",
  body: "It may have left the menu, or the link has a typo.",
  cta: { label: "See the full menu", href: "/shop" }
};
