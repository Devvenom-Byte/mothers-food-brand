import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { productMetaDescription, productMetaTitle } from "@/data/productPage";
import { cn } from "@/lib/cn";
import { findProductBySlug } from "@/lib/products";
import { BackToCategoryLink } from "@/components/products/BackToCategoryLink";
import { categoryStyles } from "@/components/products/categoryStyles";
import { DishPhoto } from "@/components/products/DishPhoto";
import { ProductAllergens } from "@/components/products/ProductAllergens";
import { ProductFactsPanel } from "@/components/products/ProductFactsPanel";
import { ProductOrderingNote } from "@/components/products/ProductOrderingNote";
import { ProductOverview } from "@/components/products/ProductOverview";
import { Container } from "@/components/ui/Container";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

// Every dish page is built ahead of time. An unknown slug shows the not-found message (404).
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(products, slug);
  if (!product) return {};

  // No Product structured data yet: prices are placeholders (food-info skill).
  return {
    title: productMetaTitle(product.name),
    description: productMetaDescription(product.name, product.servingSize, product.leadTime)
  };
}

// Theme H (owner pick, 2026-12-08): the card, opened up. A band in the dish's category colour
// holds the name and the big photo (the card's photo flies here); the facts, allergens and
// ordering note sit below in stall panels.
export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProductBySlug(products, slug);
  if (!product) notFound();

  // <main> is named dish-sheet only during a sheet transition, so it slides as one piece
  // (globals.css, owner pick 2B).
  return (
    <main className="bg-brand-cream [html[data-page-transition]_&]:[view-transition-name:dish-sheet]">
      <div
        className={cn(
          "border-b-stall border-brand-charcoal pb-10 pt-6 text-white sm:pb-12",
          categoryStyles[product.category].fill
        )}
      >
        <Container>
          <BackToCategoryLink product={product} />
          <div className="mt-7 grid items-center gap-8 md:grid-cols-2 lg:gap-12">
            <ProductOverview product={product} />
            <DishPhoto
              product={product}
              variant="page"
              sizes="(min-width: 1180px) 540px, (min-width: 768px) 46vw, 92vw"
              priority
            />
          </div>
        </Container>
      </div>
      <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] items-start gap-6 pb-16 pt-9 sm:pb-20">
        <ProductFactsPanel product={product} />
        <ProductAllergens product={product} />
        <ProductOrderingNote />
      </Container>
    </main>
  );
}
