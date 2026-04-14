export interface Drink {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
}

export const drinks: Drink[] = [
  {
    id: "espresso",
    name: "Espresso",
    description: "Rich and bold single shot of pure coffee perfection",
    price: 3.5,
    emoji: "☕",
  },
  {
    id: "latte",
    name: "Caramel Latte",
    description: "Smooth espresso with steamed milk and caramel drizzle",
    price: 5.5,
    emoji: "🥛",
  },
  {
    id: "mocha",
    name: "Double Mocha",
    description: "Chocolate and espresso blended with creamy milk foam",
    price: 6.0,
    emoji: "🍫",
  },
  {
    id: "matcha",
    name: "Iced Matcha",
    description: "Ceremonial grade matcha shaken with oat milk over ice",
    price: 5.0,
    emoji: "🍵",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Slow-steeped for 18 hours, served ice cold",
    price: 4.5,
    emoji: "🧊",
  },
];
