export type Product = {
  id: string;
  name: string;
  description: string;
  servingSize: string;
  price: string;
  leadTime: string;
  category: "Savoury" | "Sweet";
};

export const featuredProducts: Product[] = [
  {
    id: "sindhi-chicken-biryani",
    name: "Sindhi Chicken Biryani",
    description:
      "Fragrant basmati rice, spiced chicken, and potatoes in a rich Sindhi-style masala.",
    servingSize: "Family tray, serves 4-5",
    price: "£__",
    leadTime: "24 hours",
    category: "Savoury"
  },
  {
    id: "mixed-pakora-box",
    name: "Mixed Pakora Box",
    description:
      "Aubergine, wings, and classic pakora in one crispy sharing box with bold flavor.",
    servingSize: "Sharing box, serves 3-4",
    price: "£__",
    leadTime: "12-24 hours",
    category: "Savoury"
  },
  {
    id: "milk-cake",
    name: "Milk Cake",
    description:
      "Soft and moist milk-based cake with a comforting sweetness and light crumb.",
    servingSize: "8-inch tray, serves 8-10",
    price: "£__",
    leadTime: "24-48 hours",
    category: "Sweet"
  },
  {
    id: "chocolate-brownie-box",
    name: "Chocolate Brownie Box",
    description:
      "Fudgy homemade brownies with deep cocoa flavor and a soft, rich center.",
    servingSize: "Box of 6 pieces",
    price: "£__",
    leadTime: "24 hours",
    category: "Sweet"
  }
];
