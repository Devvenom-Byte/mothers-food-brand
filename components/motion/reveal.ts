// Scroll reveals (theme H "Smooth" motion, owner pick 2026-12-08). An element marked
// `data-reveal` rises into view the first time it scrolls onto the screen. ScrollReveal sets
// `data-reveal-state`; globals.css animates it, and skips the animation for reduced motion.
// - waiting: started below the screen, hidden until it arrives
// - shown: on screen (or was already when the page loaded)
// - settled: shown at once, with no animation
export const revealSelector = "[data-reveal]";

const isOnScreen = (element: Element) => {
  const box = element.getBoundingClientRect();
  return box.top < window.innerHeight && box.bottom > 0;
};

// Shows whatever is on screen now, with no animation. Used when the dish page slides back down
// onto the menu: the card it lands on must already be there.
export function settleReveals() {
  document.querySelectorAll('[data-reveal-state="waiting"]').forEach((element) => {
    if (isOnScreen(element)) element.setAttribute("data-reveal-state", "settled");
  });
}

// Sorts new reveal elements into waiting (below the screen) or shown, and returns the waiting
// ones for the caller to watch. `showAll` shows them all at once: a page brought back by the
// browser's Back or Forward was seen already, and its scroll position isn't restored yet.
export function sortNewReveals({ showAll = false } = {}): Element[] {
  const waiting: Element[] = [];
  document.querySelectorAll(`${revealSelector}:not([data-reveal-state])`).forEach((element) => {
    const below = !showAll && element.getBoundingClientRect().top >= window.innerHeight;
    element.setAttribute("data-reveal-state", below ? "waiting" : "shown");
    if (below) waiting.push(element);
  });
  return waiting;
}
