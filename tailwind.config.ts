import type { Config } from "tailwindcss";

// The deep night blue of the hero fade, matched to the sky in the owner's palm photo. A one-off
// decorative effect, not a brand colour, so it isn't a token.
const night = (alpha: number) => `rgba(16, 20, 42, ${alpha})`;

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
        header: "4.25rem"
      },
      // Owner picks (2026-11-21): marker lettering for headings, Kalam handwriting for everyday
      // text. Changing a role is a one-line edit here (fonts loaded in app/layout.tsx).
      fontFamily: {
        heading: ["var(--font-marker)", "cursive"],
        body: ["var(--font-body)", "cursive"],
        marker: ["var(--font-marker)", "cursive"]
      },
      colors: {
        brand: {
          cream: "#f7f1e8",
          sand: "#ead8bf",
          clay: "#b77544",
          spice: "#8d3d23",
          charcoal: "#2a211b",
          leaf: "#49633a",
          // Turmeric amber — stickers and small highlights (hero sticker, Signature Dish sticker,
          // step numbers); white text only, 5.0:1
          turmeric: "#B45309",
          // Lagoon teal — main calls to action and savoury dishes (white text 6.3:1)
          lagoon: { DEFAULT: "#0E6B68", dark: "#0A5450", soft: "#E3F1EF" },
          // Bougainvillea magenta — sweets (white text 7.1:1)
          bougainvillea: { DEFAULT: "#A3245F", dark: "#841A4B", soft: "#F8E4ED" },
          // Former tropical gradient stops, unused since the Market Stall restyle (2026-12-07);
          // kept until the owner decides whether to remove them
          sky: "#87CEEB",
          sunset: "#F4A460",
          coral: "#E8896A",
          // Warm off-white section backgrounds and highlight card fill
          linen: "#fffaf4",
          ivory: "#fff7ec",
          saffron: "#FDF0DC"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(42, 33, 27, 0.08)",
        // "Market Stall" style (owner pick, 2026-12-07): hard charcoal offset shadows, like a
        // hand-painted stall sign. Buttons sit on stamp-sm and grow to stamp-md on hover;
        // cards and stickers sit on stamp and grow to stamp-lg.
        "stamp-sm": "3px 3px 0 #2a211b",
        "stamp-md": "5px 5px 0 #2a211b",
        stamp: "6px 6px 0 #2a211b",
        "stamp-lg": "10px 10px 0 #2a211b"
      },
      // The night fade over the hero photo (owner pick A, 2026-12-07): dark where the words sit
      // (top on phones, left on wider screens), clear where the palms are. Contrast as measured:
      // see components/home/HeroSection.tsx.
      backgroundImage: {
        "hero-night": `linear-gradient(180deg, ${night(0.9)} 0%, ${night(0.78)} 48%, ${night(0.1)} 78%, ${night(0)} 100%)`,
        "hero-night-wide": `linear-gradient(90deg, ${night(0.9)} 0%, ${night(0.72)} 42%, ${night(0.15)} 72%, ${night(0)} 100%)`
      },
      borderWidth: {
        // The stall outline on the header, hero, strip and cards.
        stall: "3px"
      },
      // A tapped dish card pops forward before the dish page slides up (owner pick 2B,
      // components/transitions/sheetTransition.ts). It holds its last frame until the sheet
      // covers it. Reduced-motion visitors never get it: they skip the whole transition.
      keyframes: {
        "card-pop": {
          to: {
            transform: "translate(-4px, -4px) scale(1.03)",
            boxShadow: "10px 10px 0 #2a211b"
          }
        }
      },
      animation: {
        "card-pop": "card-pop 220ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards"
      }
    }
  },
  // hover: styles only apply on devices with a real pointer, so a tap on a phone
  // never leaves an element stuck in its hover state.
  future: { hoverOnlyWhenSupported: true },
  plugins: []
};

export default config;
