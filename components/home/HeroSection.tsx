import Image from "next/image";
import { heroContent, type HeroContent } from "@/data/hero";
import { PalmSilhouettes } from "@/components/home/PalmSilhouettes";
import { categoryStyles } from "@/components/products/categoryStyles";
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
      {/* Decorative sun above the dark overlay (z-[3]) so it stays golden. A warm gold with a
          softer glow, set high and to the side so the glow doesn't sit behind the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[6%] z-[3] h-20 w-20 rounded-full bg-[#FFC94D] shadow-[0_0_60px_30px_rgba(255,201,77,0.25)] sm:h-[120px] sm:w-[120px]"
      />
      {/*
        TODO (Phase 6): Replace these placeholder SVG palms with a hand-crafted
        illustration or real image, with green leaf canopies (a bright tropical
        green, added as a brand token) for brightness and realism.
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

        {/* White focus rings, because the default charcoal ring is hard to see on the dark overlay.
            The thin soft-white edge separates the buttons from the similarly dark sky (3.3:1). */}
        <div className="animate-fade-rise animate-delay-400 mt-8 flex flex-wrap items-center justify-center gap-4">
          {/* Each button takes its category's colour, so swapping them in data keeps them right. */}
          <Button
            href={primaryCta.href}
            variant={categoryStyles[primaryCta.category].button}
            size="lg"
            className="ring-1 ring-white/70 focus-visible:outline-white"
          >
            {primaryCta.label}
          </Button>
          <Button
            href={secondaryCta.href}
            variant={categoryStyles[secondaryCta.category].button}
            size="lg"
            className="ring-1 ring-white/70 focus-visible:outline-white"
          >
            {secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
