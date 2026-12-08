import { siteLabels } from "@/data/site";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";

// The first Tab stop on every page: jumps past the header to the page content. Hidden until it
// has keyboard focus, then shown as a saffron button over the header.
export function SkipLink() {
  return (
    <a
      href="#content"
      className={cn(
        buttonClasses("saffron"),
        // not-sr-only resets padding to 0, and wins over the button's own: set it again.
        "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:px-5"
      )}
    >
      {siteLabels.skipToContent}
    </a>
  );
}
