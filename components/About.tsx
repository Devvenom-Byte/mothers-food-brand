import { aboutContent } from "@/data/about";
import { AboutImage } from "@/components/AboutImage";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  const { eyebrow, title, paragraphs, signOff, image } = aboutContent;

  return (
    <section className="bg-[#fff7ec] py-16 sm:py-20">
      {/* Story comes first in the DOM, so it stacks above the image on mobile. */}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="space-y-6">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <div className="space-y-4 text-base leading-relaxed text-brand-charcoal/80">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="pt-2">
            <span className="block font-heading text-2xl italic text-brand-spice">
              — {signOff.name}
            </span>
            <span className="text-sm text-brand-charcoal/70">{signOff.role}</span>
          </p>
        </div>
        <AboutImage image={image} />
      </div>
    </section>
  );
}
