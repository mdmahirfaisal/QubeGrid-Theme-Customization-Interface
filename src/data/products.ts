import type { Product } from "@/types/product";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Minimalist Ceramic Pour-Over",
    price: 54.0,
    category: "Kitchen",
    image: "https://picsum.photos/seed/ceramic-pourover/600/600",
    rating: 4.9,
  },
  {
    id: "prod-2",
    name: "Merino Wool Crewneck Knit",
    price: 128.0,
    category: "Apparel",
    image: "https://picsum.photos/seed/merino-crewneck/600/600",
    rating: 4.8,
  },
  {
    id: "prod-3",
    name: "Brushed Brass Desk Lamp",
    price: 165.0,
    category: "Home Office",
    image: "https://picsum.photos/seed/brass-desk-lamp/600/600",
    rating: 4.7,
  },
  {
    id: "prod-4",
    name: "Canvas Everyday Weekender",
    price: 142.0,
    category: "Accessories",
    image: "https://picsum.photos/seed/canvas-weekender/600/600",
    rating: 4.9,
  },
  {
    id: "prod-5",
    name: "Walnut Acoustic Phone Dock",
    price: 48.0,
    category: "Home Office",
    image: "https://picsum.photos/seed/walnut-dock/600/600",
    rating: 4.6,
  },
  {
    id: "prod-6",
    name: "Stoneware Espresso Duo",
    price: 38.0,
    category: "Kitchen",
    image: "https://picsum.photos/seed/espresso-duo/600/600",
    rating: 4.8,
  },
  {
    id: "prod-7",
    name: "Organic Linen Throw Blanket",
    price: 96.0,
    category: "Living",
    image: "https://picsum.photos/seed/linen-throw/600/600",
    rating: 4.7,
  },
  {
    id: "prod-8",
    name: "Matte Insulated Water Flask",
    price: 34.0,
    category: "Accessories",
    image: "https://picsum.photos/seed/insulated-flask/600/600",
    rating: 4.5,
  },
  {
    id: "prod-9",
    name: "Tailored Twill Overshirt",
    price: 112.0,
    category: "Apparel",
    image: "https://picsum.photos/seed/twill-overshirt/600/600",
    rating: 4.8,
  },
  {
    id: "prod-10",
    name: "Ribbed Glass Carafe Set",
    price: 46.0,
    category: "Kitchen",
    image: "https://picsum.photos/seed/glass-carafe/600/600",
    rating: 4.6,
  },
  {
    id: "prod-11",
    name: "Leather Tech Organizer",
    price: 78.0,
    category: "Accessories",
    image: "https://picsum.photos/seed/leather-organizer/600/600",
    rating: 4.9,
  },
  {
    id: "prod-12",
    name: "Architectural Concrete Planter",
    price: 58.0,
    category: "Living",
    image: "https://picsum.photos/seed/concrete-planter/600/600",
    rating: 4.7,
  },
];

export const PRODUCT_MAP = new Map<string, Product>(
  MOCK_PRODUCTS.map((product) => [product.id, product])
);

