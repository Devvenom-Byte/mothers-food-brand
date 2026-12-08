import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// "Market Stall" style (owner pick, 2026-12-07): a charcoal outline and a hard offset shadow.
// On hover the button lifts towards the cursor and its shadow grows; pressing pushes it flat.
// The movement is skipped for people who turn on "reduce motion". Every variant gets a visible
// keyboard focus ring; on dark or coloured backgrounds pass `focus-visible:outline-white`.
const baseStyles =
  "inline-flex items-center justify-center rounded-full border-2 border-brand-charcoal py-3 font-semibold shadow-stamp-sm transition duration-150 hover:shadow-stamp-md motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 active:shadow-none motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal";

const variantStyles = {
  // Main calls to action and savoury dishes.
  lagoon: "bg-brand-lagoon text-white hover:bg-brand-lagoon-dark",
  // Sweets.
  bougainvillea: "bg-brand-bougainvillea text-white hover:bg-brand-bougainvillea-dark",
  // Savoury on the hero (night photo, or lagoon without one), where a lagoon button would
  // disappear (lagoon on cream 5.6:1).
  cream: "bg-brand-cream text-brand-lagoon hover:bg-white",
  primary: "bg-brand-charcoal text-white hover:bg-brand-spice",
  secondary: "bg-transparent text-brand-charcoal hover:bg-brand-charcoal hover:text-white"
};

const sizeStyles = {
  md: "px-6 text-sm",
  // Hero-scale calls to action.
  lg: "px-8 text-base"
};

export type ButtonVariant = keyof typeof variantStyles;
export type ButtonSize = keyof typeof sizeStyles;

// The button look on its own, for something that must look like a button without being one
// (e.g. the cue inside a product card, where the whole card is the link).
export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size]);
}

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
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
  const styles = cn(buttonClasses(variant, size), className);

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
