import Link from "next/link";
import { Button } from "@/components/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-brand-sand/80 bg-brand-cream/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-brand-charcoal">
          Mother's Food Brand
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-charcoal/90 transition hover:text-brand-spice"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button href="/shop" className="hidden sm:inline-flex">
          Order Now
        </Button>
      </div>
    </header>
  );
}
