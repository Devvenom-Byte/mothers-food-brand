import Image from "next/image";
import type { AboutContent } from "@/data/about";
import { cn } from "@/lib/cn";

type AboutImageProps = {
  image: AboutContent["image"];
};

const frameClass = "relative w-full overflow-hidden rounded-2xl shadow-soft";

// Shows the cook's photo once one exists. Until then, a decorative brand-coloured
// panel holds the space, so adding the photo needs no layout change.
// A stock photo is deliberately not used — it would undercut the homemade story.
export function AboutImage({ image }: AboutImageProps) {
  if (image) {
    return (
      <div className={cn(frameClass, "aspect-[4/5] lg:aspect-[5/6]")}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    // Shorter on mobile so empty decoration doesn't push the final CTA down.
    <div
      aria-hidden="true"
      className={cn(
        frameClass,
        "aspect-[4/3] bg-gradient-to-br from-brand-sunset/40 via-brand-sand/60 to-brand-coral/40 md:aspect-[4/5] lg:aspect-[5/6]"
      )}
    >
      {/* Dot pattern in brand clay — reads as a textile print rather than an empty box. */}
      <div className="absolute inset-0 bg-[radial-gradient(theme(colors.brand.clay/50%)_1.5px,transparent_1.5px)] bg-[length:18px_18px]" />
      {/* Steaming-pot mark, centred on a cream disc. Swap for the brand logo once one exists. */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-brand-cream shadow-soft md:h-36 md:w-36">
          <svg
            className="h-14 w-14 text-brand-clay md:h-20 md:w-20"
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M26 12c-2 3 2 5 0 8M32 9c-2 3 2 5 0 8M38 12c-2 3 2 5 0 8" />
            <path d="M26 28a6 6 0 0 1 12 0M13 28h38" />
            <path d="M16 28v14a10 10 0 0 0 10 10h12a10 10 0 0 0 10-10V28M16 33h-5M48 33h5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
