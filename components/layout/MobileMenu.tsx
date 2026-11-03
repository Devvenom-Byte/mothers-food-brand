"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { headerCta, navLinks } from "@/data/site";

const panelId = "mobile-menu";

type MobileMenuProps = {
  // Current route, used to mark the active link. The Navbar also keys this component
  // on the pathname, so navigating remounts it closed.
  pathname: string;
};

// Menu button and drop-down panel for screens below md, where the inline nav is hidden.
export function MobileMenu({ pathname }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Any link tap closes the panel — including links to the current page,
  // where the route doesn't change and the remount wouldn't happen.
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) setIsOpen(false);
  };

  return (
    <div className="md:hidden">
      {/* Soft dark backing keeps the white icon visible over the bright hero sky. */}
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-black/25 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

      {/* Positioned against the sticky header, so it drops down full-width beneath it.
          No display class here — it would override the `hidden` attribute. */}
      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-t border-white/10 bg-brand-charcoal shadow-soft"
      >
        <nav
          aria-label="Main"
          onClick={closeOnLinkClick}
          className="flex flex-col px-4 py-4 sm:px-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="rounded-lg px-2 py-3 text-base font-medium text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {link.label}
            </Link>
          ))}
          <Button
            href={headerCta.href}
            variant="outline-light"
            className="mt-3 w-full focus-visible:outline-white"
          >
            {headerCta.label}
          </Button>
        </nav>
      </div>
    </div>
  );
}
