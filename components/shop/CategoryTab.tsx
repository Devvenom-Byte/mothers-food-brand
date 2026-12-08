"use client";
import Link from "next/link";
import type { MouseEvent } from "react";
import { clsx } from "clsx";
import type { ProductCategory } from "@/data/products";
import { focusRing } from "@/components/ui/focusRing";

// One menu tab. `value` null is "All". `fill` is its colour (white text on it 6.5:1 or more).
export type MenuTab = {
  value: ProductCategory | null;
  slug: string | null;
  label: string;
  href: string;
  fill: string;
};

type CategoryTabProps = {
  tab: MenuTab;
  isActive: boolean;
  // Until the sliding pill is in place, the active tab paints its own colour.
  pillReady: boolean;
  as: "links" | "buttons";
  tabRef: (element: HTMLElement | null) => void;
  onSelect: (tab: MenuTab) => void;
};

// A press dips the tab (owner pick A, 2026-12-07).
const tabStyles = clsx(
  "relative z-[1] inline-flex min-h-11 items-center rounded-full px-5 text-base font-bold transition duration-300 ease-smooth [-webkit-tap-highlight-color:transparent] active:duration-75 motion-safe:active:translate-y-0.5",
  focusRing
);

// A plain click filters in place; a click that opens a new tab or window is left alone.
const opensElsewhere = (event: MouseEvent) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

// The shop's tabs are links (each has its own address and works without JavaScript); the
// homepage's are buttons that filter in place.
export function CategoryTab({ tab, isActive, pillReady, as, tabRef, onSelect }: CategoryTabProps) {
  const className = clsx(
    tabStyles,
    isActive ? ["text-white", !pillReady && tab.fill] : "hover:bg-brand-peach"
  );

  if (as === "buttons") {
    return (
      <button
        ref={tabRef}
        type="button"
        aria-pressed={isActive}
        onClick={() => onSelect(tab)}
        className={className}
      >
        {tab.label}
      </button>
    );
  }
  return (
    <Link
      ref={tabRef}
      href={tab.href}
      aria-current={isActive ? "page" : undefined}
      onClick={(event) => {
        if (opensElsewhere(event)) return;
        event.preventDefault();
        onSelect(tab);
      }}
      className={className}
    >
      {tab.label}
    </Link>
  );
}
