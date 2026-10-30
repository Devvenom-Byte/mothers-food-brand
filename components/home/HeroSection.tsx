import Image from "next/image";
import { heroContent, type HeroContent } from "@/data/hero";
import { PalmSilhouettes } from "@/components/home/PalmSilhouettes";
import { Button } from "@/components/ui/Button";

type HeroSectionProps = {
  // Defaults to the homepage hero; other pages can pass their own content.
  content?: HeroContent;
};

export function HeroSection({ content = heroContent }: HeroSectionProps) {
  const { headline, subtext, primaryCta, secondaryCta, backgroundImage } = content;
  const [firstBeat, secondBeat] = headline.split("...");

  return (
    // The sky gradient is the scene until a real photo is set in data/hero.ts.
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-brand-sky via-brand-sunset to-brand-coral">
      {backgroundImage && (
        <Image src={backgroundImage} alt="" fill priority sizes="100vw" className="object-cover" />
      )}
      {/* Decorative sun with a soft glow. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[28%] top-[10%] z-[1] h-[120px] w-[120px] rounded-full bg-[#FFD700] shadow-[0_0_80px_40px_rgba(255,215,0,0.4)]"
      />
      {/*
        TODO (Phase 6): Replace these placeholder SVG palms with a hand-crafted
        illustration or real image, with green leaf canopies (brand-fresh or a
        brighter tropical green) for brightness and realism.
      */}
      <PalmSilhouettes />
      {/* Dark overlay at /40 keeps cream text legible while the tropical brightness shows through. */}
      <div className="absolute inset-0 z-[2] bg-[#1a0f08]/40" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center sm:px-8">
        <h1 className="animate-fade-rise font-heading text-4xl leading-tight tracking-tight text-brand-cream sm:text-5xl md:text-6xl lg:text-7xl">
          {firstBeat}
          {secondBeat !== undefined && (
            <>
              <span aria-hidden="true">…</span>
              <br />
              {secondBeat}
            </>
          )}
        </h1>

        <p className="animate-fade-rise animate-delay-200 mt-6 max-w-2xl font-body text-base text-brand-cream/80 sm:text-lg md:text-xl">
          {subtext}
        </p>

        {/* White focus rings — the default charcoal ring is hard to see on the dark overlay. */}
        <div className="animate-fade-rise animate-delay-400 mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button
            href={primaryCta.href}
            variant="accent"
            size="lg"
            className="focus-visible:outline-white"
          >
            {primaryCta.label}
          </Button>
          <Button
            href={secondaryCta.href}
            variant="fresh"
            size="lg"
            className="focus-visible:outline-white"
          >
            {secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
