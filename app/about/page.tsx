import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the cook behind Mother's Food Brand: a home kitchen where Mauritian and Pakistani family recipes are cooked side by side."
};

// TODO (Phase 6): replace with the full family story once the owner provides it —
// the homepage About section is the short version; this page should go deeper.

export default function AboutPage() {
  return (
    <main className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Mother"
          title="A family kitchen with Mauritian and Pakistani roots"
          description="We started Mother's Food Brand to share homemade recipes that bring comfort, celebration, and togetherness to every table."
        />
      </div>
    </main>
  );
}
