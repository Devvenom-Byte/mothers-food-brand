import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Every variant gets a visible keyboard focus ring.
const baseStyles =
  "inline-flex items-center justify-center rounded-full py-3 font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal";

const variantStyles = {
  // Main call to action — turmeric fill (white text passes WCAG AA at 5:1).
  accent: "bg-brand-turmeric text-white hover:bg-brand-spice",
  // Secondary filled action — fresh green (white text passes WCAG AA at 5.1:1).
  fresh: "bg-brand-fresh text-white hover:bg-brand-leaf",
  primary: "bg-brand-charcoal text-white hover:bg-brand-spice",
  secondary:
    "border border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white",
  // White outline for dark or photo backgrounds (e.g. the transparent header).
  "outline-light": "border border-white bg-transparent text-white hover:bg-white/10"
};

const sizeStyles = {
  md: "px-6 text-sm",
  // Hero-scale calls to action.
  lg: "px-8 text-base"
};

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  className?: string;
  // Defaults to "button" so it never submits a form by accident.
  type?: "button" | "submit" | "reset";
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  type = "button"
}: ButtonProps) {
  const styles = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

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
