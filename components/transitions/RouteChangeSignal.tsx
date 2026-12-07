"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { notifyRouteChange } from "@/components/transitions/routeChange";
import { resetSheetTransition } from "@/components/transitions/sheetTransition";

// Tells a running page transition that the new page has rendered (see routeChange.ts).
export function RouteChangeSignal() {
  const pathname = usePathname();

  useEffect(() => {
    notifyRouteChange(pathname);
  }, [pathname]);

  // A page restored from the browser's back/forward cache could still be mid-transition.
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) resetSheetTransition();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return null;
}
