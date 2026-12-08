import { illustrativePhotoLabel } from "@/data/products";
import { cn } from "@/lib/cn";

// "Illustrative photo", on a cream tag over the corner of a stock photo, so nobody mistakes it
// for Mum's own cooking. Hidden from screen readers: a described photo says it in its alt text,
// and a decorative one is skipped entirely.
export function IllustrativeTag({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute rounded-full bg-brand-cream px-2.5 py-0.5 text-xs font-semibold text-brand-charcoal",
        className
      )}
    >
      {illustrativePhotoLabel}
    </span>
  );
}
