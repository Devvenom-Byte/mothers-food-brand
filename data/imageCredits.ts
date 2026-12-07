// Where every stock image in public/images came from, so its licence can always be checked.
// The Unsplash License allows free commercial use without credit; Unsplash+ (paid) images are never used.
export type ImageCredit = {
  file: string;
  source: string;
  photographer: string;
  licence: "Unsplash License";
  downloaded: string;
};

// Empty for now: the Market Stall hero (2026-12-07) replaced the sunset photo.
export const imageCredits: ImageCredit[] = [];
