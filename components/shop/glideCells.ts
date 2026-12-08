// The menu's glide (theme H motion, owner pick 2026-12-08): when a tab filters the menu, the
// cards slide to their new places instead of jumping. Each cell is named only while the glide
// runs: a lasting name would pull every card out of the page's other transitions (the dish
// sheet). With reduced motion, or no view transitions, the update simply happens.

// Counts glides, so a glide cut short by a newer one (a quick second tap) doesn't clear the
// names the newer one has just set.
let latest = 0;

const canGlide = () =>
  typeof document.startViewTransition === "function" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function nameCells(cells: HTMLElement[]) {
  cells.forEach((cell, index) => {
    cell.style.setProperty("view-transition-name", `dish-card-${index}`);
    cell.style.setProperty("view-transition-class", "dish-card");
  });
}

function unnameCells(cells: HTMLElement[]) {
  cells.forEach((cell) => {
    cell.style.removeProperty("view-transition-name");
    cell.style.removeProperty("view-transition-class");
  });
}

// Runs `update` (which must change the page synchronously) as a glide of these cells.
export function glideCells(cells: HTMLElement[], update: () => void) {
  if (!canGlide() || cells.length === 0) {
    update();
    return;
  }
  const glide = ++latest;
  nameCells(cells);
  const clear = () => {
    if (glide === latest) unnameCells(cells);
  };
  document.startViewTransition(update).finished.then(clear, clear);
}
