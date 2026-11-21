import type { ProductCategory } from "@/data/products";
import type { ButtonVariant } from "@/components/ui/Button";
import type { PillVariant } from "@/components/ui/Pill";

type CategoryStyle = {
  button: ButtonVariant;
  // The card's button darkens when the card is hovered (the whole card is the link).
  buttonHover: `group-hover:bg-brand-${string}`;
  pill: PillVariant;
  // The soft category tint a product card's edge takes on hover.
  hoverTint: `group-hover:border-brand-${string}`;
  // Keyboard focus ring drawn around the whole card.
  focusRing: `focus-visible:after:outline-brand-${string}`;
  // The key-facts panel on a dish page (owner pick: text-led with a tinted panel).
  panel: `border-brand-${string} bg-brand-${string}`;
};

// Each category has its own colour: lagoon for savoury dishes, bougainvillea for sweets.
// Product cards, dish pages and hero buttons read it from here, so a new category only
// needs one entry.
export const categoryStyles: Record<ProductCategory, CategoryStyle> = {
  Savoury: {
    button: "lagoon",
    buttonHover: "group-hover:bg-brand-lagoon-dark",
    pill: "lagoon",
    hoverTint: "group-hover:border-brand-lagoon/45",
    focusRing: "focus-visible:after:outline-brand-lagoon",
    panel: "border-brand-lagoon/25 bg-brand-lagoon-soft"
  },
  Sweet: {
    button: "bougainvillea",
    buttonHover: "group-hover:bg-brand-bougainvillea-dark",
    pill: "bougainvillea",
    hoverTint: "group-hover:border-brand-bougainvillea/45",
    focusRing: "focus-visible:after:outline-brand-bougainvillea",
    panel: "border-brand-bougainvillea/25 bg-brand-bougainvillea-soft"
  }
};
