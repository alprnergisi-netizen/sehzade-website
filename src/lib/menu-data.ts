export interface MenuItem {
  name: string;
  description?: string;
  price: number | null;
  priceNote?: string;
  options?: string[];
  vegetarian?: boolean;
  badge?: string;
  image?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  emoji: string;
  note?: string;
  items: MenuItem[];
}

export const menuSections: MenuSection[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    emoji: "🍳",
    note: "Available until 3pm",
    items: [
      { name: "Turkish Style", price: 23, description: "Tomatoes, cucumbers, honey & cream, olives, jam, fetta cheese, pastirma, butter, served with tea" },
      { name: "Gözleme", price: 23, description: "Cheese or Spinach & Cheese served with tomato, olives, cucumber and tea" },
      { name: "Katmer", price: 23, description: "Flaky pastry served with tomato, cucumber, fetta cheese, olives, and tea" },
      { name: "Çiğ Börek", price: 23, description: "Cheese or Mince, served with tomato, cucumber, cacık dip & tea" },
      { name: "Köy Gözleme Breakfast Plate", price: 35, description: "Choice of Cheese or Spinach & Cheese, served with honey & cream, fetta cheese, jam, olives, cucumbers, tomatoes, parsley, pickles & tea" },
      { name: "Şehzade Big Breakfast Plate", price: 40, description: "Small Sigara Börek, pastirma, pickles, fetta, honey & cream, olives, jam, family zaatar börek, served with tea" },
      { name: "Cheese Omelette", price: 24, description: "Sumo Mozzarella and fetta cheese with eggs, cooked in a pan, served with tea" },
      { name: "Menemen", price: 24, description: "Tomatoes, tasty cheese, egg served with tea and bread" },
      { name: "Kıymalı Menemen", price: 27, description: "Tomatoes, tasty cheese, egg, mince meat, cooked in a pan & served with tea" },
      { name: "Sucuklu Menemen", price: 27, description: "Tomatoes, tasty cheese, egg, Turkish sausage, cooked in a pan & served with tea" },
      { name: "Sahanda Yumurta", price: null, description: "Egg cooked in a pan, served with tea" },
      { name: "Sucuklu Yumurta", price: 23, description: "Turkish sausage and egg cooked in a pan, served with tea" },
      { name: "Pastırmalı Yumurta", price: 24, description: "Turkish pastirami and egg cooked in a pan, served with tea" },
      { name: "Patatesli Yumurta", price: 23, description: "Cubed potatoes & eggs cooked in a pan & served with tea" },
      { name: "Patatesli Sucuklu Yumurta", price: 26, description: "Cubed potatoes, Turkish sausage, egg cooked in a pan & served with tea" },
      { name: "Egg & Onion Stir Fry", price: 23, description: "Onions, mushroom, red capsicum, eggs" },
      { name: "Extra Tea", price: 2, description: "Additional tea" },
      { name: "Extra Bread", price: 3.50, description: "Additional bread" },
      { name: "Breakfast Sides", price: 4, description: "Olives | Tomato | Cucumber | Cheese | Honey & Cream | Pastırma | Jam" },
    ],
  },
  {
    id: "turkish-pides",
    name: "Turkish Pides",
    emoji: "🫓",
    items: [
      { name: "Şehzade Etli Pide", price: 18, description: "Minced meat with vegetables, served on the stick", image: "/etli-pide.jpg" },
      { name: "Şehzade Etli & Yumurtalı Pide", price: 19, description: "Minced meat with vegetables & egg served on the stick" },
      { name: "Lahmacun", price: 10, description: "Minced meat blended with vegetables", image: "/lahmacun.jpg" },
      { name: "A - Tavuklu & Sebzeli", price: 18, description: "Chicken & veggies" },
      { name: "B - Ispanaklı & Peynirli", price: 17, description: "Spinach & Cheese", vegetarian: true },
      { name: "C - Veggie", price: 18, description: "Vegetarian pide", vegetarian: true },
      { name: "D - Peynirli Cheese", price: 17, description: "Cheese pide", vegetarian: true },
      { name: "E - Samsun", price: 17, description: "Minced meat with fried onion", image: "/samsun-pide.jpg" },
      { name: "F - Sucuklu & Yumurtalı", price: 18, description: "Turkish sausage and egg", image: "/sucuklu-pide.jpg" },
      { name: "G - Patatesli & Kaşar Peynirli", price: 18, description: "Potato & Cheese" },
      { name: "H - Sebzeli, Pastırmalı, Kaşar Peynirli", price: 18.50, description: "Veggie, Pastirma & Cheese" },
    ],
  },
  {
    id: "turkish-pastry",
    name: "Turkish Pastry",
    emoji: "🥐",
    items: [
      { name: "Domatesli Peynirli Sandwich Simit", price: 9.50, description: "Bangle with cheese & tomato with optional cucumber" },
      { name: "Sucuklu Peynirli Sandwich Simit", price: 9.50, description: "Bangle with cheese & Turkish sausage" },
      { name: "Sigara Börek", price: 4, description: "Savoury pastry with cheese filling" },
      { name: "Simit", price: 4, description: "Bangle" },
      { name: "Çarşaf Börek", price: 13, description: "Made by layered thin dough. Filling options: cheese or mince meat" },
      { name: "Poğaça - Plain", price: 5, description: "Round buttered pastry, plain" },
      { name: "Poğaça - Fetta Cheese & Sesame", price: 5, description: "Round buttered pastry with fetta cheese & sesame" },
    ],
  },
  {
    id: "chargrill-meals",
    name: "Chargrill Meals",
    emoji: "🔥",
    items: [
      { name: "Lamb Chops", price: 33.50, description: "Marinated lamb chops, chargrilled, served with rice, salad and dips" },
      { name: "Şehzade Mix Grill", price: 39, description: "Lamb chop, chicken and lamb doner, chicken shish, lamb shish, Adana, served with salad, rice & dips", image: "/mixed-grill.jpg", badge: "Signature" },
      { name: "Adana Kebab", price: 27, description: "Spicy lamb mince on a flat skewer, served with rice, salad and dips", image: "/adana-meal.jpg" },
      { name: "Chicken Shish", price: 27, description: "Marinated chicken cubes on a skewer, served with rice, salad and dips", image: "/chicken-doner.jpg" },
      { name: "Lamb OR Mixed Shish", price: 27, description: "Marinated lamb cubes on a skewer, served with rice, salad, and dips" },
      { name: "Chicken Shish Salad", price: 25, description: "4 Chicken shish skewers chargrilled, served on a bed of garden salad" },
      { name: "Şehzade Köfte", price: 26, description: "Mince lamb meatballs chargrilled, served with rice, salad & dips" },
    ],
  },
  {
    id: "traditional-meals",
    name: "Traditional Meals",
    emoji: "🍲",
    items: [
      { name: "Lamb Kavurma", price: 33, description: "Diced lamb with sauteed red capsicum, onions & spices, served with rice, dip & salad" },
      { name: "Chicken Kavurma", price: 33, description: "Diced chicken with red capsicum, onions & spices, served with rice, dip & salad" },
    ],
  },
  {
    id: "meals",
    name: "Meals",
    emoji: "🍽️",
    items: [
      { name: "Tereyağlı İskender", price: 26, description: "Sliced lamb on diced Turkish bread with tomato, butter sauce & yogurt on the side" },
      { name: "Beyti Kebab", price: 26, description: "Grilled minced meat on flat skewer wrapped in lavash bread, topped with tomato sauce, served with salad & yogurt", image: "/beyti.jpg" },
      { name: "HSP - Halal Snack Pack", price: 26, description: "Served on a hotplate with Mozzarella cheese & sauce of your choice (Garlic, Tomato, BBQ, Chilli & Sweet Chilli)" },
      { name: "Döner Kebab Meal", price: 26, options: ["Lamb", "Chicken", "Mixed"], description: "Shaved meat served with rice, salad & dips" },
      { name: "Mantı (Turkish Ravioli)", price: 23, description: "Stuffed pasta topped with yoghurt and tomato sauce with sumak", image: "/manti.jpg" },
    ],
  },
  {
    id: "wraps",
    name: "Wraps",
    emoji: "🌯",
    note: "Served in a flat toasted bread with salad and sauce. Add Can of Drink & Chips Combo +$5",
    items: [
      { name: "Chicken Döner", price: 16 },
      { name: "Lamb Döner", price: 16 },
      { name: "Mixed Döner", price: 16 },
      { name: "Köfte", price: 16 },
      { name: "Falafel", price: 16, vegetarian: true },
      { name: "Adana Kebab", price: 16 },
      { name: "Adana Lahmacun", price: 19.50, image: "/adana-lahmacun.jpg" },
      { name: "Chicken Lahmacun", price: 17 },
      { name: "Lamb Lahmacun", price: 17 },
      { name: "Chicken Shish", price: 17 },
      { name: "Lamb Shish", price: 17 },
      { name: "Mixed Shish", price: 17 },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    emoji: "🥣",
    items: [
      { name: "Mercimek (Lentil Soup)", price: 15, vegetarian: true },
      { name: "Paça (Lamb Shanks)", price: 17 },
      { name: "İşkembe (Tripe)", price: 17 },
      { name: "Beyran (Lamb Shanks, rice, chilli)", price: 17 },
    ],
  },
  {
    id: "vegetarian",
    name: "Vegetarian",
    emoji: "🌿",
    items: [
      { name: "Veggie Meal", price: 26, description: "Served with falafel, vine leaves, vegetarian içli köfte, rice, dips and salad", vegetarian: true, image: "/veggie-meal.jpg" },
      { name: "Vegetarian İçli Köfte", price: 26, description: "Stuffed with green lentils in broken wheat köfte, served with salad, rice & dips", vegetarian: true },
      { name: "Falafel Meal", price: 26, description: "Served with falafel, vine leaves, rice, dips and salad", vegetarian: true },
      { name: "Çiğ Köfte - 8 pieces", price: 13, description: "Served with lettuce, lemon & sauce", vegetarian: true },
      { name: "Çiğ Köfte - 15 pieces", price: 19, description: "Served with lettuce, lemon & sauce", vegetarian: true },
      { name: "Falafel (single)", price: 2, vegetarian: true },
      { name: "Falafel Wrap", price: 13, description: "In bread, with salad, hummus & sauce", vegetarian: true },
      { name: "White Rice - Small", price: 6, vegetarian: true },
      { name: "White Rice - Large", price: 9, vegetarian: true },
    ],
  },
  {
    id: "kids-meals",
    name: "Kids Meals",
    emoji: "🧒",
    note: "All Kids Meals served with rice, chips, juice box and sauce",
    items: [
      { name: "5 Chicken Nuggets", price: 16 },
      { name: "Şehzade Köfte", price: 16 },
      { name: "Mixed Döner Kebab", price: 16 },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    emoji: "🍟",
    items: [
      { name: "Chips - Small", price: 9, vegetarian: true },
      { name: "Chips - Large", price: 10, vegetarian: true },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    emoji: "🥗",
    items: [
      { name: "Chicken Shish Salad", price: 25 },
      { name: "Garden Salad - Small", price: 7, vegetarian: true },
      { name: "Garden Salad - Large", price: 9, vegetarian: true },
      { name: "Egg Salad", price: 18, vegetarian: true },
      { name: "Mix Pickle & Parsley Salad", price: 13, description: "Pickles, parsley, turnips, cucumber, tomatoes, onions", vegetarian: true },
    ],
  },
  {
    id: "dips",
    name: "Dips",
    emoji: "🫙",
    note: "Flavours: Hummus / Carrot / Capsicum / Cucumber (Cacık) / Eggplant / Hot (Acılı)",
    items: [
      { name: "Dip - Small", price: 7, vegetarian: true },
      { name: "Dip - Large", price: 9, vegetarian: true },
      { name: "Dip Platter - Small (4 Dips + Turkish Bread)", price: 10, vegetarian: true },
      { name: "Dip Platter - Large (4 Dips + Turkish Bread)", price: 13, vegetarian: true },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    emoji: "🍮",
    items: [
      { name: "Künefe", price: 16, description: "Pastry with cheese, served with syrup and ice-cream. Please allow 10–15 minutes.", image: "/kunefe.jpg" },
      { name: "Churros", price: null, description: "Served with cream & Nutella" },
      { name: "Baklava - Walnut", price: 3, priceNote: "each" },
      { name: "Baklava - Pistachio", price: 3.50, priceNote: "each" },
      { name: "Sütlaç (Rice Pudding)", price: 10 },
    ],
  },
  {
    id: "cold-drinks",
    name: "Cold Drinks",
    emoji: "🥤",
    items: [
      { name: "375ml Cans", price: 4 },
      { name: "Salaam Cola", price: 4 },
      { name: "Uludag Cans", price: 4 },
      { name: "Uludag Fruit Bottles", price: 4.50 },
      { name: "Sparkling Water", price: 4, vegetarian: true },
      { name: "Ayran - Small Bottle", price: 4.50 },
      { name: "Ayran - Large Bottle", price: 6 },
      { name: "V Can", price: 5 },
      { name: "Kids Juice Boxes", price: 3 },
      { name: "Orange Juice", price: 5.50, vegetarian: true },
    ],
  },
  {
    id: "hot-drinks",
    name: "Hot Drinks",
    emoji: "☕",
    items: [
      { name: "Latte", price: 5, vegetarian: true },
      { name: "Cappuccino", price: 5, vegetarian: true },
      { name: "Flat White", price: 5, vegetarian: true },
      { name: "Short Black", price: 5, vegetarian: true },
      { name: "Long Black", price: 5, vegetarian: true },
      { name: "Turkish Coffee", price: 5, vegetarian: true },
      { name: "Hot Chocolate", price: 5, vegetarian: true },
      { name: "Babycino", price: 5.50, vegetarian: true },
      { name: "Tea - Small", price: 2, vegetarian: true },
      { name: "Tea - Large", price: 3, vegetarian: true },
      { name: "Çaydanlık (Teapot)", price: 16, vegetarian: true },
    ],
  },
];
