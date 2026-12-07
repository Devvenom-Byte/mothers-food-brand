import Link from "next/link";
import { productCategories } from "@/data/products";
import { allCategoriesLabel } from "@/data/shop";
import { cn } from "@/lib/cn";

type CategoryTabsProps = {
  // Slug of the active category, or null for "All".
  activeSlug: string | null;
};

// Links rather than buttons: each filter has its own URL, so it can be shared
// and the hero buttons can deep-link into it.
export function CategoryTabs({ activeSlug }: CategoryTabsProps) {
  const tabs = [
    { href: "/shop", label: allCategoriesLabel, isActive: activeSlug === null },
    ...productCategories.map((category) => ({
      href: `/shop?category=${category.slug}`,
      label: category.label,
      isActive: activeSlug === category.slug
    }))
  ];

  return (
    <nav aria-label="Product categories" className="flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={tab.isActive ? "page" : undefined}
          className={cn(
            // A press dips the tab (owner pick A, 2026-12-07), so a tap on a phone shows. The
            // browser's own tap highlight is off, since the press is the feedback.
            "inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold transition duration-200 [-webkit-tap-highlight-color:transparent] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal active:duration-75 motion-safe:active:translate-y-0.5",
            tab.isActive
              ? "border-brand-charcoal bg-brand-charcoal text-white"
              : "border-brand-sand bg-white text-brand-charcoal hover:border-brand-charcoal active:border-brand-charcoal active:bg-brand-sand"
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
