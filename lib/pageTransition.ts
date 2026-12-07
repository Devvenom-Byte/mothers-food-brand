// Owner pick 2B (2026-12-07): tapping a dish card pops it forward, then the dish page slides
// up like a sheet; "Back to …" slides it down again. This decides when a navigation gets the
// animation; anything else is a normal navigation. Next's Link has already filtered out
// new-tab clicks, downloads and external links before this is asked.
export type SheetDirection = "up" | "down";

export type NavigationContext = {
  prefersReducedMotion: boolean;
  supportsViewTransitions: boolean;
  // Same path (only the query changes): there's no new page to slide in.
  samePathname: boolean;
};

export function shouldAnimateNavigation({
  prefersReducedMotion,
  supportsViewTransitions,
  samePathname
}: NavigationContext): boolean {
  return supportsViewTransitions && !prefersReducedMotion && !samePathname;
}
