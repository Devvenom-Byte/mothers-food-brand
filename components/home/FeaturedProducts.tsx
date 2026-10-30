import { featuredProducts, featuredProductsHeading } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SignatureProductCard } from "@/components/products/SignatureProductCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProducts() {
  const signatureProducts = featuredProducts.filter((product) => product.isSignature);
  const regularProducts = featuredProducts.filter((product) => !product.isSignature);

  return (
    <section className="bg-brand-linen py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeading {...featuredProductsHeading} />
        <div className="space-y-8">
          {signatureProducts.map((product) => (
            <SignatureProductCard key={product.id} product={product} />
          ))}
          {regularProducts.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {regularProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
