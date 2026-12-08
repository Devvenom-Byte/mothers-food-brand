"use client";
import type { ComponentProps } from "react";
import { useSearchParams } from "next/navigation";
import { singleSlug } from "@/lib/menuFilter";
import { MenuFilter } from "@/components/shop/MenuFilter";

type ShopMenuFilterProps = Omit<ComponentProps<typeof MenuFilter>, "urlCategory">;

// The shop's menu, kept in step with the ?category= in the address bar. Only the shop uses it:
// reading the address needs a page rendered per request, which the shop is and the homepage
// isn't.
export function ShopMenuFilter(props: ShopMenuFilterProps) {
  const slug = singleSlug(useSearchParams().getAll("category"));
  const urlCategory =
    props.tabs.find((tab) => tab.slug !== null && tab.slug === slug)?.value ?? null;
  return <MenuFilter {...props} urlCategory={urlCategory} />;
}
