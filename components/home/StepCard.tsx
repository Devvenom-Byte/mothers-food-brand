import type { HowItWorksStep } from "@/data/howItWorksSteps";
import { StepIcon } from "@/components/home/StepIcon";
import { cn } from "@/lib/cn";
import { Sticker } from "@/components/ui/Sticker";

type StepCardProps = {
  step: HowItWorksStep;
  animationClass?: string;
  showConnector?: boolean;
};

export function StepCard({ step, animationClass, showConnector = false }: StepCardProps) {
  return (
    // A stall card: charcoal outline and hard shadow, like the product cards.
    <li
      className={cn(
        "relative flex flex-col items-center rounded-2xl border-stall border-brand-charcoal bg-brand-linen p-6 text-center shadow-stamp lg:p-8",
        animationClass
      )}
    >
      {/*
        Dashed connector to the next step, desktop only, spanning the gap between cards.
        Positions count from inside the card's 3px outline: left +3px reaches its outer edge,
        w-8 matches the grid's gap-8, and top = padding (24px, 32px at lg) + 28px half-circle
        - 1.5px half line, so the line is centred on the number.
      */}
      {showConnector && (
        <span
          aria-hidden="true"
          className="absolute left-[calc(100%+3px)] top-[50.5px] hidden w-8 border-t-stall border-dashed border-brand-charcoal md:block lg:top-[58.5px]"
        />
      )}
      <Sticker shape="number" className="mb-5 -rotate-6">
        {step.number}
      </Sticker>
      <StepIcon icon={step.icon} className="mb-4 h-8 w-8 text-brand-charcoal/70" />
      <h3 className="font-heading text-xl text-brand-charcoal">{step.title}</h3>
      <p className="mt-2 font-body text-base leading-relaxed text-brand-charcoal/80">
        {step.description}
      </p>
    </li>
  );
}
