import type { HowItWorksStep } from "@/data/howItWorksSteps";
import { Sticker } from "@/components/ui/Sticker";

type StepCardProps = {
  step: HowItWorksStep;
  // Its reveal delay, so the steps arrive one after another.
  delayClass?: string;
};

// One step: a saffron number sticker that stamps down when the step scrolls into view
// (globals.css, data-stamp), then its title and description.
export function StepCard({ step, delayClass }: StepCardProps) {
  return (
    <li data-reveal className={delayClass}>
      <span data-stamp className="inline-block">
        <Sticker shape="number">{step.number}</Sticker>
      </span>
      <h3 className="mt-4 text-[1.5625rem] font-extrabold tracking-[-0.02em]">{step.title}</h3>
      <p className="mt-1.5 text-base leading-relaxed text-white/90">{step.description}</p>
    </li>
  );
}
