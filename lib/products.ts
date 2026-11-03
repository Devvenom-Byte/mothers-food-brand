import {
  allergenLabels,
  allergensPendingLabel,
  noAllergensLabel,
  type Allergen
} from "@/data/allergens";
import { productCategories, type Product } from "@/data/products";

export type CategoryFilter = (typeof productCategories)[number];

// Resolves a ?category= value to a known category. Unknown, repeated (array) or
// missing values return null, which the shop treats as "show everything".
export function findCategoryBySlug(slug: string | string[] | undefined): CategoryFilter | null {
  return productCategories.find((category) => category.slug === slug) ?? null;
}

// Products in the given category, or all of them when no category is active.
export function filterProductsByCategory(
  products: Product[],
  category: CategoryFilter | null
): Product[] {
  return category ? products.filter((product) => product.category === category.value) : products;
}

// Signature dishes get the full-width highlight card; the rest go in the grid.
export function splitSignature(products: Product[]): { signature: Product[]; regular: Product[] } {
  return {
    signature: products.filter((product) => product.isSignature),
    regular: products.filter((product) => !product.isSignature)
  };
}

// The allergens line for a product: the confirmed labels, or "To be confirmed" while the
// owner hasn't confirmed them. An empty confirmed list reads "None of the 14".
export function describeAllergens(allergens: Allergen[] | null): string {
  if (allergens === null) return allergensPendingLabel;
  if (allergens.length === 0) return noAllergensLabel;
  return allergens.map((allergen) => allergenLabels[allergen]).join(", ");
}
