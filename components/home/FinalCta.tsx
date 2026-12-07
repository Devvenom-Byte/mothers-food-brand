import { finalCta } from "@/data/finalCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCta() {
  const { title, body, primaryCta, contact } = finalCta;
  // External contact links (WhatsApp, Instagram) open in a new tab; tel: links don't.
  const isExternal = contact?.href.startsWith("http") ?? false;

  return (
    // "Market Stall" style (owner pick, 2026-12-07): a flat bougainvillea block that bookends the
    // lagoon hero. Cream text on bougainvillea 6.3:1; white focus rings 7.1:1.
    <section className="border-t-stall border-brand-charcoal bg-brand-bougainvillea py-16 sm:py-20">
      <Container width="text" className="flex flex-col items-center gap-6 text-center">
        <h2 className="font-heading text-3xl text-brand-cream sm:text-4xl">{title}</h2>
        <p className="max-w-2xl text-base leading-relaxed text-brand-cream sm:text-lg">{body}</p>
        {/* Cream with lagoon text (5.6:1): a lagoon button would sit dull on bougainvillea. */}
        <Button
          href={primaryCta.href}
          variant="cream"
          size="lg"
          className="focus-visible:outline-white"
        >
          {primaryCta.label}
        </Button>
        {contact && (
          <a
            href={contact.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            // Hover thickens the underline rather than changing colour, which would drop contrast.
            className="-my-3 inline-block py-3 text-sm font-semibold text-brand-cream underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {contact.label}
            {isExternal && <span className="sr-only"> (opens in new tab)</span>}
          </a>
        )}
      </Container>
    </section>
  );
}
