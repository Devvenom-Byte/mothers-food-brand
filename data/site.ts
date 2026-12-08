import type { LinkItem } from "@/lib/types";

// Site-wide brand details and navigation. Imported by the client-side nav links and phone
// menu, so keep this small — page and footer copy belong in their own data files.
export const siteName = "Mother's Food Brand";

export const navLinks: LinkItem[] = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const headerCta: LinkItem = { href: "/shop", label: "Order Now" };

// Screen-reader names for the site chrome, and the skip link's text.
export const siteLabels = {
  mainNav: "Main",
  skipToContent: "Skip to content",
  openMenu: "Open menu",
  closeMenu: "Close menu"
};
