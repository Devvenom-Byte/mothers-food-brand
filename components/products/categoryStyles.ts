import type { ProductCategory } from "@/data/products";
import type { ButtonVariant } from "@/components/ui/Button";
import type { PillVariant } from "@/components/ui/Pill";

// hoverTint: the soft category tint a product card's edge takes on hover.
type CategoryStyle = {
  button: ButtonVariant;
  pill: PillVariant;
  hoverTint: `group-hover:border-brand-${string}`;
};

// Each category has its own colour: lagoon for savoury dishes, bougainvillea for sweets.
// Product cards and hero buttons read it from here, so a new category only needs one entry.
export const categoryStyles: Record<ProductCategory, CategoryStyle> = {
  Savoury: { button: "lagoon", pill: "lagoon", hoverTint: "group-hover:border-brand-lagoon/45" },
  Sweet: {
    button: "bougainvillea",
    pill: "bougainvillea",
    hoverTint: "group-hover:border-brand-bougainvillea/45"
  }
};
