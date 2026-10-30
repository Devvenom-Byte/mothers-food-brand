import { Button } from "@/components/Button";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { HowItWorks } from "@/components/HowItWorks";
import { About } from "@/components/About";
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

      <section className="bg-brand-charcoal py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-white sm:text-4xl">
            Ready to order for your next meal or celebration?
          </h2>
          <p className="max-w-2xl text-base text-white/80">
            Explore the launch menu and place your order. We will prepare everything fresh for your
            selected date.
          </p>
          <Button
            href="/shop"
            variant="secondary"
            className="border-brand-cream text-brand-cream hover:bg-brand-cream hover:text-brand-charcoal"
          >
            Start Your Order
          </Button>
        </div>
      </section>
    </main>
  );
}
