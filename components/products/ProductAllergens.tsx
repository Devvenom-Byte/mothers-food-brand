import { noAllergensLabel } from "@/data/allergens";
import type { Product } from "@/data/products";
import { allergenSection } from "@/data/productPage";
import { allergenLabel } from "@/lib/products";

// Written allergen information before ordering (food-info skill): the confirmed list as
// text, or a clear "being confirmed" note, plus the home-kitchen statement.
export function ProductAllergens({ product }: { product: Product }) {
  const { allergens } = product;

  return (
    <section
      aria-labelledby="allergens-heading"
      className="space-y-3 rounded-2xl border border-brand-sand bg-brand-ivory px-6 py-5 text-base leading-relaxed text-brand-charcoal/85"
    >
      <h2 id="allergens-heading" className="text-2xl font-semibold text-brand-charcoal">
        {allergenSection.title}
      </h2>
      {allergens === null && <p>{allergenSection.pending}</p>}
      {allergens?.length === 0 && <p>{noAllergensLabel}</p>}
      {allergens && allergens.length > 0 && (
        <div>
          <p>{allergenSection.confirmedIntro}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-lg font-semibold text-brand-charcoal">
            {allergens.map((allergen) => {
              const label = allergenLabel(allergen);
              return <li key={label}>{label}</li>;
            })}
          </ul>
        </div>
      )}
      <p>{allergenSection.kitchenStatement}</p>
    </section>
  );
}
