import { navLinks } from "@/data/site";

// Kept separate from data/site.ts: the Navbar is a client component, and anything
// it imports ships to the browser. The footer renders on the server only.
export const footerContent = {
  tagline: "Homemade Mauritian and Pakistani comfort food for family tables and celebrations.",
  quickLinksHeading: "Quick Links",
  // Footer links skip Home — the brand name in the header already goes there.
  quickLinks: navLinks.filter((link) => link.href !== "/"),
  orderingHeading: "Ordering",
  // TODO (Phase 4): revisit once checkout exists — confirmation happens after checkout.
  orderingNote: "Made to order. Collection and local delivery windows confirmed after checkout."
};
