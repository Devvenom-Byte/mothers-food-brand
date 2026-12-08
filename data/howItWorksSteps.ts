import type { SectionHeadingContent } from "@/lib/types";

export type HowItWorksStep = {
  number: number;
  title: string;
  description: string;
  icon: "bag" | "calendar" | "pin";
};

// No eyebrow: theme H's headings stand alone (owner pick, 2026-12-08).
export const howItWorksHeading: SectionHeadingContent = {
  title: "Order in three simple steps",
  description:
    "Fresh homemade food, made to order and delivered or collected at a time that suits you."
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: 1,
    icon: "bag",
    title: "Choose your item",
    description:
      "Browse our homemade Mauritian and Pakistani dishes and sweets. Pick whatever you'd like for your family or occasion."
  },
  {
    number: 2,
    icon: "calendar",
    title: "Pick a date",
    description:
      "Select your preferred collection or delivery date. We prepare everything fresh to order, and each dish shows how much notice it needs."
  },
  {
    number: 3,
    icon: "pin",
    title: "Collection or delivery",
    description:
      "Collect at a convenient time or have it delivered to your door. Your food arrives fresh, packed, and ready to enjoy."
  }
];
