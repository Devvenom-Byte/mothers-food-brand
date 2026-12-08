"use client";
import { clsx } from "clsx";
import type { ProductCategory } from "@/data/products";
import { CategoryTab, type MenuTab } from "@/components/shop/CategoryTab";
import { useSlidingPill } from "@/components/shop/useSlidingPill";

export type { MenuTab };

type CategoryTabsProps = {
  tabs: MenuTab[];
  active: ProductCategory | null;
  // links: the shop. buttons: the homepage (see CategoryTab).
  as: "links" | "buttons";
  label: string;
  onSelect: (tab: MenuTab) => void;
};

// Theme H (owner pick, 2026-12-08): the tabs sit in one outlined capsule, and a pill in the
// active category's colour slides behind them.
export function CategoryTabs({ tabs, active, as, label, onSelect }: CategoryTabsProps) {
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.value === active)
  );
  const { tabRefs, pillRef, ready } = useSlidingPill(activeIndex);
  const Wrapper = as === "links" ? "nav" : "div";

  return (
    <Wrapper
      aria-label={label}
      role={as === "buttons" ? "group" : undefined}
      className="relative inline-flex max-w-full flex-wrap gap-1 rounded-[1.75rem] border-stall border-brand-charcoal bg-white p-[5px]"
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className={clsx(
          "absolute left-0 top-0 rounded-full",
          tabs[activeIndex]?.fill,
          // With reduced motion the pill moves straight to the new tab.
          ready
            ? "motion-safe:transition-[transform,width,height,background-color] motion-safe:duration-[550ms] motion-safe:ease-spring"
            : "opacity-0"
        )}
      />
      {tabs.map((tab, index) => (
        <CategoryTab
          key={tab.href}
          tab={tab}
          isActive={index === activeIndex}
          pillReady={ready}
          as={as}
          tabRef={(element) => {
            tabRefs.current[index] = element;
          }}
          onSelect={onSelect}
        />
      ))}
    </Wrapper>
  );
}
