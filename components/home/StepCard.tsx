import type { HowItWorksStep } from "@/data/howItWorksSteps";
import { StepIcon } from "@/components/home/StepIcon";
import { cn } from "@/lib/cn";

type StepCardProps = {
  step: HowItWorksStep;
  animationClass?: string;
  showConnector?: boolean;
};

export function StepCard({ step, animationClass, showConnector = false }: StepCardProps) {
  return (
    // bg-white/80 lets the tropical gradient behind show through softly.
    <li
      className={cn(
        "relative flex flex-col items-center rounded-2xl bg-white/80 p-8 text-center shadow-soft",
        animationClass
      )}
    >
      {/*
        Dashed connector to the next step, desktop only. It sits in the gap
        between cards: left-full starts at this card's right edge, w-8 matches
        the grid's gap-8, and top-[60px] = p-8 (32px) + half the circle (28px).
      */}
      {showConnector && (
        <span
          aria-hidden="true"
          className="absolute left-full top-[60px] hidden w-8 border-t-2 border-dashed border-brand-clay/60 md:block"
        />
      )}
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-turmeric text-2xl font-bold text-white">
        {step.number}
      </span>
      <StepIcon icon={step.icon} className="mb-4 h-8 w-8 text-brand-charcoal/60" />
      <h3 className="font-heading text-xl text-brand-charcoal">{step.title}</h3>
      <p className="mt-2 font-body text-base leading-relaxed text-brand-charcoal/70">
        {step.description}
      </p>
    </li>
  );
}
