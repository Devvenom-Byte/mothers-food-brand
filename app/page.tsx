import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredProducts } from "@/data/products";

const trustPoints = [
  "Freshly made to order",
  "Family kitchen recipes",
  "Clear pickup and delivery windows"
];

const orderingSteps = [
  {
    title: "Choose your favorites",
    description: "Pick your dishes and desserts from our curated launch menu."
  },
  {
    title: "Select your date",
    description: "Choose your preferred date and we prepare everything fresh."
  },
  {
    title: "Enjoy and share",
    description: "Collect or receive your order and serve comfort food at home."
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="bg-gradient-to-b from-brand-cream via-[#fff9f2] to-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-clay">
              Homemade Mauritian & Pakistani Kitchen
            </p>
            <h1 className="font-heading text-4xl leading-tight text-brand-charcoal sm:text-5xl">
              Mauritian & Pakistani comfort food, made fresh and meant for sharing.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-brand-charcoal/85">
              From our family kitchen to your table — homemade cakes and dishes prepared to order.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/shop">Shop Launch Menu</Button>
              <Button href="/about" variant="secondary">
                Our Story
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-brand-sand bg-white p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-leaf">
              This Week's Focus
            </p>
            <ul className="mt-5 space-y-3 text-base text-brand-charcoal">
              {featuredProducts.map((product) => (
                <li key={product.id} className="rounded-xl bg-brand-cream px-4 py-3">
                  {product.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-sand bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
          {trustPoints.map((point) => (
            <p
              key={point}
              className="rounded-xl bg-brand-cream px-4 py-4 text-center text-sm font-medium text-brand-charcoal"
            >
              {point}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-[#fffaf4] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Products"
            title="Our launch menu favorites"
            description="Start with our top homemade dishes and sweets, crafted for family meals and sharing."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Simple ordering in three steps"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {orderingSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-brand-sand bg-brand-cream p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-spice">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/80">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff7ec] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About"
            title="Built on family recipes and warm hospitality"
            description="Mother's Food Brand celebrates Mauritian and Pakistani comfort food with homemade quality, generous portions, and flavors meant to bring people together."
          />
        </div>
      </section>

      <section className="bg-brand-charcoal py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-white sm:text-4xl">
            Ready to order for your next meal or celebration?
          </h2>
          <p className="max-w-2xl text-base text-white/80">
            Explore the launch menu and place your order. We will prepare everything fresh for your selected date.
          </p>
          <Button href="/shop" variant="secondary" className="border-brand-cream text-brand-cream hover:bg-brand-cream hover:text-brand-charcoal">
            Start Your Order
          </Button>
        </div>
      </section>
    </main>
  );
}
