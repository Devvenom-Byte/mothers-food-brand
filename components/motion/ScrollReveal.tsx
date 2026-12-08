"use client";
import { useEffect } from "react";
import { sortNewReveals } from "@/components/motion/reveal";

// How long after Back or Forward a newly rendered page counts as "brought back".
const restoreWindowMs = 1000;

// Watches every `data-reveal` element on the page (see reveal.ts) and marks it shown once it
// scrolls into view. Each new page's elements are picked up as they appear. Lives once in the
// root layout.
export function ScrollReveal() {
  useEffect(() => {
    const watched = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target.getAttribute("data-reveal-state") === "waiting") {
            entry.target.setAttribute("data-reveal-state", "shown");
          }
          observer.unobserve(entry.target);
          watched.delete(entry.target);
        }
      },
      // Reveal a little after the top edge comes on screen, so the rise is seen.
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    // Back and Forward bring back a page already seen: show it as it was, with no rise.
    let restoringUntil = 0;
    const onHistoryMove = () => (restoringUntil = performance.now() + restoreWindowMs);

    const watchNew = () => {
      // Forget elements a page change has removed, so they can be let go.
      watched.forEach((element) => {
        if (element.isConnected) return;
        observer.unobserve(element);
        watched.delete(element);
      });
      const showAll = performance.now() < restoringUntil;
      const waiting = sortNewReveals({ showAll });
      waiting.forEach((element) => {
        observer.observe(element);
        watched.add(element);
      });
    };

    watchNew();
    window.addEventListener("popstate", onHistoryMove);
    const mutations = new MutationObserver(watchNew);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("popstate", onHistoryMove);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
