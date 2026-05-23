import { SectionHeading } from "@/components/SectionHeading";
import { featuredProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function ShopPage() {
  return (
    <main className="bg-[#fffaf4] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop"
          title="Launch Menu"
          description="Browse our current homemade Mauritian and Pakistani favourites."
        />
        {/*
          TODO (Phase 3): Implement proper shop page with:
          - Category filtering (Cakes / Dishes)
          - Signature dish card styling for isSignature products
          - Individual product detail page links
          - Price range and serves filters
        */}
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
