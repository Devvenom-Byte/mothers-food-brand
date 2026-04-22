import Link from "next/link";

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
    // Warm gradient on the section acts as a fallback while the real image is missing.
    // TODO: drop a warm family-meal photo (~1920x1080) at public/images/hero-placeholder.jpg
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-brand-charcoal via-[#3a2a20] to-brand-spice">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Decorative powder splashes — stacked gradients give texture, burst+drift brings them alive. */}
      <div aria-hidden="true" className="powder-turmeric animate-powder-br pointer-events-none absolute bottom-0 right-0 z-[1] h-[600px] w-[600px] blur-[70px]" />
      <div aria-hidden="true" className="powder-green animate-powder-tl pointer-events-none absolute left-0 top-0 z-[1] h-[600px] w-[600px] blur-[70px]" />
      {/* Warm dark overlay — z-[2] sits above the splashes to keep text legible. */}
      <div className="absolute inset-0 z-[2] bg-[#1a0f08]/55" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center sm:px-8">
        {/* Line break on the ellipsis turns the headline into two visual beats. */}
        <h1 className="animate-fade-rise font-heading text-4xl leading-tight tracking-tight text-brand-cream sm:text-5xl md:text-6xl lg:text-7xl">
          {firstBeat}
          {secondBeat !== undefined && (<><span aria-hidden="true">…</span><br />{secondBeat}</>)}
        </h1>

        <p className="animate-fade-rise animate-delay-200 mt-6 max-w-2xl font-body text-base text-brand-cream/80 sm:text-lg md:text-xl">
          {subtext}
        </p>

        <div className="animate-fade-rise animate-delay-400 mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryCtaHref}
            className="rounded-full bg-brand-turmeric px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#b45f05]"
          >
            {primaryCtaLabel}
          </Link>
          <Link
            href={secondaryCtaHref}
            className="rounded-full bg-brand-fresh px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#7ea05d]"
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
