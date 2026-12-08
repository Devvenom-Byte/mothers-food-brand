"use client";
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { clsx } from "clsx";
import type { ProductCategory } from "@/data/products";
import { menuFilterStatus } from "@/data/shop";
import { isInCategory } from "@/lib/menuFilter";
import { settleReveals } from "@/components/motion/reveal";
import { CategoryTabs, type MenuTab } from "@/components/shop/CategoryTabs";
import { glideCells } from "@/components/shop/glideCells";
import { useActiveCategory } from "@/components/shop/useActiveCategory";

export type MenuItem = { id: string; category: ProductCategory; card: ReactNode };

type MenuFilterProps = {
  items: MenuItem[];
  tabs: MenuTab[];
  tabsAs: "links" | "buttons";
  tabsLabel: string;
  initial: ProductCategory | null;
  // The shop only: the category in the address bar, which the tabs keep in step.
  urlCategory?: ProductCategory | null;
  // Shown when a category has no dishes.
  empty?: ReactNode;
  className?: string;
};

// Cards rise into view one column after another (three to a row on wide screens).
const cellStagger =
  "[&:nth-child(3n+2)]:[--reveal-delay:90ms] [&:nth-child(3n)]:[--reveal-delay:180ms]";

// The menu's category tabs and dish grid (theme H, owner pick 2026-12-08). Filtering happens
// in the browser: every card is on the page and the others hide, so a tab answers at once and
// the cards glide to their new places. The cards themselves are rendered on the server.
export function MenuFilter(props: MenuFilterProps) {
  const { items, tabs, tabsAs, tabsLabel, initial, urlCategory, empty, className } = props;
  const [active, setActive] = useActiveCategory(initial, urlCategory);
  // Empty until a tab is used, so nothing is read out when the page loads.
  const [status, setStatus] = useState("");
  const gridRef = useRef<HTMLDivElement>(null);

  const select = (tab: MenuTab) => {
    if (tab.value === active) return;
    const grid = gridRef.current;
    const cells = Array.from(grid?.querySelectorAll<HTMLElement>("[data-menu-cell]") ?? []);
    glideCells(cells, () => {
      const count = items.filter((item) => isInCategory(item, tab.value)).length;
      flushSync(() => {
        setActive(tab.value);
        setStatus(menuFilterStatus(count, tab.value === null ? null : tab.label));
      });
      // Cards the filter brings on screen are simply there: the glide is their motion.
      settleReveals();
      // After the cards, so the glide has already captured the old layout.
      if (urlCategory !== undefined) window.history.replaceState(null, "", tab.href);
    });
  };

  return (
    <div className={className}>
      <CategoryTabs tabs={tabs} active={active} as={tabsAs} label={tabsLabel} onSelect={select} />
      <p role="status" className="sr-only">
        {status}
      </p>
      <div
        ref={gridRef}
        className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-x-6 gap-y-8"
      >
        {items.map((item) => (
          <div
            key={item.id}
            data-menu-cell
            data-reveal
            data-reveal-tilt
            className={clsx(isInCategory(item, active) ? "flex" : "hidden", cellStagger)}
          >
            {item.card}
          </div>
        ))}
      </div>
      {!items.some((item) => isInCategory(item, active)) && empty}
    </div>
  );
}
