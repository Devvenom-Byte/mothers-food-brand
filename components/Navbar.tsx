"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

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
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">
          Mother&apos;s Food Brand
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white transition-colors duration-200 hover:text-white/70"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {/* White focus ring — the default charcoal ring is invisible on this dark header. */}
        <Button
          href="/shop"
          className={cn(
            "hidden focus-visible:outline-white sm:inline-flex",
            !scrolled && "border border-white bg-transparent text-white hover:bg-white/10"
          )}
        >
          Order Now
        </Button>
      </div>
    </header>
  );
}
