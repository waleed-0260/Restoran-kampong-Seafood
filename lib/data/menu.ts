export type MenuCategory =
  | "Signature Crabs"
  | "Lala & Clams"
  | "Fish"
  | "Squid & Prawns"
  | "Tofu & Vegetables"
  | "Chicken"
  | "Drinks";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  mustTry?: boolean;
}

export const menuCategories: MenuCategory[] = [
  "Signature Crabs",
  "Lala & Clams",
  "Fish",
  "Squid & Prawns",
  "Tofu & Vegetables",
  "Chicken",
  "Drinks",
];

export const menuItems: MenuItem[] = [
  // Signature Crabs
  {
    id: "sweet-sour-chilli-crab",
    name: "Sweet & Sour Chilli Crab",
    description: "Our signature crab in a rich tangy sauce, balancing sweet and spice.",
    price: 68,
    category: "Signature Crabs",
    mustTry: true,
  },
  {
    id: "salted-egg-crab",
    name: "Salted Egg Crab",
    description: "Fresh crab wok-fried in a creamy, savory salted egg yolk coating.",
    price: 65,
    category: "Signature Crabs",
  },
  {
    id: "kam-heong-crab",
    name: "Kam Heong Crab",
    description: "Fragrant golden-sauce crab with curry leaves, chili and garlic.",
    price: 65,
    category: "Signature Crabs",
  },
  {
    id: "butter-milk-crab",
    name: "Butter Milk Crab",
    description: "Crab wok-tossed in a rich, silky buttermilk sauce.",
    price: 65,
    category: "Signature Crabs",
  },
  // Lala & Clams
  {
    id: "signature-lala-soup",
    name: "Signature Lala Soup (Superior Soup)",
    description: "Clear, savory broth with plump juicy Sabak clams and fragrant herbs.",
    price: 28,
    category: "Lala & Clams",
    mustTry: true,
  },
  {
    id: "kam-heong-lala",
    name: "Kam Heong Lala",
    description: "Clams stir-fried with curry leaves, chili, garlic and belacan.",
    price: 26,
    category: "Lala & Clams",
    mustTry: true,
  },
  {
    id: "drunken-lala",
    name: "Drunken Lala (Chinese Wine)",
    description: "Juicy lala clams simmered in a fragrant Chinese wine broth.",
    price: 26,
    category: "Lala & Clams",
  },
  {
    id: "sambal-lala",
    name: "Sambal Lala",
    description: "Clams wok-fried in a fiery homemade sambal.",
    price: 24,
    category: "Lala & Clams",
  },
  // Fish
  {
    id: "deep-fried-senangin",
    name: "Deep Fried Senangin (Threadfin)",
    description: "Crispy whole-fried threadfin fish, a must-try classic.",
    price: 48,
    category: "Fish",
    mustTry: true,
  },
  {
    id: "nyonya-sauce-steam-fish",
    name: "Nyonya Sauce Steam Fish",
    description: "Peranakan-style steamed fish in a tangy, spiced nyonya sauce.",
    price: 45,
    category: "Fish",
    mustTry: true,
  },
  {
    id: "asam-pedas-fish",
    name: "Parit Jawa Asam Pedas Fish",
    description: "Our signature sour-spicy fish curry, coastal Johor style.",
    price: 42,
    category: "Fish",
    mustTry: true,
  },
  {
    id: "curry-grouper-fish-head",
    name: "Curry Grouper Fish Head",
    description: "Succulent fish head simmered in a creamy herbed curry.",
    price: 55,
    category: "Fish",
  },
  {
    id: "sweet-sour-fillet-haruan",
    name: "Sweet Sour Fillet Ikan Haruan",
    description: "Sliced snakehead fish fillet in classic sweet sour style.",
    price: 38,
    category: "Fish",
  },
  {
    id: "deep-fried-ma-yau",
    name: "Deep Fried Ma Yau (Croaker)",
    description: "Whole golden-fried croaker fish, crispy through and through.",
    price: 40,
    category: "Fish",
  },
  // Squid & Prawns
  {
    id: "garlic-butter-prawn",
    name: "Garlic Butter Prawn",
    description: "Addictive prawns tossed in a rich garlic butter sauce.",
    price: 35,
    category: "Squid & Prawns",
  },
  {
    id: "hua-teow-prawn",
    name: '"Hua Teow" Prawn (Chinese Wine)',
    description: "Prawns marinated in traditional Hua Tiow Chinese wine.",
    price: 35,
    category: "Squid & Prawns",
  },
  {
    id: "spicy-sotong-prawns",
    name: "Parit Jawa Spicy Sotong & Prawns",
    description: "Our house specialty combo of squid and prawns in a spicy sauce.",
    price: 32,
    category: "Squid & Prawns",
  },
  {
    id: "sambal-petai-sotong",
    name: "Sambal Petai Sotong",
    description: "Squid with petai beans in a fiery homemade sambal.",
    price: 28,
    category: "Squid & Prawns",
  },
  {
    id: "kam-heong-sotong",
    name: "Kam Heong Sotong",
    description: "Aromatic squid wok-fried in a golden fragrant sauce.",
    price: 28,
    category: "Squid & Prawns",
  },
  // Tofu & Vegetables
  {
    id: "choi-heong-tofu",
    name: "Signature Choi Heong Tofu",
    description: "Crispy homemade tofu cubes in a savory aromatic soy sauce.",
    price: 22,
    category: "Tofu & Vegetables",
  },
  {
    id: "pumpkin-tofu",
    name: "Pumpkin Tofu",
    description: "Smooth silky beancurd bathed in a sweet pumpkin sauce.",
    price: 20,
    category: "Tofu & Vegetables",
    mustTry: true,
  },
  {
    id: "broccoli-tofu-crab-meat",
    name: "Broccoli Tofu with Crab Meat",
    description: "Smooth tofu and broccoli in a rich crab meat sauce.",
    price: 25,
    category: "Tofu & Vegetables",
  },
  {
    id: "twin-style-kai-lan",
    name: "Twin Style Kai Lan",
    description: "Half deep-fried with ikan bilis, half wok-tossed — best of both.",
    price: 20,
    category: "Tofu & Vegetables",
  },
  {
    id: "sambal-potato-leaves",
    name: "Sambal Potato Leaves",
    description: "Tender potato leaves wok-fried in a spicy sambal.",
    price: 16,
    category: "Tofu & Vegetables",
  },
  {
    id: "kangkong-belacan",
    name: "Kangkong Belacan",
    description: "Water spinach stir-fried with fragrant belacan chili.",
    price: 16,
    category: "Tofu & Vegetables",
  },
  {
    id: "claypot-brinjal",
    name: "Claypot Brinjal",
    description: "Comforting braised eggplant in a claypot, a vegetarian favorite.",
    price: 18,
    category: "Tofu & Vegetables",
  },
  {
    id: "lo-hon-chai",
    name: "Lo Hon Chai (Abalone Sauce)",
    description: "Mixed vegetables braised in a light abalone sauce.",
    price: 22,
    category: "Tofu & Vegetables",
  },
  // Chicken
  {
    id: "honey-sesame-chicken",
    name: "Honey Sesame Chicken",
    description: "Sweet-savory crowd pleaser glazed in honey sesame sauce.",
    price: 28,
    category: "Chicken",
  },
  {
    id: "pandan-chicken",
    name: "Pandan Chicken",
    description: "Grilled pandan-wrapped chicken marinated in coconut.",
    price: 26,
    category: "Chicken",
  },
  // Drinks
  {
    id: "chinese-tea",
    name: "Chinese Tea (pot)",
    description: "A warm pot of traditional Chinese tea.",
    price: 5,
    category: "Drinks",
  },
  {
    id: "lime-juice",
    name: "Lime Juice",
    description: "Freshly squeezed, cool and refreshing.",
    price: 6,
    category: "Drinks",
  },
  {
    id: "coconut-water",
    name: "Coconut Water",
    description: "Served straight and chilled, naturally sweet.",
    price: 8,
    category: "Drinks",
  },
  {
    id: "soya-bean",
    name: "Soya Bean",
    description: "Smooth, lightly sweetened soya bean drink.",
    price: 5,
    category: "Drinks",
  },
];

export const signatureDishes = menuItems.filter((item) =>
  ["sweet-sour-chilli-crab", "asam-pedas-fish", "signature-lala-soup", "deep-fried-senangin", "kam-heong-lala", "garlic-butter-prawn"].includes(item.id)
);

export const mustTryDishes = menuItems.filter((item) =>
  ["sweet-sour-chilli-crab", "asam-pedas-fish", "signature-lala-soup", "deep-fried-senangin"].includes(item.id)
);
