import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      // Height of the sticky header. The hero pulls itself up by this much so its photo
      // runs underneath the transparent header.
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
          // Turmeric amber — small highlights: Signature Dish badge, step numbers, ticks
          turmeric: "#B45309",
          // Lagoon teal — main calls to action and savoury dishes (white text 6.3:1)
          lagoon: { DEFAULT: "#0E6B68", dark: "#0A5450", soft: "#E3F1EF" },
          // Bougainvillea magenta — sweets (white text 7.1:1)
          bougainvillea: { DEFAULT: "#A3245F", dark: "#841A4B", soft: "#F8E4ED" },
          // Tropical sky gradient stops — hero background and soft section washes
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
        // Hovered product cards (owner pick: lift and soft tint).
        lift: "0 18px 40px rgba(42, 33, 27, 0.14)"
      }
    }
  },
  // hover: styles only apply on devices with a real pointer, so a tap on a phone
  // never leaves an element stuck in its hover state.
  future: { hoverOnlyWhenSupported: true },
  plugins: []
};

export default config;
