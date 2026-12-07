import { SpiceSticker } from "@/components/illustrations/SpiceSticker";
import { Sticker } from "@/components/ui/Sticker";

// The hero's round "Cooked to order" sticker with spices scattered round it (owner pick 1A,
// 2026-12-07). The spices are decorative; the sticker text is read out.
export function HeroSticker({ text }: { text: string }) {
  return (
    <div className="relative px-10 py-8">
      <SpiceSticker spice="anise" className="absolute left-0 top-0 h-11 w-11 rotate-12" />
      <SpiceSticker spice="lime" className="absolute right-0 top-2 h-14 w-14" />
      <SpiceSticker spice="chilli" className="absolute bottom-0 left-0 h-12 w-20 -rotate-12" />
      <SpiceSticker
        spice="curryLeaf"
        className="absolute bottom-1 right-2 h-9 w-14 rotate-[20deg]"
      />
      <Sticker shape="round" className="relative">
        {text}
      </Sticker>
    </div>
  );
}
