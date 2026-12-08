import Link from "next/link";
import { footerContent } from "@/data/footer";
import { siteName } from "@/data/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { focusRingOnDark } from "@/components/ui/focusRing";

// Cream on charcoal (15:1; 80% cream 10:1). The headings are h2, so pages never jump from
// their h1 straight to an h3 here.
export function Footer() {
  const { tagline, quickLinksHeading, quickLinks, orderingHeading, orderingNote } = footerContent;

  return (
    <footer className="bg-brand-charcoal text-brand-cream">
      <Container className="grid gap-8 py-12 lg:grid-cols-3">
        <div className="space-y-3">
          <h2 className="text-2xl font-extrabold tracking-[-0.03em]">{siteName}</h2>
          <p className="text-base text-brand-cream/80">{tagline}</p>
        </div>
        <div className="space-y-2">
          <h2 className="text-lg font-bold">{quickLinksHeading}</h2>
          <ul className="text-base text-brand-cream/85">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "-mx-2 inline-block rounded-sm px-2 py-3 hover:text-white",
                    focusRingOnDark
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-bold">{orderingHeading}</h2>
          <p className="text-base text-brand-cream/80">{orderingNote}</p>
        </div>
      </Container>
    </footer>
  );
}
