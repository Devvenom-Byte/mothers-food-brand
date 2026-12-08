// Where every image in public/images came from, so its licence can always be checked.
// Stock: the Unsplash License allows free commercial use without credit; Unsplash+ (paid) images
// are never used. Own: photos the owner took and gave the site (stripped of location data).
export type ImageCredit =
  | {
      file: string;
      source: string;
      photographer: string;
      licence: "Unsplash License";
      downloaded: string;
    }
  | {
      file: string;
      photographer: "The owner";
      licence: "Owner's own photo";
      // Where it was taken, as the owner said.
      takenIn: string;
      added: string;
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
  },
  {
    file: "/images/dishes/sindhi-chicken-biryani.jpg",
    source: "https://unsplash.com/photos/a-white-plate-topped-with-rice-and-meat-q29oNjt3sEQ",
    photographer: "Sarabjeet Singh (@slurp123)",
    licence: "Unsplash License",
    downloaded: "2026-12-07"
  },
  {
    file: "/images/dishes/tres-leches-cake.jpg",
    source: "https://unsplash.com/photos/a-piece-of-cake-on-a-plate-with-raspberries-ktMYoCGWqbo",
    photographer: "Ivana M. (@ivfreedom)",
    licence: "Unsplash License",
    downloaded: "2026-12-07"
  },
  {
    file: "/images/dishes/chocolate-brownie.jpg",
    source: "https://unsplash.com/photos/a-rich-chocolate-brownie-on-a-white-plate-yBNwcGFDqBk",
    photographer: "Arwen (@arwen42)",
    licence: "Unsplash License",
    downloaded: "2026-12-07"
  },
  {
    // The homepage hero photo: first as the background (owner pick A, 2026-12-07), then in the
    // arched frame (owner's request, 2026-12-08).
    file: "/images/home/night-palms-mauritius.jpg",
    photographer: "The owner",
    licence: "Owner's own photo",
    takenIn: "Mauritius",
    added: "2026-12-07"
  }
];
