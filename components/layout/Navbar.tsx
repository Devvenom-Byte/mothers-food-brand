import Link from "next/link";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { focusRing } from "@/components/ui/focusRing";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { headerCta, navLinks, siteLabels, siteName } from "@/data/site";

// Theme H "Bold" (owner pick, 2026-12-08): a cream bar with a charcoal edge on every page
// (charcoal text 15:1). A Server Component: only the links that mark the current page and the
// phone menu run in the browser.
// Where the browser can tie animation to scrolling, the bar slims as you scroll and a chilli
// line along its bottom edge fills as you read down the page (globals.css, data-scroll). The
// slimming moves each item rather than the whole row, so the phone menu's panel still hangs
// from the header itself.
export function Navbar() {
  return (
    <header
      data-scroll="header"
      className="sticky top-0 z-20 border-b-stall border-brand-charcoal bg-brand-cream [view-transition-name:site-header]"
    >
      <Container className="flex h-header items-center justify-between gap-4">
        <Link
          href="/"
          data-scroll="header-item"
          className={cn(
            "-my-2 flex items-center gap-2.5 rounded-sm py-2 text-xl font-extrabold tracking-[-0.03em] sm:text-2xl",
            focusRing
          )}
        >
          <span
            aria-hidden="true"
            className="h-5 w-5 shrink-0 rounded-full border-stall border-brand-charcoal bg-brand-saffron"
          />
          {siteName}
        </Link>
        <nav
          aria-label={siteLabels.mainNav}
          data-scroll="header-item"
          className="hidden items-center gap-5 md:flex"
        >
          {navLinks.map((link) => (
            <NavLink key={link.href} link={link} variant="bar" />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* On phones it lives in the menu. */}
          <div data-scroll="header-item" className="hidden md:block">
            <Button href={headerCta.href}>{headerCta.label}</Button>
          </div>
          <MobileMenu
            cta={
              <Button href={headerCta.href} className="mt-3 w-full">
                {headerCta.label}
              </Button>
            }
          />
        </div>
      </Container>
      <span
        aria-hidden="true"
        data-scroll="progress"
        className="absolute inset-x-0 -bottom-[3px] hidden h-[3px] origin-left bg-brand-chilli"
      />
    </header>
  );
}
