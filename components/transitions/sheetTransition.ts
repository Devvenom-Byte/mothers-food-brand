import type { SheetDirection } from "@/lib/pageTransition";
import { waitForRouteChange } from "@/components/transitions/routeChange";

// The classes that pop a card forward (keyframes in tailwind.config.ts). transition-none stops
// the press's spring-back: a running transition would hide the animation (CSS gives
// transitions priority over animations).
const popClasses = ["animate-card-pop", "transition-none"];
let running = false;

export const isSheetTransitionRunning = () => running;

// Puts everything back: after a transition, and when the browser restores a page from its
// back/forward cache mid-transition.
export function resetSheetTransition() {
  running = false;
  delete document.documentElement.dataset.pageTransition;
  document
    .querySelectorAll(`.${popClasses[0]}`)
    .forEach((card) => card.classList.remove(...popClasses));
}

function popCard(card: Element): Promise<void> {
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      card.removeEventListener("animationend", onEnd);
      resolve();
    };
    const onEnd = (event: Event) => {
      if (event.target === card) finish();
    };
    // Backup in case animationend never fires.
    const timer = setTimeout(finish, 400);
    card.addEventListener("animationend", onEnd);
    card.classList.add(...popClasses);
  });
}

type SheetTransitionOptions = {
  direction: SheetDirection;
  // The dish card to pop first (opening a dish only).
  card: Element | null;
  targetPathname: string;
  navigate: () => void;
  // Runs once the new page has rendered, before it is shown (e.g. scrolling to a card).
  afterRender?: () => void;
};

// Step 1: the card pops forward. Step 2: the new page slides up over the old one ("down":
// the old page slides away). globals.css styles the slide from data-page-transition on
// <html>; the sticky header has its own view-transition-name, so it stays put.
export async function playSheetTransition({
  direction,
  card,
  targetPathname,
  navigate,
  afterRender
}: SheetTransitionOptions) {
  running = true;
  const startPathname = location.pathname;
  try {
    if (card) await popCard(card);
    // The visitor pressed Back or clicked elsewhere during the pop: respect that instead.
    if (location.pathname !== startPathname) return;

    document.documentElement.dataset.pageTransition = direction;
    const transition = document.startViewTransition(async () => {
      const rendered = waitForRouteChange(targetPathname);
      navigate();
      // Too slow to render: skip the slide rather than slide the old page over itself.
      if (await rendered) afterRender?.();
      else transition.skipTransition();
    });
    await transition.finished.catch(() => undefined);
  } catch {
    // If the transition itself fails, still take the visitor where they clicked.
    navigate();
  } finally {
    resetSheetTransition();
  }
}
