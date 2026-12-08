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
import { findCategoryBySlug } from "@/lib/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ShopEmptyState } from "@/components/shop/ShopEmptyState";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: shopMetaTitle, description: shopMetaDescription };

type ShopPageProps = {
  // A repeated query key (?category=a&category=b) arrives as an array.
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// The menu. ?category= opens it on one category (the hero buttons link here); the tabs then
// filter in place and keep the address in step.
export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  const activeCategory = findCategoryBySlug(category);

  return (
    <main className="py-14 sm:py-20">
      <Container>
        <SectionHeading as="h1" {...shopHeading} />
        {/* A peach panel so allergy information doesn't read like small print. */}
        <Panel tone="peach" className="mt-8 max-w-2xl">
          <p className="text-base leading-relaxed">{shopKitchenNote}</p>
        </Panel>
        {/* The empty state is defensive: every category has dishes today, so only a future
            menu change can reach it. */}
        <ProductGrid
          products={products}
          headingLevel="h2"
          actions={shopCardActions}
          mode="shop"
          activeCategory={activeCategory?.value ?? null}
          empty={<ShopEmptyState content={shopEmptyState} />}
          className="mt-10"
        />
      </Container>
    </main>
  );
}
