import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        brand: {
          cream: "#f7f1e8",
          sand: "#ead8bf",
          clay: "#b77544",
          spice: "#8d3d23",
          charcoal: "#2a211b",
          leaf: "#49633a",
          // Turmeric amber — primary CTA accent (warm, spice-cabinet feel)
          turmeric: "#B45309",
          // Fresh green — secondary CTA accent, brighter than brand-leaf
          fresh: "#4D7A35",
          // Lagoon — Mauritian lagoon teal, reserved for future use
          lagoon: "#20B2AA",
          // Bougainvillea — deep Mauritian pink, reserved for future use
          bougainvillea: "#880E4F",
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
        soft: "0 10px 30px rgba(42, 33, 27, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
