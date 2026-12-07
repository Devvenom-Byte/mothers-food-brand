import type { Metadata } from "next";
import { products } from "@/data/products";
import {
  shopCardActions,
  shopEmptyState,
  shopHeading,
  shopKitchenNote,
  shopMetaDescription,
  shopMetaTitle
} from "@/data/shop";
import { filterProductsByCategory, findCategoryBySlug } from "@/lib/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CategoryTabs } from "@/components/shop/CategoryTabs";
import { ShopEmptyState } from "@/components/shop/ShopEmptyState";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: shopMetaTitle, description: shopMetaDescription };

type ShopPageProps = {
  // A repeated query key (?category=a&category=b) arrives as an array.
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  const activeCategory = findCategoryBySlug(category);
  const visibleProducts = filterProductsByCategory(products, activeCategory);

  return (
    <main className="bg-brand-cream py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeading as="h1" {...shopHeading} />
        <div className="space-y-4">
          <CategoryTabs activeSlug={activeCategory?.slug ?? null} />
          {/* A soft box (owner's pick) so allergy information doesn't read like small print. */}
          <p className="max-w-2xl rounded-2xl border border-brand-sand bg-brand-ivory px-5 py-4 text-sm leading-relaxed text-brand-charcoal/80">
            {shopKitchenNote}
          </p>
        </div>
        {/* The empty state is defensive: every category has dishes today, so only a future
            menu change can reach it. */}
        {visibleProducts.length > 0 ? (
          <ProductGrid products={visibleProducts} headingLevel="h2" actions={shopCardActions} />
        ) : (
          <ShopEmptyState content={shopEmptyState} />
        )}
      </Container>
    </main>
  );
}
