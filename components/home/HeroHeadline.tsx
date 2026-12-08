// Delays for the hero's entrance, in the order things appear (owner pick "Smooth",
// 2026-12-08): chip, lead-in, each headline word, subtext, buttons. Written out in full so
// Tailwind can see every class.
export const heroDelays = {
  chip: "[animation-delay:0ms]",
  kicker: "[animation-delay:120ms]",
  words: [
    "[animation-delay:200ms]",
    "[animation-delay:280ms]",
    "[animation-delay:360ms]",
    "[animation-delay:440ms]",
    "[animation-delay:520ms]"
  ],
  subtext: "[animation-delay:560ms]",
  buttons: "[animation-delay:680ms]"
};

// The big headline, each word rising out of its own mask with a springy settle. Screen readers
// read the words as one line. With reduced motion the words just sit in place.
export function HeroHeadline({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <span className="mt-2.5 block text-[clamp(3.375rem,10vw,7rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em]">
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] pr-[0.03em] align-top">
            <span
              className={`inline-block motion-safe:animate-word-rise ${heroDelays.words[Math.min(index, heroDelays.words.length - 1)]}`}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
