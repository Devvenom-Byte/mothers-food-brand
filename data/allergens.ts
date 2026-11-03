// The 14 allergens UK food businesses must declare (FSA), with the labels customers see.
// A typed key per allergen means a typo can't silently hide one.
export const allergenLabels = {
  celery: "Celery",
  gluten: "Cereals containing gluten",
  crustaceans: "Crustaceans",
  eggs: "Eggs",
  fish: "Fish",
  lupin: "Lupin",
  milk: "Milk",
  molluscs: "Molluscs",
  mustard: "Mustard",
  treeNuts: "Tree nuts",
  peanuts: "Peanuts",
  sesame: "Sesame",
  soya: "Soya",
  sulphites: "Sulphites"
} as const;

export type Allergen = keyof typeof allergenLabels;

// Shown while the owner hasn't confirmed a dish's allergens yet.
export const allergensPendingLabel = "To be confirmed";

// Shown only when the owner has confirmed a dish contains none of the 14.
export const noAllergensLabel = "None of the 14 major allergens";
