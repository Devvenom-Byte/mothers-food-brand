// The hero's round "Cooked to order" sticker, now a saffron badge whose words circle it slowly
// (theme H, owner pick 2026-12-08). It sits over the corner of the hero photo: bottom right on
// phones, hanging off the left edge on wider screens. The spin is motion-safe only.
export function HeroSticker({ text }: { text: string }) {
  const ring = `${text} ✺ ${text} ✺`.toUpperCase();

  return (
    <div className="absolute -bottom-4 -right-5 grid h-[6.5rem] w-[6.5rem] place-items-center rounded-full border-stall border-brand-charcoal bg-brand-saffron text-brand-charcoal sm:-left-12 sm:bottom-8 sm:right-auto sm:h-[8.25rem] sm:w-[8.25rem]">
      <svg
        viewBox="0 0 140 140"
        className="absolute -inset-[3px] h-[calc(100%+6px)] w-[calc(100%+6px)] motion-safe:animate-spin-slow"
      >
        <defs>
          <path id="hero-sticker-ring" d="M70,70 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
        </defs>
        <text className="fill-current text-[12px] font-extrabold">
          <textPath href="#hero-sticker-ring" textLength={310} lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="text-[1.75rem] leading-none">✺</span>
    </div>
  );
}
