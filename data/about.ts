import type { SectionHeadingContent } from "@/lib/types";

export type AboutContent = SectionHeadingContent & {
  paragraphs: string[];
  signOff: { name: string; role: string };
  // null until a real photo exists (a branded placeholder renders instead).
  // A photo always needs alt text, so src and alt are required together.
  image: { src: string; alt: string } | null;
};

/*
  TODO (owner): add the facts only the family can confirm, then update the copy:
  - Cook's name and how she'd like to be credited (signOff.name)
  - How the Mauritian and Pakistani sides of the family came together
  - Roughly how long she has cooked these dishes
  - Town or area served (area only, never a street)
  - Confirm "every dish on this menu is one I make for my own family" is true
  - Confirm the sign-off role, e.g. "Founder & cook" if she founded the business
  - Real photo: portrait in the kitchen by window light, saved to
    public/images/about-cook.jpg, with alt text describing her and the dish
*/
export const aboutContent: AboutContent = {
  eyebrow: "Meet the Cook",
  title: "Mauritian and Pakistani, cooked the way I cook at home",
  paragraphs: [
    "Every dish on this menu is one I make for my own family: the biryani, the pakoras, the tres leches cake. Nothing is made any differently for you.",
    "My kitchen brings two food traditions together, the fragrant, layered cooking of Mauritius and the bold masalas of Pakistan. They share my stove at home, and now they can share your table.",
    "Whatever you order, I hope it tastes like a meal at home."
  ],
  signOff: { name: "Mum", role: "The cook behind the menu" },
  image: null
};
