import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { productMetaDescription, productMetaTitle } from "@/data/productPage";
import { findProductBySlug } from "@/lib/products";
import { BackToCategoryLink } from "@/components/products/BackToCategoryLink";
import { ProductAllergens } from "@/components/products/ProductAllergens";
import { ProductFactsPanel } from "@/components/products/ProductFactsPanel";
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

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProductBySlug(products, slug);
  if (!product) notFound();

  return (
    <main className="bg-brand-linen py-16 sm:py-20">
      <Container className="space-y-10">
        <BackToCategoryLink product={product} />
        <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] md:items-start lg:gap-12">
          <ProductOverview product={product} />
          <ProductFactsPanel product={product} />
        </div>
        <ProductAllergens product={product} />
      </Container>
    </main>
  );
}
