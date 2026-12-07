import { howItWorksHeading, howItWorksSteps } from "@/data/howItWorksSteps";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepCard } from "@/components/home/StepCard";

// Staggered entrance — index maps to step position; extra steps fall back to no delay.
const animationClasses = [
  "animate-fade-rise",
  "animate-fade-rise animate-delay-200",
  "animate-fade-rise animate-delay-400"
];

export function HowItWorks() {
  return (
    // "Market Stall" style (owner pick, 2026-12-07): a flat sand block between charcoal edges
    // (charcoal text 11:1).
    <section className="border-y-stall border-brand-charcoal bg-brand-sand py-16 sm:py-20">
      <Container className="space-y-12">
        <SectionHeading align="center" {...howItWorksHeading} />

        {/* An ordered list, because the steps are a sequence. */}
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {howItWorksSteps.map((step, index) => (
            <StepCard
              key={step.number}
              step={step}
              animationClass={animationClasses[index] ?? "animate-fade-rise"}
              showConnector={index < howItWorksSteps.length - 1}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}
