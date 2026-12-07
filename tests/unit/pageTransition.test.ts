import { describe, expect, it } from "vitest";
import { shouldAnimateNavigation, type NavigationContext } from "@/lib/pageTransition";

const plain: NavigationContext = {
  prefersReducedMotion: false,
  supportsViewTransitions: true,
  samePathname: false
};

describe("shouldAnimateNavigation", () => {
  it("animates a plain navigation in a supporting browser", () => {
    expect(shouldAnimateNavigation(plain)).toBe(true);
  });

  it.each<[string, Partial<NavigationContext>]>([
    ["reduced motion is on", { prefersReducedMotion: true }],
    ["the browser has no view transitions", { supportsViewTransitions: false }],
    ["only the query changes", { samePathname: true }]
  ])("leaves a normal navigation when %s", (_, change) => {
    expect(shouldAnimateNavigation({ ...plain, ...change })).toBe(false);
  });
});
