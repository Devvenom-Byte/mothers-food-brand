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

// FSA guidance: name the specific cereal and tree nut (owner decision, 2026-11-08).
export const glutenCerealLabels = {
  wheat: "wheat",
  spelt: "spelt",
  khorasan: "khorasan wheat",
  rye: "rye",
  barley: "barley",
  oats: "oats"
} as const;

export const treeNutLabels = {
  almonds: "almonds",
  hazelnuts: "hazelnuts",
  walnuts: "walnuts",
  cashews: "cashews",
  pecans: "pecans",
  brazilNuts: "Brazil nuts",
  pistachios: "pistachios",
  macadamias: "macadamia nuts"
} as const;

export type GlutenCereal = keyof typeof glutenCerealLabels;
export type TreeNut = keyof typeof treeNutLabels;

// One allergen in a dish. Gluten and tree nuts must name at least one cereal or nut,
// so the type itself won't allow a bare "gluten" or "treeNuts".
export type ProductAllergen =
  | Exclude<Allergen, "gluten" | "treeNuts">
  | { allergen: "gluten"; cereals: [GlutenCereal, ...GlutenCereal[]] }
  | { allergen: "treeNuts"; nuts: [TreeNut, ...TreeNut[]] };

// Shown while the owner hasn't confirmed a dish's allergens yet.
export const allergensPendingLabel = "To be confirmed";

// Shown only when the owner has confirmed a dish contains none of the 14.
export const noAllergensLabel = "None of the 14 major allergens";
