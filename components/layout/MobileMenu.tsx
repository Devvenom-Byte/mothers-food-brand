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
  const menuRef = useRef<HTMLDivElement>(null);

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

  // A tap outside the button and panel closes the menu, like any drop-down. Without it, a dish
  // card tapped below the open panel would pop and slide with the menu still covering it.
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  // Any link tap closes the panel — including links to the current page,
  // where the route doesn't change and the remount wouldn't happen.
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) setIsOpen(false);
  };

  return (
    <div ref={menuRef} className="md:hidden">
      {/* Charcoal button on the cream header ("Market Stall" style). */}
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-charcoal text-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal"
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

      {/* Positioned against the sticky header, so it drops down full-width beneath it. It starts
          on top of the header's bottom edge, so it redraws that charcoal line itself.
          No display class here — it would override the `hidden` attribute. */}
      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-y-stall border-brand-charcoal bg-brand-cream"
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
              className="rounded-lg px-2 py-3 text-base font-bold text-brand-charcoal hover:bg-brand-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-charcoal aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
          <Button href={headerCta.href} variant="lagoon" className="mt-3 w-full">
            {headerCta.label}
          </Button>
        </nav>
      </div>
    </div>
  );
}
