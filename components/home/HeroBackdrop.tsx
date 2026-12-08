import Image from "next/image";

type HeroBackdropProps = {
  // A site path under /images, credited in data/imageCredits.ts.
  photo: string;
};

// The hero's background photo behind a night fade (owner pick A, 2026-12-07). Both sit at -z-10
// inside the hero's `isolate` stack, so the words always paint on top, with or without the
// entrance animation. Phones show the palms below the words, wider screens on the right.
// On phones the hero is taller than the photo's 3:4 shape, so the photo is drawn wider than the
// screen (about 160vw); `sizes` says so, or phones would fetch a file too small and stretch it.
export function HeroBackdrop({ photo }: HeroBackdropProps) {
  return (
    <>
      <Image
        src={photo}
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 100vw, 160vw"
        className="-z-10 object-cover object-[60%_70%] md:object-[50%_52%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-hero-night md:bg-hero-night-wide"
      />
    </>
  );
}
