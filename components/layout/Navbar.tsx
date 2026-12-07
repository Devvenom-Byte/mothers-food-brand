"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { headerCta, navLinks, siteName } from "@/data/site";

// "Market Stall" style (owner pick, 2026-12-07): a solid cream bar with a charcoal edge on every
// page (charcoal text 14:1). It no longer floats over the hero, so it needs no scroll state.
export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b-stall border-brand-charcoal bg-brand-cream [view-transition-name:site-header]">
      <Container className="flex h-header items-center justify-between">
        <Link
          href="/"
          className="rounded-sm font-heading text-lg text-brand-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal"
        >
          {siteName}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="-my-3 rounded-sm py-3 text-base font-bold text-brand-charcoal underline-offset-4 transition-colors duration-200 hover:text-brand-lagoon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* On phones it lives in the menu. */}
          <Button href={headerCta.href} variant="lagoon" className="hidden md:inline-flex">
            {headerCta.label}
          </Button>
          {/* Keyed on the route so navigating remounts the menu closed. */}
          <MobileMenu key={pathname} pathname={pathname} />
        </div>
      </Container>
    </header>
  );
}
