import Link from "next/link";
import { PalmSilhouettes } from "@/components/PalmSilhouettes";

type HeroSectionProps = {
  headline?: string;
  subtext?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  backgroundImage?: string;
};

export function HeroSection({
  headline = defaults.headline,
  subtext = defaults.subtext,
  primaryCtaLabel = defaults.primaryCtaLabel,
  primaryCtaHref = defaults.primaryCtaHref,
  secondaryCtaLabel = defaults.secondaryCtaLabel,
  secondaryCtaHref = defaults.secondaryCtaHref,
  backgroundImage = defaults.backgroundImage
}: HeroSectionProps) {
  // Split on the ellipsis so the headline reads as two natural beats.
  const [firstBeat, secondBeat] = headline.split("...");

  return (
    // Tropical sky gradient — CSS fallback while the real hero photo is missing.
    // TODO: drop a warm family-meal photo (~1920x1080) at public/images/hero-placeholder.jpg
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-brand-sky via-brand-sunset to-brand-coral">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[28%] top-[10%] z-[1] h-[120px] w-[120px] rounded-full bg-[#FFD700] shadow-[0_0_80px_40px_rgba(255,215,0,0.4)]"
      />
      {/*
        TODO (Phase 6 or later): Replace these SVG palm silhouettes with
        either a proper hand-crafted SVG illustration or a real image asset.
        Current shapes are functional placeholders — they work but aren't
        the final visual quality we want for the brand.
      */}
      {/*
        TODO (Phase 6): Give palm trees proper green leaf canopies to add
        brightness and realism. Currently plain dark silhouettes.
        Leaves should use brand-fresh (#6B8E4E) or a brighter tropical green.
      */}
      <PalmSilhouettes />
      {/* Overlay at /40 — lighter than before so the tropical brightness shows through. */}
      <div className="absolute inset-0 z-[2] bg-[#1a0f08]/40" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center sm:px-8">
        {/* Line break on the ellipsis turns the headline into two visual beats. */}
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

        <div className="animate-fade-rise animate-delay-400 mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryCtaHref}
            className="rounded-full bg-brand-turmeric px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-brand-spice"
          >
            {primaryCtaLabel}
          </Link>
          <Link
            href={secondaryCtaHref}
            className="rounded-full bg-brand-fresh px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-brand-leaf"
          >
            {secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

const defaults = {
  headline: "This is true taste...the taste of home",
  subtext:
    "Freshly made Mauritian and Pakistani dishes and cakes, crafted to order for your family.",
  primaryCtaLabel: "Shop Cakes",
  primaryCtaHref: "/shop?category=cakes",
  secondaryCtaLabel: "Shop Dishes",
  secondaryCtaHref: "/shop?category=dishes",
  backgroundImage: "/images/hero-placeholder.jpg"
};
