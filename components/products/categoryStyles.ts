import type { ProductCategory } from "@/data/products";
import type { ButtonVariant } from "@/components/ui/Button";
import type { PillVariant } from "@/components/ui/Pill";

type CategoryStyle = { button: ButtonVariant; pill: PillVariant };

// Each category has its own colour: lagoon for savoury dishes, bougainvillea for sweets.
// Product cards and hero buttons read it from here, so a new category only needs one entry.
export const categoryStyles: Record<ProductCategory, CategoryStyle> = {
  Savoury: { button: "lagoon", pill: "lagoon" },
  Sweet: { button: "bougainvillea", pill: "bougainvillea" }
};
