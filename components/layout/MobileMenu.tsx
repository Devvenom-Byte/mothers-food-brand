"use client";
import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { focusRing } from "@/components/ui/focusRing";
import { NavLink } from "@/components/layout/NavLink";
import { useDismiss, type DismissReason } from "@/components/layout/useDismiss";
import { navLinks, siteLabels } from "@/data/site";

const panelId = "mobile-menu";

type MobileMenuProps = {
  // The "Order Now" button, rendered on the server and passed in.
  cta: ReactNode;
};

// Menu button and drop-down panel for screens below md, where the inline nav is hidden.
export function MobileMenu({ cta }: MobileMenuProps) {
  const pathname = usePathname();
  // The page the menu was opened on: navigating anywhere else closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  // Forgotten once the page changes, so coming back to it (Back, Forward) finds it closed.
  if (openOn !== null && openOn !== pathname) setOpenOn(null);
  const isOpen = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const dismiss = useCallback((reason: DismissReason) => {
    setOpenOn(null);
    // Escape returns focus to the button that opened the menu.
    if (reason === "escape") toggleRef.current?.focus();
  }, []);
  useDismiss(isOpen, menuRef, dismiss);

  // Any link tap closes the panel, including links to the current page.
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) setOpenOn(null);
  };

  return (
    <div ref={menuRef} className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        data-scroll="header-item"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? siteLabels.closeMenu : siteLabels.openMenu}
        onClick={() => setOpenOn(isOpen ? null : pathname)}
        className={clsx(
          "flex h-11 w-11 items-center justify-center rounded-full bg-brand-charcoal text-brand-cream",
          focusRing
        )}
      >
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          aria-hidden="true"
        >
          {isOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {/* Hangs full-width from the sticky header, over its charcoal bottom edge, so it redraws
          that line itself. It scrolls on its own if a short screen can't fit it (phones held
          sideways). No display class here: it would override the `hidden` attribute. */}
      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-theme(spacing.header))] overflow-y-auto border-y-stall border-brand-charcoal bg-brand-cream"
      >
        <nav
          aria-label={siteLabels.mainNav}
          onClick={closeOnLinkClick}
          className="flex flex-col px-4 py-4 sm:px-6"
        >
          {navLinks.map((link) => (
            <NavLink key={link.href} link={link} variant="menu" />
          ))}
          {cta}
        </nav>
      </div>
    </div>
  );
}
