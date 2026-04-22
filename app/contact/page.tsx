import { SectionHeading } from "@/components/SectionHeading";

export default function ContactPage() {
  return (
    <main className="bg-[#fffaf4] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Need help with an order?"
          description="For order questions, special requests, and delivery guidance, reach out and we will help you choose the best option."
        />
        <div className="rounded-2xl border border-brand-sand bg-white p-6 shadow-soft">
          <p className="text-sm leading-relaxed text-brand-charcoal/85">
            Add your preferred contact details here (phone, WhatsApp, and email) once ready.
          </p>
        </div>
      </div>
    </main>
  );
}
