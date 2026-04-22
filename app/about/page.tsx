import { SectionHeading } from "@/components/SectionHeading";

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
