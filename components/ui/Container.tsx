import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Max content widths: "page" for full sections, "narrow" for simple pages,
// "text" for short centred copy blocks.
const widths = {
  page: "max-w-6xl",
  narrow: "max-w-4xl",
  text: "max-w-3xl"
};

type ContainerProps = {
  children: ReactNode;
  width?: keyof typeof widths;
  // Layout classes for the inner content (flex, grid, spacing).
  className?: string;
};

// Centred page-width wrapper with the site's standard side gutters.
export function Container({ children, width = "page", className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", widths[width], className)}>
      {children}
    </div>
  );
}
