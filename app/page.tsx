import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HowItWorks } from "@/components/home/HowItWorks";
import { About } from "@/components/home/About";
import { FinalCta } from "@/components/home/FinalCta";

// Homepage section order is locked — see CLAUDE.md.
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustStrip />
      <FeaturedProducts />
      <HowItWorks />
      <About />
      <FinalCta />
    </main>
  );
}
