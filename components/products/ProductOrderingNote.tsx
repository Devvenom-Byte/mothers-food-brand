import { orderingNote } from "@/data/productPage";
import { Panel } from "@/components/ui/Panel";

// "Ordering opens soon", in its own panel until the cart exists (Phase 4). No button: there's
// no contact route yet.
export function ProductOrderingNote() {
  return (
    <Panel tone="peach">
      <h2 className="text-[1.375rem] font-extrabold tracking-[-0.02em]">{orderingNote.title}</h2>
      <p className="mt-2 text-base leading-relaxed text-brand-charcoal/85">{orderingNote.body}</p>
    </Panel>
  );
}
