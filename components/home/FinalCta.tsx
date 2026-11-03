import { finalCta } from "@/data/finalCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCta() {
  const { title, body, primaryCta, contact } = finalCta;
  // External contact links (WhatsApp, Instagram) open in a new tab; tel: links don't.
  const isExternal = contact?.href.startsWith("http") ?? false;

  return (
    // Same sky-to-coral gradient as the hero, so the page opens and closes on one scene.
    // Charcoal text, because white fails contrast on these light tones.
    <section className="relative bg-gradient-to-b from-brand-sky via-brand-sunset to-brand-coral pb-16 pt-24 sm:pb-20 sm:pt-28">
      {/* Fades in from the About section's ivory, so the two sections blend rather than meet
          on a hard line. Keep this colour in step with the section above. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-brand-ivory to-transparent"
      />
      <Container width="text" className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="font-heading text-3xl text-brand-charcoal sm:text-4xl">{title}</h2>
        <p className="max-w-2xl text-base leading-relaxed text-brand-charcoal/85 sm:text-lg">
          {body}
        </p>
        {/* Charcoal ring defines the button edge where the gradient turns coral;
            a larger focus offset keeps the keyboard ring distinct from it. */}
        <Button
          href={primaryCta.href}
          variant="lagoon"
          size="lg"
          className="ring-2 ring-brand-charcoal focus-visible:outline-offset-4"
        >
          {primaryCta.label}
        </Button>
        {contact && (
          <a
            href={contact.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            // Hover thickens the underline rather than changing colour, which would drop contrast.
            className="text-sm font-semibold text-brand-charcoal underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal"
          >
            {contact.label}
            {isExternal && <span className="sr-only"> (opens in new tab)</span>}
          </a>
        )}
      </Container>
    </section>
  );
}
