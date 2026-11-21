import {
  allergenLabels,
  allergensPendingLabel,
  glutenCerealLabels,
  noAllergensLabel,
  treeNutLabels,
  type ProductAllergen
} from "@/data/allergens";
import { productCategories, type Product } from "@/data/products";

export type CategoryFilter = (typeof productCategories)[number];

// Resolves a ?category= value to a known category. Unknown, repeated (array) or
// missing values return null, which the shop treats as "show everything".
export function findCategoryBySlug(slug: string | string[] | undefined): CategoryFilter | null {
  return productCategories.find((category) => category.slug === slug) ?? null;
}

// The shop filter a product belongs to (for "Back to Dishes" links).
export function categoryOf(product: Product): CategoryFilter | undefined {
  return productCategories.find((category) => category.value === product.category);
}

// The customer-facing category name, matching the shop tabs ("Dishes", "Sweets").
export function categoryLabel(product: Product): string {
  return categoryOf(product)?.label ?? product.category;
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

// The dish page URL. Product ids are the slugs; never change one after launch.
export function productHref(product: Product): string {
  return `/shop/${product.id}`;
}

export function findProductBySlug(products: Product[], slug: string): Product | undefined {
  return products.find((product) => product.id === slug);
}

// "chicken, lamb or beef"
export function formatChoices(choices: string[]): string {
  if (choices.length <= 1) return choices.join("");
  return `${choices.slice(0, -1).join(", ")} or ${choices.at(-1)}`;
}

// One allergen's customer-facing name, naming the cereal or nut where the FSA asks for it,
// e.g. "Cereals containing gluten (wheat, barley)".
export function allergenLabel(allergen: ProductAllergen): string {
  if (typeof allergen === "string") return allergenLabels[allergen];
  const detail =
    allergen.allergen === "gluten"
      ? allergen.cereals.map((cereal) => glutenCerealLabels[cereal])
      : allergen.nuts.map((nut) => treeNutLabels[nut]);
  return `${allergenLabels[allergen.allergen]} (${detail.join(", ")})`;
}

// The allergens line for a product: the confirmed labels, or "To be confirmed" while the
// owner hasn't confirmed them. An empty confirmed list reads "None of the 14".
export function describeAllergens(allergens: ProductAllergen[] | null): string {
  if (allergens === null) return allergensPendingLabel;
  if (allergens.length === 0) return noAllergensLabel;
  return allergens.map(allergenLabel).join(", ");
}
