"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";
import { shouldAnimateNavigation, type SheetDirection } from "@/lib/pageTransition";
import { waitForRouteChange } from "@/components/transitions/routeChange";
import { showCard } from "@/components/transitions/returnToCard";
import {
  isSheetTransitionRunning,
  playSheetTransition
} from "@/components/transitions/sheetTransition";

// replace and scroll are left out: the animated path navigates with a plain router.push().
type SheetLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate" | "replace" | "scroll" | "ref"
> & {
  href: string;
  // up: a dish card opening its page (the card, marked data-sheet-card, pops first).
  // down: back to the menu.
  direction: SheetDirection;
  // The dish page being left: the menu opens scrolled to its card instead of at the top.
  returnToCard?: string;
};

// A next/link that plays the sheet transition (owner pick 2B) when the browser supports it
// and the visitor hasn't asked for reduced motion; otherwise it's a plain link. onNavigate
// only runs for in-app navigations, after Next has let new-tab clicks and downloads through.
export function SheetLink({ href, direction, returnToCard, ...linkProps }: SheetLinkProps) {
  const router = useRouter();
  const linkRef = useRef<HTMLAnchorElement>(null);

  function handleNavigate(event: { preventDefault: () => void }) {
    // A second click while one plays (e.g. a double-click) is ignored, not queued.
    if (isSheetTransitionRunning()) {
      event.preventDefault();
      return;
    }
    const targetPathname = new URL(href, location.href).pathname;
    const animate = shouldAnimateNavigation({
      prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      supportsViewTransitions: "startViewTransition" in document,
      samePathname: targetPathname === location.pathname
    });
    // Without a card to return to, a plain navigation is all that's needed.
    if (!animate && !returnToCard) return;

    event.preventDefault();
    const afterRender = returnToCard ? () => showCard(returnToCard) : undefined;
    // scroll: false, because afterRender sets the scroll position itself.
    const navigate = () => router.push(href, { scroll: !returnToCard });
    if (!animate) {
      void waitForRouteChange(targetPathname).then((rendered) => rendered && afterRender?.());
      navigate();
      return;
    }

    // Start fetching the page now, so it loads during the card's pop.
    router.prefetch(href);
    const card =
      direction === "up" ? (linkRef.current?.closest("[data-sheet-card]") ?? null) : null;
    void playSheetTransition({
      direction,
      card,
      targetPathname,
      navigate,
      afterRender
    });
  }

  return <Link ref={linkRef} href={href} onNavigate={handleNavigate} {...linkProps} />;
}
