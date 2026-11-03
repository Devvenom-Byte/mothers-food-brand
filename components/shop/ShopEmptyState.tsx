import { shopEmptyState } from "@/data/shop";
import { Button } from "@/components/ui/Button";

// Shown when the selected category has no dishes, with a way back to the full menu.
export function ShopEmptyState() {
  const { title, body, cta } = shopEmptyState;

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-sand bg-white px-6 py-12 text-center shadow-soft">
      <h2 className="text-2xl font-semibold text-brand-charcoal">{title}</h2>
      <p className="max-w-md text-sm leading-relaxed text-brand-charcoal/80">{body}</p>
      <Button href={cta.href} variant="secondary" className="mt-2">
        {cta.label}
      </Button>
    </div>
  );
}
