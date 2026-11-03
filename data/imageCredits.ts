// Where every stock image in public/images came from, so its licence can always be checked.
// The Unsplash License allows free commercial use without credit; Unsplash+ (paid) images are never used.
export type ImageCredit = {
  file: string;
  source: string;
  photographer: string;
  licence: "Unsplash License";
  downloaded: string;
};

export const imageCredits: ImageCredit[] = [
  {
    file: "/images/hero-sunset-palms.jpg",
    source: "https://unsplash.com/photos/sunset-through-silhouetted-palm-tree-fronds-dY-K81z9LuQ",
    photographer: "Philipp (@picture_scape)",
    licence: "Unsplash License",
    downloaded: "2026-11-03"
  }
];
