import type { LinkItem } from "@/lib/types";

// Site-wide brand details and navigation. Imported by the client-side Navbar,
// so keep this small — page and footer copy belong in their own data files.
export const siteName = "Mother's Food Brand";

export const navLinks: LinkItem[] = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const headerCta: LinkItem = { href: "/shop", label: "Order Now" };
