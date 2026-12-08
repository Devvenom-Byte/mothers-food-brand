import { useEffect, type RefObject } from "react";

export type DismissReason = "escape" | "outside";

// Closes a drop-down or drawer the way people expect: Escape, a tap outside it, or Tab moving
// focus out of it. Without the last one, keyboard focus would land on things hidden under the
// open panel (WCAG 2.4.11). Pass a stable onDismiss (useCallback).
export function useDismiss(
  isOpen: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onDismiss: (reason: DismissReason) => void
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!isOpen || !container) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss("escape");
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!container.contains(event.target as Node)) onDismiss("outside");
    };
    // relatedTarget is where focus went. It's null when the whole window loses focus (switching
    // apps), which shouldn't close anything.
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && !container.contains(next)) onDismiss("outside");
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("focusout", onFocusOut);
    };
  }, [isOpen, containerRef, onDismiss]);
}
