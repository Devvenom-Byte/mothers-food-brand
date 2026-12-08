import { useLayoutEffect, useRef, useState } from "react";

// Places a pill behind the active tab and slides it when the tab changes (theme H motion,
// owner pick 2026-12-08). The tabs' sizes depend on the font, and they can wrap onto a second
// row on a narrow screen, so the pill is measured and set on the element directly, and measured
// again whenever a tab or the row changes size.
// `ready` turns true once the pill is in place. Until then the active tab paints its own
// colour, so the first paint (and visitors without JavaScript) still show which tab is on, and
// the pill never slides in from the corner.
export function useSlidingPill(activeIndex: number) {
  const tabRefs = useRef<(HTMLElement | null)[]>([]);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const place = () => {
      const tab = tabRefs.current[activeIndex];
      const pill = pillRef.current;
      if (!tab || !pill) return;
      pill.style.width = `${tab.offsetWidth}px`;
      pill.style.height = `${tab.offsetHeight}px`;
      pill.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
    };
    place();
    // Measuring needs the layout, so this can only follow the first paint's markup.
    setReady(true);

    const observer = new ResizeObserver(place);
    tabRefs.current.forEach((tab) => tab && observer.observe(tab));
    const row = pillRef.current?.parentElement;
    if (row) observer.observe(row);
    return () => observer.disconnect();
  }, [activeIndex]);

  return { tabRefs, pillRef, ready };
}
