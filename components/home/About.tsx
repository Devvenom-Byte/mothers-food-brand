import { aboutContent } from "@/data/about";
import { AboutImage } from "@/components/home/AboutImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { eyebrow, title, paragraphs, signOff, image } = aboutContent;

  return (
    <section className="bg-brand-ivory py-16 sm:py-20">
      {/* Story comes first in the DOM, so it stacks above the image on mobile. */}
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <div className="space-y-4 text-base leading-relaxed text-brand-charcoal/80">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="pt-2">
            <span className="block w-fit -rotate-2 font-heading text-2xl text-brand-spice">
              — {signOff.name}
            </span>
            <span className="text-sm text-brand-charcoal/70">{signOff.role}</span>
          </p>
        </div>
        <AboutImage image={image} />
      </Container>
    </section>
  );
}
