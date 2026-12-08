import { aboutContent } from "@/data/about";
import { AboutImage } from "@/components/home/AboutImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// In theme H's style (owner pick, 2026-12-08): the story with a chilli sign-off (6.2:1 on
// cream), and the picture panel tilting up into place as it scrolls in.
export function About() {
  const { eyebrow, title, paragraphs, signOff, image } = aboutContent;

  return (
    <section className="py-16 sm:py-20">
      {/* Story comes first in the DOM, so it stacks above the image on mobile. */}
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div data-reveal className="space-y-6">
          <SectionHeading eyebrow={eyebrow} title={title} size="md" />
          <div className="space-y-4 text-lg leading-relaxed text-brand-charcoal/80">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="pt-2">
            <span className="block w-fit -rotate-2 text-2xl font-extrabold text-brand-chilli">
              — {signOff.name}
            </span>
            <span className="text-sm text-brand-charcoal/75">{signOff.role}</span>
          </p>
        </div>
        <div data-reveal data-reveal-tilt className="[--reveal-delay:120ms]">
          <AboutImage image={image} />
        </div>
      </Container>
    </section>
  );
}
