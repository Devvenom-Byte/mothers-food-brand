import { heroContent } from "@/data/hero";
import { cn } from "@/lib/cn";
import { categoryStyles } from "@/components/products/categoryStyles";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { HeroArt } from "@/components/home/HeroArt";
import { HeroHeadline, heroDelays } from "@/components/home/HeroHeadline";

const rise = "motion-safe:animate-rise";

// Theme H "Bold" (owner pick, 2026-12-08): a flat chilli block, the words on the left and the
// arched dish photo on the right (below them on phones). Everything arrives in a quick
// sequence: chip, lead-in, headline words, subtext, buttons, photo. The bottom padding leaves
// room for the tilted trust strip, which overlaps the block.
// Contrast on chilli: white 6.5:1, the saffron lead-in 4.1:1 (large text, needs 3:1).
export function HeroSection() {
  const { chip, kicker, headline, subtext, primaryCta, secondaryCta, badge, photo } = heroContent;

  return (
    <section className="overflow-hidden bg-brand-chilli pb-24 pt-10 text-white sm:pt-14 lg:pb-32 lg:pt-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <Chip className={cn(rise, heroDelays.chip)}>{chip}</Chip>
          <h1 className="mt-4">
            <span
              className={cn(
                "block text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight text-brand-saffron",
                rise,
                heroDelays.kicker
              )}
            >
              {kicker}
            </span>{" "}
            <HeroHeadline text={headline} />
          </h1>
          <p
            className={cn(
              "mt-6 max-w-[29rem] text-pretty text-lg sm:text-xl",
              rise,
              heroDelays.subtext
            )}
          >
            {subtext}
          </p>
          {/* Each button takes its category's hero colour, so swapping them in data keeps them
              right. */}
          <div className={cn("mt-7 flex flex-wrap gap-3.5", rise, heroDelays.buttons)}>
            {[primaryCta, secondaryCta].map((cta) => (
              <Button
                key={cta.href}
                href={cta.href}
                variant={categoryStyles[cta.category].heroButton}
                size="lg"
                onDark
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
        <HeroArt photo={photo} badge={badge} />
      </Container>
    </section>
  );
}
