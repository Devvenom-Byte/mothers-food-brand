import { heroContent, type HeroContent } from "@/data/hero";
import { categoryStyles } from "@/components/products/categoryStyles";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBackdrop } from "@/components/home/HeroBackdrop";
import { HeroSticker } from "@/components/home/HeroSticker";
import { cn } from "@/lib/cn";

type HeroSectionProps = {
  // Defaults to the homepage hero; other pages can pass their own content.
  content?: HeroContent;
};

// "Market Stall" style (owner pick, 2026-12-07): a flat lagoon block with a charcoal edge,
// the headline on the left and a tilted turmeric sticker among spices on the right (below it
// on phones). With a background photo (owner pick A, 2026-12-07) the photo fills the block
// behind a night fade; without one it stays flat lagoon.
// Cream text measures 5.6:1 on lagoon. On the photo (measured at the brightest pixel behind the
// text, 360–1920px and landscape, 2026-12-08): subtext at least 5.2:1, headline at least 4.5:1
// (large text, needs 3:1). Re-measure if the text column, copy length or the fade stops change.
export function HeroSection({ content = heroContent }: HeroSectionProps) {
  const { headline, subtext, primaryCta, secondaryCta, sticker, backgroundPhoto } = content;
  const [firstBeat, secondBeat] = headline.split("...");

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b-stall border-brand-charcoal",
        backgroundPhoto ? "bg-brand-charcoal" : "bg-brand-lagoon"
      )}
    >
      {backgroundPhoto && <HeroBackdrop photo={backgroundPhoto} />}
      <Container className="grid items-center gap-10 py-14 sm:py-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:py-20 lg:py-24">
        <div>
          {/* Owner pick (2026-11-21): brushed marker lettering with a slight tilt, no underline.
              The tilt sits on an inner span because the entrance animation sets its own
              transform on the h1 and would cancel it. */}
          <h1 className="animate-fade-rise text-balance font-marker text-4xl leading-tight text-brand-cream sm:text-5xl lg:text-6xl">
            <span className="block -rotate-2">
              {firstBeat}
              {secondBeat !== undefined && (
                <>
                  <span aria-hidden="true">…</span> {secondBeat}
                </>
              )}
            </span>
          </h1>

          <p className="animate-fade-rise animate-delay-200 mt-6 max-w-xl font-body text-lg text-brand-cream sm:text-xl">
            {subtext}
          </p>

          {/* Each button takes its category's hero colour, so swapping them in data keeps them
              right. White focus rings: charcoal is hard to see on the dark hero. */}
          <div className="animate-fade-rise animate-delay-400 mt-8 flex flex-wrap items-center gap-4">
            {[primaryCta, secondaryCta].map((cta) => (
              <Button
                key={cta.href}
                href={cta.href}
                variant={categoryStyles[cta.category].heroButton}
                size="lg"
                className="focus-visible:outline-white"
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="animate-fade-rise animate-delay-400 flex justify-center md:justify-end">
          <HeroSticker text={sticker} />
        </div>
      </Container>
    </section>
  );
}
