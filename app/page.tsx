import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HowItWorks } from "@/components/home/HowItWorks";
import { About } from "@/components/home/About";
import { FinalCta } from "@/components/home/FinalCta";

// Homepage section order is locked — see CLAUDE.md. overflow-x-clip trims the tilted trust
// strip, which is wider than the screen, without making <main> a scroll box.
export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <HeroSection />
      <TrustStrip />
      <FeaturedProducts />
      <HowItWorks />
      <About />
      <FinalCta />
    </main>
  );
}
