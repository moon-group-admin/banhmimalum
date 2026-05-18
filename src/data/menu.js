export const menuItems = [
  {
    id: "classic-pork",
    name: "Classic Pork",
    category: "Signature",
    description: "Char siu pork, pickled carrot, cucumber, cilantro, jalapeno, house mayo.",
    price: 9.5,
    spice: "Medium"
  },
  {
    id: "lemongrass-chicken",
    name: "Lemongrass Chicken",
    category: "Signature",
    description: "Grilled chicken, lemongrass glaze, crisp vegetables, herbs, chili aioli.",
    price: 9.25,
    spice: "Mild"
  },
  {
    id: "tofu-crunch",
    name: "Tofu Crunch",
    category: "Vegetarian",
    description: "Crispy tofu, mushroom pate, pickles, cucumber, cilantro, vegan mayo.",
    price: 8.75,
    spice: "Mild"
  },
  {
    id: "beef-sate",
    name: "Beef Sate",
    category: "Signature",
    description: "Sate beef, scallion oil, pickled daikon, cucumber, roasted chili sauce.",
    price: 10.25,
    spice: "Hot"
  },
  {
    id: "iced-coffee",
    name: "Vietnamese Iced Coffee",
    category: "Drinks",
    description: "Strong coffee over ice with condensed milk.",
    price: 4.5,
    spice: "None"
  },
  {
    id: "lychee-tea",
    name: "Lychee Green Tea",
    category: "Drinks",
    description: "Green tea, lychee, citrus, and mint.",
    price: 4.25,
    spice: "None"
  }
];

export const categories = ["All", ...new Set(menuItems.map((item) => item.category))];
