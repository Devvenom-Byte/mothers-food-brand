// Shared hover for product cards (owner pick: lift and soft tint).
// The hover is detected on a wrapper that never moves (cardHoverArea), and only the card
// inside lifts (cardHoverLift). Hovering the card itself would make it jitter: near its
// bottom edge it would lift out from under the cursor, drop back, and lift again.
// The lift only plays for people who haven't turned on "reduce motion"; phones get no hover
// at all (hoverOnlyWhenSupported in tailwind.config.ts).
export const cardHoverArea = "group h-full";

export const cardHoverLift =
  "transition duration-200 ease-out group-hover:shadow-lift motion-safe:group-hover:-translate-y-1";
