import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Its own title and description, so search results and browser tabs don't show the homepage's.
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask about an order, an allergy or delivery. Mother's Food Brand is a home kitchen cooking Mauritian and Pakistani food to order."
};

export default function ContactPage() {
  return (
    <main className="py-16 sm:py-20">
      <Container width="narrow" className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Need help with an order?"
          description="For order questions, special requests, and delivery guidance, reach out and we will help you choose the best option."
        />
        <Panel>
          <p className="text-base leading-relaxed text-brand-charcoal/85">
            Contact details coming soon.
          </p>
        </Panel>
      </Container>
    </main>
  );
}
