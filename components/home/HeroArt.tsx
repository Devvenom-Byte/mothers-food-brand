import Image from "next/image";
import type { HeroContent } from "@/data/hero";
import { IllustrativeTag } from "@/components/products/IllustrativeTag";
import { HeroSticker } from "@/components/home/HeroSticker";

type HeroArtProps = Pick<HeroContent, "photo" | "badge">;

// The arched photo with the spinning "Cooked to order" sticker (theme H, owner pick
// 2026-12-08). It swings in on arrival and drifts up as it scrolls away (motion-safe only).
// Decorative: the headline says what matters, so screen readers skip it.
export function HeroArt({ photo, badge }: HeroArtProps) {
  return (
    <div
      data-scroll="drift"
      aria-hidden="true"
      className="w-[min(20.625rem,74vw)] justify-self-center"
    >
      <div className="relative motion-safe:animate-art-in">
        <div className="relative aspect-[4/5] rotate-3 overflow-hidden rounded-[12.5rem_12.5rem_1.625rem_1.625rem] border-stall border-brand-charcoal bg-brand-peach shadow-stamp-lg">
          <Image
            src={photo.src}
            alt=""
            fill
            priority
            // The frame stops growing at 330px once 74vw reaches it, on screens 446px wide.
            sizes="(min-width: 446px) 330px, 74vw"
            className="object-cover"
          />
          {/* The label takes the corner the badge leaves free: the badge sits bottom right on
              phones and on the left edge from sm up. */}
          {photo.illustrative && (
            <IllustrativeTag className="bottom-3.5 left-3.5 sm:left-auto sm:right-3.5" />
          )}
        </div>
        <HeroSticker text={badge} />
      </div>
    </div>
  );
}
