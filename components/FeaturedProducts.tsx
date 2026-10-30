import { featuredProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/Button";

export function FeaturedProducts() {
  const signature = featuredProducts.filter((p) => p.isSignature);
  const regular = featuredProducts.filter((p) => !p.isSignature);

  return (
    <div className="space-y-8">
      {signature.map((product) => (
        <article
          key={product.id}
          className="flex flex-col gap-8 rounded-2xl border border-l-4 border-brand-sand border-l-brand-turmeric bg-[#FDF0DC] p-8 shadow-soft md:flex-row"
        >
          <div className="flex flex-1 flex-col">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex rounded-full bg-brand-turmeric px-3 py-1 text-xs font-semibold text-white">
                Signature Dish
              </span>
              <span className="inline-flex rounded-full bg-brand-cream px-3 py-1 text-xs font-semibold text-brand-spice">
                {product.category}
              </span>
            </div>
            <h3 className="text-3xl font-semibold text-brand-charcoal">{product.name}</h3>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-brand-charcoal/80">
              {product.description}
            </p>
            <dl className="mt-6 space-y-2 text-sm text-brand-charcoal/85">
              <div className="flex justify-between gap-4">
                <dt className="font-medium">Serves</dt>
                <dd>{product.servingSize}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-medium">Price</dt>
                <dd>{product.price}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-medium">Lead time</dt>
                <dd>{product.leadTime}</dd>
              </div>
            </dl>
            <div className="mt-8">
              <Button href="/shop" className="bg-brand-turmeric text-white hover:bg-brand-spice">
                Order Now
              </Button>
            </div>
          </div>
        </article>
      ))}

      {regular.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {regular.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
