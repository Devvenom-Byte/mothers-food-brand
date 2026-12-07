import { featuredProductActions, featuredProductsHeading, products } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProducts() {
  return (
    <section className="bg-brand-cream py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeading {...featuredProductsHeading} />
        <ProductGrid products={products} headingLevel="h3" actions={featuredProductActions} />
      </Container>
    </section>
  );
}
