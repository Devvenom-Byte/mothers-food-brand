import type { Metadata } from "next";
import { featuredProducts, productCategories } from "@/data/products";
import { shopHeading, shopMetaTitle } from "@/data/shop";
import { ProductCard } from "@/components/products/ProductCard";
import { CategoryTabs } from "@/components/shop/CategoryTabs";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: shopMetaTitle };

type ShopPageProps = {
  // A repeated query key (?category=a&category=b) arrives as an array.
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  // Unknown, repeated or missing slugs fall back to showing everything.
  const activeCategory = productCategories.find((item) => item.slug === category) ?? null;
  const products = activeCategory
    ? featuredProducts.filter((product) => product.category === activeCategory.value)
    : featuredProducts;

  return (
    <main className="bg-brand-linen py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeading as="h1" {...shopHeading} />
        <CategoryTabs activeSlug={activeCategory?.slug ?? null} />
        {/*
          TODO (Phase 3): Implement the full shop page with:
          - Render isSignature products with SignatureProductCard
          - Individual product detail page links
          - Price range and serves filters
        */}
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </main>
  );
}
