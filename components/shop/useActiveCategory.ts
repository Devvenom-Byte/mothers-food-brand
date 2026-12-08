import { useState } from "react";
import type { ProductCategory } from "@/data/products";

// The menu's active category. On the shop, `urlCategory` is the one in the address bar: it
// wins when the menu appears (Back can bring the page back with a stale `initial`), and a later
// navigation that changes it (e.g. the header's Shop link) moves the tabs too. The homepage
// passes undefined and keeps its own choice.
export function useActiveCategory(
  initial: ProductCategory | null,
  urlCategory: ProductCategory | null | undefined
) {
  const [active, setActive] = useState(urlCategory !== undefined ? urlCategory : initial);
  const [seenUrlCategory, setSeenUrlCategory] = useState(urlCategory);
  if (urlCategory !== seenUrlCategory) {
    setSeenUrlCategory(urlCategory);
    if (urlCategory !== undefined) setActive(urlCategory);
  }
  return [active, setActive] as const;
}
