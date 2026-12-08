// Shared look and hover for dish cards (theme H, owner pick 2026-12-08, keeping the Market
// Stall moves): a card in its category colour with a charcoal outline and a hard shadow that
// grows as the card jumps up and tilts slightly.
// The hover is detected on a wrapper that never moves (cardHoverArea), and only the card
// inside moves (cardHoverLift). Hovering the card itself would make it jitter: near its
// bottom edge it would lift out from under the cursor, drop back, and lift again.
// The movement only plays for people who haven't turned on "reduce motion"; phones get no hover
// at all (hoverOnlyWhenSupported in tailwind.config.ts).
// Pressing a card (a tap on a phone, a click with a mouse) sinks it into its shadow like a
// rubber stamp (option A, owner pick 2026-12-07), and beats the hover lift while it lasts.
// With reduced motion it only drops the shadow, like Button. CardLink stretches the click
// area while pressed, so a click near the edge still lands.
export const cardHoverArea = "group flex h-full w-full";

// White text on the category colour: chilli 6.5:1, cardamom 7.3:1.
export const cardFrame =
  "relative flex w-full flex-col gap-3 rounded-card border-stall border-brand-charcoal p-3.5 pb-5 text-white shadow-stamp";

export const cardHoverLift =
  "transition duration-200 ease-out group-hover:shadow-stamp-lg motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-[0.6deg]";

// The stamp press. The movement sits in motion-safe, the same media query as the hover lift
// above, and comes later in the CSS, so it wins while the card is pressed.
export const cardPress =
  "group-active:shadow-none group-active:duration-75 motion-safe:group-active:translate-x-1.5 motion-safe:group-active:translate-y-1.5 motion-safe:group-active:rotate-0";
