import { describe, expect, it } from "vitest";
import { featuredProducts, productCategories } from "@/data/products";
import { filterProductsByCategory, findCategoryBySlug } from "@/lib/products";

describe("findCategoryBySlug", () => {
  it("finds a known category", () => {
    expect(findCategoryBySlug("sweet")?.value).toBe("Sweet");
    expect(findCategoryBySlug("savoury")?.value).toBe("Savoury");
  });

  it("returns null for missing, unknown or repeated values", () => {
    expect(findCategoryBySlug(undefined)).toBeNull();
    expect(findCategoryBySlug("")).toBeNull();
    expect(findCategoryBySlug("Sweet")).toBeNull();
    expect(findCategoryBySlug("<script>")).toBeNull();
    expect(findCategoryBySlug(["sweet", "savoury"])).toBeNull();
  });
});

describe("filterProductsByCategory", () => {
  it("returns every product when no category is active", () => {
    expect(filterProductsByCategory(featuredProducts, null)).toEqual(featuredProducts);
  });

  it("returns only products in the active category", () => {
    for (const category of productCategories) {
      const result = filterProductsByCategory(featuredProducts, category);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((product) => product.category === category.value)).toBe(true);
    }
  });
});
