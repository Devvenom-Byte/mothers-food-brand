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
