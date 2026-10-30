"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { headerCta, navLinks, siteName } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // { passive: true } tells the browser this listener won't block scrolling — a performance hint.
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Cleanup: remove the listener when the component unmounts to avoid memory leaks.
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Transparent state uses a subtle dark gradient scrim so white text stays legible
  // against the bright hero sky — fully transparent would make links invisible.
  const bgClass = scrolled
    ? "bg-brand-charcoal/90 backdrop-blur-sm border-b border-white/10"
    : "bg-gradient-to-b from-black/50 to-transparent";

  return (
    <header className={cn("sticky top-0 z-20 transition-colors duration-300", bgClass)}>
      <Container className="flex items-center justify-between py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">
          {siteName}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white transition-colors duration-200 hover:text-white/70"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {/* Outlined over the hero, filled once scrolled. White focus ring — the default
            charcoal ring is invisible on this dark header. */}
        <Button
          href={headerCta.href}
          variant={scrolled ? "primary" : "outline-light"}
          className="hidden focus-visible:outline-white sm:inline-flex"
        >
          {headerCta.label}
        </Button>
      </Container>
    </header>
  );
}
