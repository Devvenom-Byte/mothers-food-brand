import Link from "next/link";
import { footerContent } from "@/data/footer";
import { siteName } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { tagline, quickLinksHeading, quickLinks, orderingHeading, orderingNote } = footerContent;

  return (
    <footer className="bg-brand-charcoal text-brand-cream">
      <Container className="grid gap-8 py-12 lg:grid-cols-3">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">{siteName}</h3>
          <p className="text-base text-brand-cream/80">{tagline}</p>
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">{quickLinksHeading}</h3>
          <ul className="text-base text-brand-cream/85">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-3 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">{orderingHeading}</h3>
          <p className="text-base text-brand-cream/80">{orderingNote}</p>
        </div>
      </Container>
    </footer>
  );
}
