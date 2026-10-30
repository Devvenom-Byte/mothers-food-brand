export type CtaLink = { label: string; href: string };

export type FinalCtaContent = {
  title: string;
  body: string;
  primaryCta: CtaLink;
  // Optional second route (WhatsApp, Instagram or phone). Renders nothing while null,
  // so the site never shows a link nobody is answering.
  contact: CtaLink | null;
};

/*
  TODO (owner): provide one contact route to enable the contact link, e.g.
  contact: { label: "Ask Mum a question on WhatsApp", href: "https://wa.me/44..." }
  A privacy notice is needed before collecting messages (Phase 3).
  Keep "Mum" in step with the sign-off name in data/about.ts.
*/
export const finalCta: FinalCtaContent = {
  title: "There's always a seat at our table",
  body: "Biryani for Sunday lunch or a milk cake for a birthday: tell us your date and Mum will start cooking.",
  primaryCta: { label: "See the Menu", href: "/shop" },
  contact: null
};
