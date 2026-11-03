import { heroContent, type HeroContent } from "@/data/hero";
import { HeroBackdrop } from "@/components/home/HeroBackdrop";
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
    // The gradient also shows while the photo loads, so the hero never flashes blank.
    // -mt-header slides the hero up under the sticky, transparent header, so the hero must be
    // the first section on its page; pt-header keeps the text centred in the space below it.
    // svh: the visible height on phones while the browser bars show.
    <section className="relative -mt-header flex min-h-svh w-full items-center justify-center overflow-hidden bg-gradient-to-b from-brand-sky via-brand-sunset to-brand-coral pt-header">
      <HeroBackdrop image={backgroundImage} />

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

        <p className="animate-fade-rise animate-delay-200 mt-6 max-w-2xl font-body text-base text-brand-cream sm:text-lg md:text-xl">
          {subtext}
        </p>

        {/* White focus rings, because the default charcoal ring is hard to see on the dark overlay.
            The thin soft-white edge separates the buttons from the similarly dark photo (5.9:1). */}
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
