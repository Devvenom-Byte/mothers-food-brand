import type { Config } from "tailwindcss";

// Palette "Chilli & Saffron" (owner pick, 2026-12-08, theme H "Bold"). Contrast as measured:
// white on chilli 6.5:1, on cardamom 7.3:1; charcoal on saffron 9.8:1, on peach 12.7:1, on cream
// 15:1. Saffron on chilli is 4.1:1, so saffron text sits on chilli only at large sizes.
const charcoal = "#2a211b";
const chilli = "#B3261E";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      // Height of the sticky header.
      spacing: {
        header: "4.5rem"
      },
      // Owner pick (2026-12-08): Bricolage Grotesque for everything, with headings in extra-bold
      // capitals. Loaded in app/layout.tsx.
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          // The hero, sweets and small accents (the scroll progress line).
          chilli: { DEFAULT: chilli, dark: "#8F1E18" },
          // Savoury dishes and the "How it works" block.
          cardamom: { DEFAULT: "#3F5E3A", dark: "#324B2E" },
          // The trust strip, stickers, the badge and main buttons. Charcoal text only.
          saffron: "#FFC23D",
          // Soft blocks: the hero chip, the final call to action, photo backdrops.
          peach: "#FFE2C4",
          // The page background.
          cream: "#FFF8EE",
          // Text, outlines, stamp shadows and the footer.
          charcoal,
          // Inks for the painted dish drawings (components/illustrations).
          clay: "#b77544",
          spice: "#8d3d23",
          leaf: "#49633a"
        }
      },
      boxShadow: {
        // "Market Stall" stamp shadows, kept for theme H: hard charcoal offsets that grow on
        // hover and vanish when pressed. Buttons rest on stamp-md, cards on stamp.
        "stamp-sm": `3px 3px 0 ${charcoal}`,
        "stamp-md": `4px 4px 0 ${charcoal}`,
        stamp: `6px 6px 0 ${charcoal}`,
        "stamp-lg": `10px 10px 0 ${charcoal}`,
        // The dark button's shadow, in chilli.
        "stamp-chilli-md": `4px 4px 0 ${chilli}`,
        "stamp-chilli": `6px 6px 0 ${chilli}`
      },
      borderWidth: {
        // The stall outline on the header, strip, cards, panels and buttons.
        stall: "3px"
      },
      borderRadius: {
        card: "1.625rem",
        panel: "1.25rem"
      },
      // --ease-spring is defined in globals.css: a small overshoot, then settle.
      transitionTimingFunction: {
        spring: "var(--ease-spring)",
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      // Entrance and looping animations (owner pick "Smooth", 2026-12-08). Components only use
      // them behind motion-safe:, so visitors who ask for reduced motion never get them.
      keyframes: {
        // A tapped dish card pops forward before the dish page slides up (owner pick 2B). It
        // holds its last frame until the sheet covers it.
        "card-pop": {
          to: {
            transform: "translate(-4px, -4px) scale(1.03)",
            boxShadow: `10px 10px 0 ${charcoal}`
          }
        },
        // Hero text fading up into place.
        rise: {
          from: { opacity: "0", translate: "0 16px" }
        },
        // Each headline word rising out of its own mask.
        "word-rise": {
          from: { translate: "0 108%" }
        },
        // The hero's arched photo swinging in.
        "art-in": {
          from: { opacity: "0", scale: "0.86", rotate: "10deg" }
        },
        "spin-slow": {
          to: { rotate: "360deg" }
        },
        // The trust strip: the track holds two identical halves, so sliding it by half its
        // width lands exactly where it started and the loop has no jump.
        marquee: {
          to: { translate: "-50% 0" }
        }
      },
      animation: {
        "card-pop": "card-pop 220ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        rise: "rise 0.6s ease-out both",
        "word-rise": "word-rise 1s var(--ease-spring) both",
        "art-in": "art-in 1.1s var(--ease-spring) 0.35s both",
        "spin-slow": "spin-slow 22s linear infinite",
        // Speed depends on the track's length: if the items or `repeats` in TrustStrip change,
        // retune it. About 45px a second on phones; TrustStrip lengthens it on wider screens.
        marquee: "marquee 62s linear infinite"
      }
    }
  },
  // hover: styles only apply on devices with a real pointer, so a tap on a phone
  // never leaves an element stuck in its hover state.
  future: { hoverOnlyWhenSupported: true },
  plugins: []
};

export default config;
