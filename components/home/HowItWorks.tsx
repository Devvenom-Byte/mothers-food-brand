import { howItWorksHeading, howItWorksSteps } from "@/data/howItWorksSteps";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepCard } from "@/components/home/StepCard";

// Each step rises in a beat after the one before; extra steps share the last delay.
const stepDelays = ["", "[--reveal-delay:120ms]", "[--reveal-delay:240ms]"];

// Theme H "Bold" (owner pick, 2026-12-08): a cardamom block between charcoal edges, white text
// (7.3:1). The steps rise in as they scroll into view and their numbers stamp down.
export function HowItWorks() {
  return (
    <section className="border-y-stall border-brand-charcoal bg-brand-cardamom py-16 text-white sm:py-20">
      <Container>
        <div data-reveal>
          <SectionHeading onDark {...howItWorksHeading} />
        </div>
        {/* An ordered list, because the steps are a sequence. */}
        <ol className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,15.5rem),1fr))] gap-9">
          {howItWorksSteps.map((step, index) => (
            <StepCard
              key={step.number}
              step={step}
              delayClass={stepDelays[Math.min(index, stepDelays.length - 1)]}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}
