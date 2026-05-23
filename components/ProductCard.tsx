import Link from "next/link";
import { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-brand-sand bg-white p-6 shadow-soft">
      <div className="mb-4 inline-flex w-fit rounded-full bg-brand-cream px-3 py-1 text-xs font-semibold text-brand-spice">
        {product.category}
      </div>
      <h3 className="text-xl font-semibold text-brand-charcoal">{product.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/80">
        {product.description}
      </p>
      <dl className="mt-5 space-y-2 text-sm text-brand-charcoal/85">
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
      {/*
        TODO (Phase 3): "View Product" and "Order Now" should link to
        individual product detail pages e.g. /shop/[slug].
        These pages don't exist yet — built in Phase 3.
      */}
      <div className="mt-6">
        <Link
          href="/shop"
          className="inline-flex w-full items-center justify-center rounded-full bg-brand-turmeric px-8 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#b45f05]"
        >
          View Product
        </Link>
      </div>
    </article>
  );
}
