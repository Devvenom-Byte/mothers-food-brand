import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-brand-sand bg-brand-charcoal text-brand-cream">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <h3 className="text-base font-semibold">Mother's Food Brand</h3>
          <p className="text-sm text-brand-cream/80">
            Homemade Mauritian and Pakistani comfort food for family tables and
            celebrations.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-base font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-brand-cream/85">
            <li>
              <Link href="/shop" className="hover:text-white">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="text-base font-semibold">Ordering</h3>
          <p className="text-sm text-brand-cream/80">
            Made to order. Pickup and local delivery windows confirmed after
            checkout.
          </p>
        </div>
      </div>
    </footer>
  );
}
