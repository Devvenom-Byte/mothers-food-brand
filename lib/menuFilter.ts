import type { ProductCategory } from "@/data/products";

// The menu filter's rules. Kept apart from lib/products.ts, which imports the product data,
// so the filter running in the browser doesn't carry that data in its bundle.

// Whether a dish shows under the active tab (null is "All").
export function isInCategory(
  item: { category: ProductCategory },
  active: ProductCategory | null
): boolean {
  return active === null || item.category === active;
}

// The ?category= value to act on: exactly one, or none. A repeated key shows the whole menu,
// the same rule the server follows (findCategoryBySlug).
export function singleSlug(values: string[]): string | null {
  return values.length === 1 ? values[0] : null;
}
