import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function ContactPage() {
  return (
    <main className="bg-brand-linen py-16 sm:py-20">
      <Container width="narrow" className="space-y-6">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Need help with an order?"
          description="For order questions, special requests, and delivery guidance, reach out and we will help you choose the best option."
        />
        <div className="rounded-2xl border border-brand-sand bg-white p-6 shadow-soft">
          <p className="text-sm leading-relaxed text-brand-charcoal/85">
            Add your preferred contact details here (phone, WhatsApp, and email) once ready.
          </p>
        </div>
      </Container>
    </main>
  );
}
