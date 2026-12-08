import { noAllergensLabel } from "@/data/allergens";
import type { Product } from "@/data/products";
import { allergenSection } from "@/data/productPage";
import { allergenLabel } from "@/lib/products";
import { Panel } from "@/components/ui/Panel";

// Written allergen information before ordering (food-info skill): the confirmed list as
// text, or a clear "being confirmed" note, plus the home-kitchen statement. A full stall panel
// beside the facts, so it never reads like small print.
export function ProductAllergens({ product }: { product: Product }) {
  const { allergens } = product;

  return (
    <Panel as="section" labelledBy="allergens-heading">
      <h2 id="allergens-heading" className="text-[1.375rem] font-extrabold tracking-[-0.02em]">
        {allergenSection.title}
      </h2>
      <div className="mt-2 space-y-2 text-base leading-relaxed text-brand-charcoal/85">
        {allergens === null && <p>{allergenSection.pending}</p>}
        {allergens?.length === 0 && <p>{noAllergensLabel}</p>}
        {allergens && allergens.length > 0 && (
          <div>
            <p>{allergenSection.confirmedIntro}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-lg font-bold text-brand-charcoal">
              {allergens.map((allergen) => {
                const label = allergenLabel(allergen);
                return <li key={label}>{label}</li>;
              })}
            </ul>
          </div>
        )}
        <p className="text-[0.9375rem]">{allergenSection.kitchenStatement}</p>
      </div>
    </Panel>
  );
}
