import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the cook behind Mother's Food Brand: a home kitchen where Mauritian and Pakistani family recipes are cooked side by side."
};

// TODO (owner): replace with the full family story once the owner provides it (part of Mum's
// questions) — the homepage About section is the short version; this page should go deeper.

export default function AboutPage() {
  return (
    <main className="py-16 sm:py-20">
      <Container width="narrow">
        <SectionHeading
          as="h1"
          eyebrow="About Mother"
          title="A family kitchen with Mauritian and Pakistani roots"
          description="We started Mother's Food Brand to share homemade recipes that bring comfort, celebration, and togetherness to every table."
        />
      </Container>
    </main>
  );
}
