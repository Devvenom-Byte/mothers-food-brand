import Image from "next/image";
import { PalmSilhouettes } from "@/components/home/PalmSilhouettes";

type HeroBackdropProps = {
  // Photo path from data/hero.ts, or null for the drawn sunset scene.
  image: string | null;
};

// The scene behind the hero text. Each version gets the overlay strength its text needs.
export function HeroBackdrop({ image }: HeroBackdropProps) {
  if (image) {
    return (
      <>
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        {/* 55%, because the photo's sun sits behind the text; full-strength cream measures 5.0:1 or
            more over it at every width (360px phones are the tightest). */}
        <div aria-hidden="true" className="absolute inset-0 z-[2] bg-[#1a0f08]/55" />
      </>
    );
  }

  return (
    <>
      {/* Decorative sun above the dark overlay (z-[3]) so it stays golden. A warm gold with a
          softer glow, set high and to the side so the glow doesn't sit behind the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[6%] z-[3] h-20 w-20 rounded-full bg-[#FFC94D] shadow-[0_0_60px_30px_rgba(255,201,77,0.25)] sm:h-[120px] sm:w-[120px]"
      />
      <PalmSilhouettes />
      {/* Dark overlay at /40 keeps cream text legible while the tropical brightness shows through. */}
      <div aria-hidden="true" className="absolute inset-0 z-[2] bg-[#1a0f08]/40" />
    </>
  );
}
