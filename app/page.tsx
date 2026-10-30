import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { HowItWorks } from "@/components/HowItWorks";
import { About } from "@/components/About";
import { FinalCta } from "@/components/FinalCta";
import { SectionHeading } from "@/components/SectionHeading";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustStrip />

      <section className="bg-[#fffaf4] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Products"
            title="Our launch menu favourites"
            description="Start with our top homemade dishes and sweets, crafted for family meals and sharing."
          />
          <FeaturedProducts />
        </div>
      </section>

      <HowItWorks />
      <About />
      <FinalCta />
    </main>
  );
}
