import { cn } from "@/lib/cn";

// Strip sizes for each placement. On the dish page the strips sit closer in on phones, where
// the photo runs nearly to the screen's edge.
const sizeStyles = {
  // A dish card's photo.
  sm: { strip: "-top-1.5 h-5 w-[4.125rem]", left: "-left-5", right: "-right-5" },
  // The final call to action's photo.
  md: {
    strip: "-top-[7px] h-[1.375rem] w-[4.75rem]",
    left: "-left-[1.375rem]",
    right: "-right-[1.375rem]"
  },
  // The dish page's main photo.
  lg: {
    strip: "-top-2 h-6 w-[5.375rem]",
    left: "-left-3 sm:-left-6",
    right: "-right-3 sm:-right-6"
  }
};

// See-through cream, so the colour underneath shows through as it would with real tape.
const stripStyles =
  "pointer-events-none absolute border border-brand-charcoal/25 bg-brand-cream/85 shadow-[0_1px_3px_theme(colors.brand.charcoal/25%)]";

// Two strips of tape holding a photo down at its top corners (owner pick A, 2026-12-08, as on
// the old polaroids). The parent must be `relative` and must not clip (no overflow-hidden), or
// the strips are cut off. Decoration only.
export function Tape({ size }: { size: keyof typeof sizeStyles }) {
  const { strip, left, right } = sizeStyles[size];
  return (
    <>
      <span aria-hidden="true" className={cn(stripStyles, strip, left, "-rotate-[32deg]")} />
      <span aria-hidden="true" className={cn(stripStyles, strip, right, "rotate-[32deg]")} />
    </>
  );
}
