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
    <section className="relative bg-brand-cream py-16 sm:py-20">
      {/* Soft tropical wash over the cream base, echoing the hero gradient. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-sky/30 via-brand-sunset/20 to-brand-coral/30"
      />

      <Container className="relative space-y-12">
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
