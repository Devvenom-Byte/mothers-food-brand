import type { SheetDirection } from "@/lib/pageTransition";
import { waitForRouteChange } from "@/components/transitions/routeChange";

// The classes that pop a card forward (keyframes in tailwind.config.ts). transition-none stops
// the press's spring-back: a running transition would hide the animation (CSS gives
// transitions priority over animations).
const popClasses = ["animate-card-pop", "transition-none"];
// The dish photo flies between its card and the dish page (theme H motion, owner pick
// 2026-12-08). The dish page's photo takes this name from globals.css during a transition; a
// card's photo is given it here, only while it is the one taking off or landing.
const photoName = "dish-photo";
const cardPhoto = '[data-dish-photo="card"]';
let running = false;

export const isSheetTransitionRunning = () => running;

function namePhoto(card: Element | null) {
  card?.querySelector<HTMLElement>(cardPhoto)?.style.setProperty("view-transition-name", photoName);
}

// Puts everything back: after a transition, and when the browser restores a page from its
// back/forward cache mid-transition.
export function resetSheetTransition() {
  running = false;
  delete document.documentElement.dataset.pageTransition;
  document
    .querySelectorAll(`.${popClasses[0]}`)
    .forEach((card) => card.classList.remove(...popClasses));
  document
    .querySelectorAll<HTMLElement>(cardPhoto)
    .forEach((photo) => photo.style.removeProperty("view-transition-name"));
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
  // Runs once the new page has rendered, before it is shown (e.g. scrolling to a card). It
  // returns the card the dish page lands back on, if any, so the photo flies home to it.
  afterRender?: () => Element | null;
};

// Step 1: the card pops forward. Step 2: the new page slides up over the old one while the
// card's photo flies into place on it ("down": the old page slides away and the photo flies
// back to its card). globals.css styles the slide from data-page-transition on <html>; the
// sticky header has its own view-transition-name, so it stays put.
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

    namePhoto(card);
    document.documentElement.dataset.pageTransition = direction;
    const transition = document.startViewTransition(async () => {
      const rendered = waitForRouteChange(targetPathname);
      navigate();
      // Too slow to render: skip the slide rather than slide the old page over itself.
      if (!(await rendered)) {
        transition.skipTransition();
        return;
      }
      // Only one element may carry the photo's name in the new page.
      card?.querySelector<HTMLElement>(cardPhoto)?.style.removeProperty("view-transition-name");
      namePhoto(afterRender?.() ?? null);
    });
    await transition.finished.catch(() => undefined);
  } catch {
    // If the transition itself fails, still take the visitor where they clicked.
    navigate();
  } finally {
    resetSheetTransition();
  }
}
