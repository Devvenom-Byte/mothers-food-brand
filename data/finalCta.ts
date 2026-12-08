import type { DecorativePhoto, LinkItem } from "@/lib/types";

export type FinalCtaContent = {
  title: string;
  body: string;
  primaryCta: LinkItem;
  // Optional second route (WhatsApp, Instagram or phone). Renders nothing while null,
  // so the site never shows a link nobody is answering.
  contact: LinkItem | null;
  // The tilted photo beside the words (theme H, owner pick 2026-12-08).
  photo: DecorativePhoto;
};

/*
  TODO (owner): provide one contact route to enable the contact link, e.g.
  contact: { label: "Ask Mum a question on WhatsApp", href: "https://wa.me/44..." }
  A privacy notice is needed before the contact route goes live.
  Keep "Mum" in step with the sign-off name in data/about.ts.
*/
export const finalCta: FinalCtaContent = {
  title: "Home cooking, made to order for you",
  body: "Biryani for Sunday lunch or a tres leches cake for a birthday: tell us your date and Mum will start cooking.",
  primaryCta: { label: "See the Menu", href: "/shop" },
  contact: null,
  photo: { src: "/images/dishes/chocolate-brownie.jpg", illustrative: true }
};
