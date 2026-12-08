// Shared shapes used across /data and components.

// A labelled link: navigation items, CTAs, contact routes.
export type LinkItem = { label: string; href: string };

// A short message with one way forward: empty states, not-found pages.
export type MessageContent = { title: string; body: string; cta: LinkItem };

// Eyebrow, title and optional description for a section — rendered by SectionHeading.
export type SectionHeadingContent = {
  eyebrow?: string;
  title: string;
  description?: string;
};

// A photo that decorates a section (screen readers skip it). A file in public/images, credited
// in data/imageCredits.ts; a stock photo is labelled "Illustrative photo" on the site.
export type DecorativePhoto = { src: `/images/${string}`; illustrative: boolean };
