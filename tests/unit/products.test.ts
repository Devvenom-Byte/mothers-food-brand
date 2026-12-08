import { describe, expect, it } from "vitest";
import { products, productCategories } from "@/data/products";
import { allergenLabels, allergensPendingLabel, noAllergensLabel } from "@/data/allergens";
import { productMetaDescription, productMetaTitle } from "@/data/productPage";
import { imageCredits } from "@/data/imageCredits";
import { siteName } from "@/data/site";
import {
  categoryHref,
  categoryLabel,
  categoryOf,
  describeAllergens,
  findCategoryBySlug,
  findProductBySlug,
  formatChoices,
  splitSignature
} from "@/lib/products";
import { isInCategory, singleSlug } from "@/lib/menuFilter";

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

describe("isInCategory", () => {
  it("shows every product when no category is active", () => {
    expect(products.every((product) => isInCategory(product, null))).toBe(true);
  });

  it("shows only products in the active category, and every category has some", () => {
    for (const category of productCategories) {
      const shown = products.filter((product) => isInCategory(product, category.value));
      expect(shown.length).toBeGreaterThan(0);
      expect(shown.every((product) => product.category === category.value)).toBe(true);
    }
  });
});

describe("singleSlug", () => {
  it("acts on one ?category= value and ignores none or several", () => {
    expect(singleSlug(["sweet"])).toBe("sweet");
    expect(singleSlug([])).toBeNull();
    expect(singleSlug(["sweet", "savoury"])).toBeNull();
  });
});

describe("categoryHref", () => {
  it("links to the shop on a category's tab, or the whole menu", () => {
    expect(categoryHref({ slug: "sweet" })).toBe("/shop?category=sweet");
    expect(categoryHref(null)).toBe("/shop");
    expect(categoryHref(undefined)).toBe("/shop");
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
    expect(describeAllergens(["milk", "sesame"])).toBe("Milk, Sesame");
    expect(describeAllergens([])).toBe(noAllergensLabel);
  });

  it("names the specific cereal and tree nut (FSA guidance, owner decision)", () => {
    expect(
      describeAllergens([
        { allergen: "gluten", cereals: ["wheat", "barley"] },
        { allergen: "treeNuts", nuts: ["almonds", "pistachios"] }
      ])
    ).toBe("Cereals containing gluten (wheat, barley), Tree nuts (almonds, pistachios)");
  });
});

describe("dish pages", () => {
  it("each product has a URL-safe slug that finds it again", () => {
    for (const product of products) {
      expect(product.id).toMatch(/^[a-z0-9-]+$/);
      expect(findProductBySlug(products, product.id)).toBe(product);
    }
    expect(findProductBySlug(products, "not-a-dish")).toBeUndefined();
  });

  it("each product maps to a shop category for its back link", () => {
    for (const product of products) expect(categoryOf(product), product.id).toBeDefined();
  });

  it("labels categories the way the shop tabs do (owner decision)", () => {
    const labels = new Set(products.map(categoryLabel));
    expect(labels).toEqual(new Set(["Dishes", "Sweets"]));
  });

  it("search titles and descriptions fit in search results", () => {
    for (const product of products) {
      // The layout template appends " | {siteName}" to the title.
      expect(
        `${productMetaTitle(product.name)} | ${siteName}`.length,
        product.id
      ).toBeLessThanOrEqual(60);
      const description = productMetaDescription(
        product.name,
        product.servingSize,
        product.leadTime
      );
      expect(description.length, product.id).toBeLessThanOrEqual(160);
    }
  });
});

describe("formatChoices", () => {
  it("joins choices the way a person would say them", () => {
    expect(formatChoices(["chicken"])).toBe("chicken");
    expect(formatChoices(["chicken", "lamb"])).toBe("chicken or lamb");
    expect(formatChoices(["chicken", "lamb", "beef"])).toBe("chicken, lamb or beef");
  });

  it("gives the biryani its meat choice", () => {
    const biryani = findProductBySlug(products, "mauritian-biryani");
    expect(biryani?.option?.choices).toEqual(["chicken", "lamb", "beef"]);
  });
});

describe("dish photos", () => {
  // A photo path with a typo or the wrong letter case would ship a broken image (the live
  // server is case-sensitive), and every stock photo must have its licence recorded.
  it("credits every dish photo", () => {
    const credited = imageCredits.map((credit) => credit.file);
    for (const { photo } of products) {
      if (photo) expect(credited).toContain(photo.src);
    }
  });

  // Stock photos may not match how Mum's dish really looks, so they carry the
  // "Illustrative photo" label (owner-approved 2026-12-07).
  it("labels every stock dish photo as illustrative", () => {
    for (const { name, photo } of products) {
      const credit = imageCredits.find((entry) => entry.file === photo?.src);
      if (credit?.licence === "Unsplash License") expect(photo?.illustrative, name).toBe(true);
    }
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
