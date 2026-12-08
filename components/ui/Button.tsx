import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { focusRing, focusRingOnDark } from "@/components/ui/focusRing";

// Theme H "Bold" (owner pick, 2026-12-08), keeping the Market Stall stamp: a charcoal outline
// and a hard offset shadow. On hover the button lifts towards the cursor and its shadow grows;
// pressing pushes it flat into its shadow. The movement is skipped for people who turn on
// "reduce motion"; they still see the shadow change.
const baseStyles =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full border-stall border-brand-charcoal font-extrabold shadow-stamp-md transition duration-200 ease-smooth hover:shadow-stamp motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 active:shadow-none active:duration-75 motion-safe:active:translate-x-1 motion-safe:active:translate-y-1";

const variantStyles = {
  // Main calls to action (charcoal on saffron 9.8:1).
  saffron: "bg-brand-saffron text-brand-charcoal",
  // The second choice beside a saffron button, and buttons on coloured blocks (15:1).
  cream: "bg-brand-cream text-brand-charcoal hover:bg-white",
  // On saffron or peach blocks, where a saffron button would disappear (cream on charcoal 15:1).
  dark: "bg-brand-charcoal text-brand-cream shadow-stamp-chilli-md hover:shadow-stamp-chilli"
};

const sizeStyles = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  // Hero-scale calls to action.
  lg: "min-h-[3.25rem] px-6 text-[1.0625rem]"
};

export type ButtonVariant = keyof typeof variantStyles;
export type ButtonSize = keyof typeof sizeStyles;

// The button look on its own, for something that must look like a button without being one
// of these (e.g. the dish page's "Back to Dishes", a sheet link). `onDark` switches to the
// cream focus ring for chilli, cardamom and charcoal backgrounds.
export function buttonClasses(
  variant: ButtonVariant = "saffron",
  size: ButtonSize = "md",
  onDark = false
) {
  return cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    onDark ? focusRingOnDark : focusRing
  );
}

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onDark?: boolean;
  className?: string;
  // Defaults to "button" so it never submits a form by accident.
  type?: "button" | "submit" | "reset";
};

export function Button({
  href,
  children,
  variant = "saffron",
  size = "md",
  onDark = false,
  className,
  type = "button"
}: ButtonProps) {
  const styles = cn(buttonClasses(variant, size, onDark), className);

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
