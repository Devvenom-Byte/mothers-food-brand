import Image from "next/image";
import { finalCta } from "@/data/finalCta";
import { cn } from "@/lib/cn";
import { IllustrativeTag } from "@/components/products/IllustrativeTag";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { focusRing } from "@/components/ui/focusRing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tape } from "@/components/ui/Tape";

// Theme H "Bold" (owner pick, 2026-12-08): a peach block (charcoal 12.7:1) with a dark button,
// and a taped-down dish photo (owner pick A) that swings level as it scrolls in (motion-safe,
// globals.css).
export function FinalCta() {
  const { title, body, primaryCta, contact, photo } = finalCta;
  // External contact links (WhatsApp, Instagram) open in a new tab; tel: links don't.
  const isExternal = contact?.href.startsWith("http") ?? false;

  return (
    <section className="bg-brand-peach py-16 sm:py-20">
      <Container className="grid items-center gap-11 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div data-reveal className="flex flex-col items-start gap-6">
          <SectionHeading title={title} description={body} />
          <Button href={primaryCta.href} variant="dark" size="lg">
            {primaryCta.label}
          </Button>
          {contact && (
            <a
              href={contact.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              // Hover thickens the underline rather than changing colour.
              className={cn(
                "-my-3 inline-block py-3 text-base font-semibold underline underline-offset-4 hover:decoration-2",
                focusRing
              )}
            >
              {contact.label}
              {isExternal && <span className="sr-only"> (opens in new tab)</span>}
            </a>
          )}
        </div>
        <div className="w-[min(18.75rem,76vw)] justify-self-center" aria-hidden="true">
          <div data-scroll="tilt" className="relative -rotate-[4deg]">
            <div className="relative aspect-[1/1.05] overflow-hidden rounded-[1.5rem] border-stall border-brand-charcoal shadow-stamp-lg">
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 768px) 300px, 76vw"
                className="object-cover"
              />
              {photo.illustrative && <IllustrativeTag className="bottom-3 left-3" />}
            </div>
            <Tape size="md" />
          </div>
        </div>
      </Container>
    </section>
  );
}
