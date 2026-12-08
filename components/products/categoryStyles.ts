import type { ProductCategory } from "@/data/products";
import type { ButtonVariant } from "@/components/ui/Button";
import type { PillVariant } from "@/components/ui/Pill";

type CategoryStyle = {
  // The category's button on the homepage hero (night photo, or lagoon without one).
  heroButton: ButtonVariant;
  pill: PillVariant;
  // The coloured top band of a product card ("Market Stall" style, owner pick 2026-12-07).
  // White text on it: lagoon 6.3:1, bougainvillea 7.1:1.
  band: `bg-brand-${string}`;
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
    // Cream, not lagoon: a lagoon button would vanish on the lagoon hero and sink into the
    // dark photo.
    heroButton: "cream",
    pill: "lagoon",
    band: "bg-brand-lagoon",
    focusRing: "focus-visible:after:outline-brand-lagoon",
    panel: "border-brand-lagoon/25 bg-brand-lagoon-soft"
  },
  Sweet: {
    heroButton: "bougainvillea",
    pill: "bougainvillea",
    band: "bg-brand-bougainvillea",
    focusRing: "focus-visible:after:outline-brand-bougainvillea",
    panel: "border-brand-bougainvillea/25 bg-brand-bougainvillea-soft"
  }
};
