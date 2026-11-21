import { productNotFound } from "@/data/productPage";
import { ShopEmptyState } from "@/components/shop/ShopEmptyState";
import { Container } from "@/components/ui/Container";

// Shown (with a 404 status) for a dish link that doesn't match any product.
export default function ProductNotFound() {
  return (
    <main className="bg-brand-linen py-16 sm:py-20">
      <Container width="narrow">
        <ShopEmptyState content={productNotFound} headingLevel="h1" />
      </Container>
    </main>
  );
}
