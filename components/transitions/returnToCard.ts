import { settleReveals } from "@/components/motion/reveal";

// "Back to Dishes" returns to the card the visitor opened (owner pick, 2026-12-07), as if the
// menu had waited under the dish page. Keyboard focus goes to that card's link, so keyboard
// and screen reader users carry on from the same place. Returns the card, so the dish photo
// can fly back onto it.
export function showCard(dishHref: string): Element | null {
  const link = document.querySelector<HTMLAnchorElement>(
    `[data-sheet-card] a[href="${CSS.escape(dishHref)}"]`
  );
  const card = link?.closest("[data-sheet-card]");
  if (!link || !card) {
    window.scrollTo(0, 0);
    return null;
  }
  card.scrollIntoView({ block: "center" });
  link.focus({ preventScroll: true });
  // The menu was waiting under the sheet: the cards in view are there already, not rising in.
  settleReveals();
  return card;
}
