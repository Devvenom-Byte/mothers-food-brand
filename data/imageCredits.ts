// Where every stock image in public/images came from, so its licence can always be checked.
// The Unsplash License allows free commercial use without credit; Unsplash+ (paid) images are never used.
export type ImageCredit = {
  file: string;
  source: string;
  photographer: string;
  licence: "Unsplash License";
  downloaded: string;
};

// Dish photos are stock for now (owner's call, 2026-12-07), labelled "Illustrative photo" on
// the site until Mum's own photos replace them.
export const imageCredits: ImageCredit[] = [
  {
    file: "/images/dishes/chicken-biryani.jpg",
    source: "https://unsplash.com/photos/cooked-food-on-white-ceramic-plate-0j4bisyPo3M",
    photographer: "Shreyak Singh (@shreyaksingh)",
    licence: "Unsplash License",
    downloaded: "2026-12-07"
  },
  {
    file: "/images/dishes/mixed-pakora-box.jpg",
    source: "https://unsplash.com/photos/a-plate-of-golden-brown-pakora-appetizers-inz8vyeEumY",
    photographer: "Abhijit Biswas (@bantisona)",
    licence: "Unsplash License",
    downloaded: "2026-12-07"
  }
];
