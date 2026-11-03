import { describe, expect, it } from "vitest";
import { products, productCategories } from "@/data/products";
import { allergenLabels, allergensPendingLabel, noAllergensLabel } from "@/data/allergens";
import {
  describeAllergens,
  filterProductsByCategory,
  findCategoryBySlug,
  splitSignature
} from "@/lib/products";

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
    expect(filterProductsByCategory(products, null)).toEqual(products);
  });

  it("returns only products in the active category", () => {
    for (const category of productCategories) {
      const result = filterProductsByCategory(products, category);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((product) => product.category === category.value)).toBe(true);
    }
  });
});

describe("splitSignature", () => {
  it("puts each product in exactly one group", () => {
    const { signature, regular } = splitSignature(products);
    expect(signature.length + regular.length).toBe(products.length);
    expect(signature.every((product) => product.isSignature)).toBe(true);
    expect(regular.some((product) => product.isSignature)).toBe(false);
  });
});

describe("describeAllergens", () => {
  it("says 'To be confirmed' until the owner confirms", () => {
    expect(describeAllergens(null)).toBe(allergensPendingLabel);
  });

  it("lists confirmed allergens by their customer-facing names", () => {
    expect(describeAllergens(["milk", "treeNuts"])).toBe("Milk, Tree nuts");
    expect(describeAllergens([])).toBe(noAllergensLabel);
  });
});

describe("allergen list", () => {
  it("has exactly the 14 UK allergens", () => {
    expect(Object.keys(allergenLabels)).toHaveLength(14);
  });
});

describe("ordering safety (food-info skill)", () => {
  // Turn this on when ordering is wired up (Phase 4), at the latest before launch (M6).
  it.todo("only products with owner-confirmed allergens and a real price can be ordered");
});
