"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { focusRing } from "@/components/ui/focusRing";
import type { LinkItem } from "@/lib/types";

// bar: the header on wider screens. A charcoal underline grows in from the left on hover and
// stays under the current page. menu: a full-width row in the phone menu.
const variantStyles = {
  bar: "relative -mx-2 -my-3 rounded-sm px-2 py-3 text-base font-semibold after:absolute after:inset-x-2 after:bottom-2 after:h-[3px] after:origin-left after:scale-x-0 after:bg-brand-charcoal after:transition-transform after:duration-300 after:ease-smooth hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none",
  menu: "rounded-lg px-2 py-3 text-lg font-bold decoration-[3px] underline-offset-4 hover:bg-brand-peach aria-[current=page]:underline"
};

type NavLinkProps = {
  link: LinkItem;
  variant: keyof typeof variantStyles;
};

// A main navigation link that knows when it's the current page. "Shop" stays current on the
// dish pages under it.
export function NavLink({ link, variant }: NavLinkProps) {
  const pathname = usePathname();
  const isCurrent =
    link.href === "/"
      ? pathname === "/"
      : pathname === link.href || pathname.startsWith(`${link.href}/`);

  return (
    <Link
      href={link.href}
      aria-current={isCurrent ? "page" : undefined}
      className={clsx(variantStyles[variant], focusRing)}
    >
      {link.label}
    </Link>
  );
}
