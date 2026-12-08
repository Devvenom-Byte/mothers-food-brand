import Image from "next/image";
import { illustrativePhotoLabel, type Product, type ProductPhoto } from "@/data/products";
import { cn } from "@/lib/cn";
import { DishDrawing } from "@/components/illustrations/DishDrawing";
import { IllustrativeTag } from "@/components/products/IllustrativeTag";
import { Tape } from "@/components/ui/Tape";

const variantStyles = {
  // On a dish card, where the dish name is already the link.
  card: { frame: "rounded-2xl", tape: "sm" },
  // The dish page's main picture.
  page: { frame: "rounded-[1.375rem] shadow-stamp", tape: "lg" }
} as const;

// Screen readers hear the same "Illustrative photo" warning sighted visitors read.
function photoAlt({ alt, illustrative }: ProductPhoto) {
  return illustrative ? `${illustrativePhotoLabel}: ${alt}` : alt;
}

type DishPhotoProps = {
  product: Product;
  variant: keyof typeof variantStyles;
  // next/image sizes for the photo at this placement.
  sizes: string;
  // Only where it's the page's main image (the dish page).
  priority?: boolean;
  className?: string;
};

// A dish's 4:3 photo in a stall frame, or its painted drawing while it has no photo (theme H,
// owner pick 2026-12-08), taped down at its top corners (owner pick A). `data-dish-photo` lets
// the photo fly, tape and all, from the card into the dish page and back
// (components/transitions/sheetTransition.ts, globals.css). The frame clips the photo to its
// rounded corners; the tape sits outside it, so it isn't clipped.
export function DishPhoto({
  product,
  variant,
  sizes,
  priority = false,
  className
}: DishPhotoProps) {
  const { photo, drawing } = product;
  // Cards repeat the dish name, and a drawing is decoration, so both are hidden.
  const decorative = variant === "card" || !photo;

  return (
    <figure
      data-dish-photo={variant}
      aria-hidden={decorative || undefined}
      className={cn("relative", className)}
    >
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden border-stall border-brand-charcoal bg-brand-peach",
          variantStyles[variant].frame
        )}
      >
        {photo ? (
          <Image
            src={photo.src}
            alt={decorative ? "" : photoAlt(photo)}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
          />
        ) : (
          <DishDrawing drawing={drawing} className="absolute inset-[15%]" />
        )}
        {photo?.illustrative && <IllustrativeTag className="bottom-2.5 left-2.5" />}
      </div>
      <Tape size={variantStyles[variant].tape} />
    </figure>
  );
}
