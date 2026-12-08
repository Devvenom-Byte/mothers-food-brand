import Image from "next/image";
import { illustrativePhotoLabel, type Product, type ProductPhoto } from "@/data/products";
import { cn } from "@/lib/cn";
import { DishDrawing } from "@/components/illustrations/DishDrawing";

// A polaroid of the dish, taped down at its top corners (owner idea, 2026-12-07). It holds the
// dish photo, or the painted drawing until there is one. A stock photo says "Illustrative
// photo" under the picture, so nobody mistakes it for Mum's own cooking.
// - sm: on dish cards, poking out of the coloured band
// - lg: on the dish page, with the name handwritten underneath
const sizeStyles = {
  sm: {
    frame: "w-32 border-2 p-1.5 pb-1 shadow-stamp-sm",
    tape: "h-4 w-10 -top-2",
    caption: "text-xs"
  },
  lg: {
    frame: "w-[85%] max-w-sm border-stall p-3 pb-4 shadow-stamp",
    tape: "h-7 w-20 -top-3",
    caption: "text-sm"
  }
};

// Screen readers hear the same "Illustrative photo" warning sighted visitors read.
function photoAlt({ alt, illustrative }: ProductPhoto) {
  return illustrative ? `${illustrativePhotoLabel}: ${alt}` : alt;
}

function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("bg-brand-sand/90 absolute border border-brand-charcoal/20", className)}
    />
  );
}

type PolaroidProps = {
  product: Product;
  size: keyof typeof sizeStyles;
  // next/image sizes for the photo at this placement.
  imageSizes: string;
  // Only where the polaroid is the page's main image (the dish page).
  priority?: boolean;
  // On cards the dish name is already the link, so the picture adds nothing for screen readers.
  decorative?: boolean;
  className?: string;
};

export function Polaroid({
  product,
  size,
  imageSizes,
  priority = false,
  decorative = false,
  className
}: PolaroidProps) {
  const { photo, drawing, name } = product;
  const style = sizeStyles[size];
  // With no photo there is only a drawing and handwriting, both decorative.
  const hidden = decorative || !photo;

  return (
    <figure
      aria-hidden={hidden || undefined}
      className={cn("relative border-brand-charcoal bg-white", style.frame, className)}
    >
      <Tape className={cn("-left-3 -rotate-[30deg]", style.tape)} />
      <Tape className={cn("-right-3 rotate-[30deg]", style.tape)} />
      <div className="relative aspect-square overflow-hidden border border-brand-charcoal/20 bg-brand-saffron">
        {photo ? (
          <Image
            src={photo.src}
            alt={decorative ? "" : photoAlt(photo)}
            fill
            sizes={imageSizes}
            priority={priority}
            className="object-cover"
          />
        ) : (
          <DishDrawing drawing={drawing} className="absolute inset-[12%]" />
        )}
      </div>
      {/* The alt text already says a stock photo is illustrative, and the name is the page's
          heading, so screen readers skip this handwriting. */}
      <figcaption aria-hidden="true" className="mt-1.5 text-center leading-tight">
        {size === "lg" && (
          <span className="font-marker block text-xl text-brand-charcoal">{name}</span>
        )}
        {photo?.illustrative && (
          <span className={cn("block font-bold text-brand-charcoal", style.caption)}>
            {illustrativePhotoLabel}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
