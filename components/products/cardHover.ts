// Shared look and hover for product cards ("Market Stall" style, owner pick 2026-12-07):
// a charcoal outline with a hard shadow that grows as the card jumps up and tilts slightly.
// The hover is detected on a wrapper that never moves (cardHoverArea), and only the card
// inside moves (cardHoverLift). Hovering the card itself would make it jitter: near its
// bottom edge it would lift out from under the cursor, drop back, and lift again.
// The movement only plays for people who haven't turned on "reduce motion"; phones get no hover
// at all (hoverOnlyWhenSupported in tailwind.config.ts).
// Pressing a card (a tap on a phone, a click with a mouse) sinks it into its shadow like a
// rubber stamp (option A, owner pick 2026-12-07), and beats the hover lift while it lasts.
// With reduced motion it only drops the shadow, like Button. CardLink stretches the click
// area while pressed, so a click near the edge still lands.
export const cardHoverArea = "group h-full";

export const cardFrame =
  "relative rounded-2xl border-stall border-brand-charcoal bg-brand-linen shadow-stamp";

export const cardHoverLift =
  "transition duration-200 ease-out group-hover:shadow-stamp-lg motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-[0.6deg]";

// The stamp press. The movement sits in motion-safe, the same media query as the hover lift
// above, and comes later in the CSS, so it wins while the card is pressed.
export const cardPress =
  "group-active:shadow-none group-active:duration-75 motion-safe:group-active:translate-x-1.5 motion-safe:group-active:translate-y-1.5 motion-safe:group-active:rotate-0";

// The coloured top band holding the pills and dish name. Its radius sits just inside the
// card's, so the band meets the rounded outline without a gap.
export const cardBand = "rounded-t-[13px] border-b-stall border-brand-charcoal";
