import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  // Defaults to "button" so it never submits a form by accident.
  type?: "button" | "submit" | "reset";
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-200";

const variantStyles = {
  primary:
    "bg-brand-charcoal text-white hover:bg-brand-spice focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal",
  secondary:
    "border border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white"
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button"
}: ButtonProps) {
  const styles = cn(baseStyles, variantStyles[variant], className);

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles}>
      {children}
    </button>
  );
}
