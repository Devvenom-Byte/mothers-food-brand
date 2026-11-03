import { describe, expect, it } from "vitest";
import { featuredProducts, productCategories } from "@/data/products";
import { heroContent } from "@/data/hero";
import { categoryStyles } from "@/components/products/categoryStyles";

// Content lives in /data and is edited by hand; these checks catch mistakes
// that TypeScript can't, before they reach the site.

describe("products", () => {
  it("have unique ids", () => {
    const ids = featuredProducts.map((product) => product.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("have a name, description and serving size", () => {
    for (const product of featuredProducts) {
      expect(product.name.trim(), product.id).not.toBe("");
      expect(product.description.trim(), product.id).not.toBe("");
      expect(product.servingSize.trim(), product.id).not.toBe("");
    }
  });
});

describe("product categories", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = productCategories.map((category) => category.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it("each have a colour style", () => {
    for (const category of productCategories) {
      expect(categoryStyles[category.value], category.value).toBeDefined();
    }
  });
});

describe("hero buttons", () => {
  it("link to the shop filter for their own category", () => {
    for (const cta of [heroContent.primaryCta, heroContent.secondaryCta]) {
      const url = new URL(cta.href, "http://localhost");
      const category = productCategories.find((item) => item.value === cta.category);
      expect(url.pathname, cta.label).toBe("/shop");
      expect(url.searchParams.get("category"), cta.label).toBe(category?.slug);
    }
  });
});
