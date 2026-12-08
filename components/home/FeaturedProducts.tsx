import { featuredProductActions, featuredProductsHeading, products } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// The homepage menu (theme H, owner pick 2026-12-08): the heading with its line beside it,
// then tabs that filter the cards in place. The top padding clears the tilted trust strip.
export function FeaturedProducts() {
  return (
    <section className="pb-16 pt-24 sm:pb-20 sm:pt-28">
      <Container>
        <div data-reveal>
          <SectionHeading layout="split" {...featuredProductsHeading} />
        </div>
        <ProductGrid
          products={products}
          headingLevel="h3"
          actions={featuredProductActions}
          mode="home"
          className="mt-7"
        />
      </Container>
    </section>
  );
}
