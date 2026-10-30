import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";

export default function ShopPage() {
  return (
    <main className="bg-brand-linen py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Shop"
          title="Launch Menu"
          description="Browse our current homemade Mauritian and Pakistani favourites."
        />
        {/*
          TODO (Phase 3): Implement proper shop page with:
          - Category filtering (Cakes / Dishes)
          - Render isSignature products with SignatureProductCard
          - Individual product detail page links
          - Price range and serves filters
        */}
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </main>
  );
}
