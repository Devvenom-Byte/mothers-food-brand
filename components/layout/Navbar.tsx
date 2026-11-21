"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { headerCta, navLinks, siteName } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // { passive: true } tells the browser this listener won't block scrolling — a performance hint.
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Cleanup: remove the listener when the component unmounts to avoid memory leaks.
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Over the homepage hero photo, a soft dark scrim until the visitor scrolls. Everywhere else
  // the bar is solid dark brown from the start (owner pick, 2026-11-21): on the sky-blue page
  // top the scrim left white text at about 2.5:1.
  const solid = scrolled || pathname !== "/";
  const bgClass = solid
    ? "bg-brand-charcoal/90 backdrop-blur-sm border-b border-white/10"
    : "bg-gradient-to-b from-black/50 to-transparent";

  return (
    <header className={cn("sticky top-0 z-20 transition-colors duration-300", bgClass)}>
      <Container className="flex h-header items-center justify-between">
        <Link href="/" className="font-heading text-lg font-semibold tracking-tight text-white">
          {siteName}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="-my-3 py-3 text-sm font-medium text-white transition-colors duration-200 hover:text-white/70"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* Outlined over the hero, filled once scrolled. White focus ring — the default
              charcoal ring is invisible on this dark header. On phones it lives in the menu. */}
          <Button
            href={headerCta.href}
            variant={scrolled ? "primary" : "outline-light"}
            className="hidden focus-visible:outline-white md:inline-flex"
          >
            {headerCta.label}
          </Button>
          {/* Keyed on the route so navigating remounts the menu closed. */}
          <MobileMenu key={pathname} pathname={pathname} />
        </div>
      </Container>
    </header>
  );
}
