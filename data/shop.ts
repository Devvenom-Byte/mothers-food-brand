import type { ProductActions } from "@/data/products";
import type { MessageContent, SectionHeadingContent } from "@/lib/types";

// Card button text on the shop; the whole card links to the dish page.
export const shopCardActions: ProductActions = {
  card: "View details",
  signature: "View details"
};

export const shopMetaTitle = "Homemade Mauritian & Pakistani Menu";
export const shopMetaDescription =
  "Homemade Mauritian and Pakistani dishes and sweets, cooked to order in one home kitchen for collection or local delivery.";

export const shopHeading: SectionHeadingContent = {
  eyebrow: "The Menu",
  title: "Cooked to order, from our home kitchen",
  description:
    "Fragrant biryanis, crispy pakora and homemade sweets. Every dish is made fresh for your order, for collection or local delivery."
};

// Label for the unfiltered tab shown alongside the product categories.
export const allCategoriesLabel = "All";

// Screen-reader name for the row of category tabs.
export const categoryTabsLabel = "Product categories";

// Read out by screen readers after a tab filters the menu in place (no page load announces it).
export function menuFilterStatus(count: number, category: string | null): string {
  const dishes = count === 1 ? "dish" : "dishes";
  return category ? `Showing ${count} ${dishes} in ${category}` : `Showing all ${count} ${dishes}`;
}

// Kitchen statement (food-info skill): one home kitchen, so cross-contact is possible.
// TODO (owner): once allergens are confirmed, name the allergens used in the kitchen and
// add the contact route for allergy questions.
export const shopKitchenNote =
  "Allergen details for each dish are being confirmed. Please tell us about any allergy before you order.";

export const shopEmptyState: MessageContent = {
  title: "Nothing here just yet",
  body: "There are no dishes in this category right now.",
  cta: { label: "See the full menu", href: "/shop" }
};
