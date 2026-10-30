import { trustItems } from "@/data/trustItems";

// Solid filled checkmark — fill="currentColor" means it inherits text-brand-turmeric from the parent.
const CheckIcon = () => (
  <svg
    className="h-4 w-4 shrink-0 text-brand-turmeric"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

export function TrustStrip() {
  return (
    <div className="animate-fade-rise w-full bg-brand-charcoal px-6 py-5">
      {/*
        divide-y stacks items with a horizontal rule between them on mobile.
        md:divide-x flips to vertical dividers side-by-side on tablet and up.
        md:divide-y-0 removes the horizontal rules once the row layout kicks in.
      */}
      <div className="mx-auto flex max-w-6xl flex-col items-center divide-y divide-brand-cream/20 md:flex-row md:justify-center md:divide-x md:divide-y-0">
        {trustItems.map((item) => (
          <div
            key={item.label}
            className="flex w-full items-center justify-center gap-2 py-3 text-brand-cream md:w-auto md:px-10 md:py-0"
          >
            <CheckIcon />
            <span className="text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
