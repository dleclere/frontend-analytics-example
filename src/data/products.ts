export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "prod-001",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life.",
    price: 199.99,
    image: "https://picsum.photos/seed/headphones/400/300",
    category: "Electronics",
  },
  {
    id: "prod-002",
    name: "Mechanical Keyboard",
    description: "Hot-swappable mechanical keyboard with RGB backlighting.",
    price: 149.99,
    image: "https://picsum.photos/seed/keyboard/400/300",
    category: "Electronics",
  },
  {
    id: "prod-003",
    name: "Running Shoes",
    description: "Lightweight running shoes with responsive cushioning.",
    price: 129.99,
    image: "https://picsum.photos/seed/shoes/400/300",
    category: "Sports",
  },
  {
    id: "prod-004",
    name: "Coffee Maker",
    description: "Programmable drip coffee maker with thermal carafe.",
    price: 89.99,
    image: "https://picsum.photos/seed/coffee/400/300",
    category: "Home",
  },
  {
    id: "prod-005",
    name: "Backpack",
    description: "Water-resistant laptop backpack with USB charging port.",
    price: 69.99,
    image: "https://picsum.photos/seed/backpack/400/300",
    category: "Accessories",
  },
  {
    id: "prod-006",
    name: "Smart Watch",
    description: "Fitness tracking smart watch with heart rate monitor and GPS.",
    price: 249.99,
    image: "https://picsum.photos/seed/watch/400/300",
    category: "Electronics",
  },
];
