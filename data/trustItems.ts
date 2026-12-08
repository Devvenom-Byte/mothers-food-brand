// Trust signals scrolling in the TrustStrip below the hero. The strip's speed depends on how
// long these are: after changing them, retune the marquee durations (tailwind.config.ts and
// TrustStrip.tsx).
export const trustItems = [
  { label: "Freshly made to order" },
  { label: "Homemade family recipes" },
  { label: "Mauritian & Pakistani" },
  { label: "Clear collection & delivery slots" }
];

// Names the strip for screen readers, and labels its pause button.
export const trustStripLabels = {
  region: "Why order from us",
  pause: "Pause the scrolling strip",
  play: "Play the scrolling strip"
};
