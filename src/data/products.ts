import type { Product } from "@/types/product";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Minimalist Ceramic Pour-Over",
    price: 54.0,
    category: "Kitchen",
    image: "/products/ceramic-pourover.jpg",
    rating: 4.9,
  },
  {
    id: "prod-2",
    name: "Merino Wool Crewneck Knit",
    price: 128.0,
    category: "Apparel",
    image: "/products/merino-crewneck.jpg",
    rating: 4.8,
  },
  {
    id: "prod-3",
    name: "Brushed Brass Desk Lamp",
    price: 165.0,
    category: "Home Office",
    image: "/products/brass-desk-lamp.jpg",
    rating: 4.7,
  },
  {
    id: "prod-4",
    name: "Canvas Everyday Weekender",
    price: 142.0,
    category: "Accessories",
    image: "/products/canvas-weekender.jpg",
    rating: 4.9,
  },
  {
    id: "prod-5",
    name: "Walnut Acoustic Phone Dock",
    price: 48.0,
    category: "Home Office",
    image: "/products/walnut-dock.jpg",
    rating: 4.6,
  },
  {
    id: "prod-6",
    name: "Stoneware Espresso Duo",
    price: 38.0,
    category: "Kitchen",
    image: "/products/espresso-duo.jpg",
    rating: 4.8,
  },
  {
    id: "prod-7",
    name: "Organic Linen Throw Blanket",
    price: 96.0,
    category: "Living",
    image: "/products/linen-throw.jpg",
    rating: 4.7,
  },
  {
    id: "prod-8",
    name: "Matte Insulated Water Flask",
    price: 34.0,
    category: "Accessories",
    image: "/products/insulated-flask.jpg",
    rating: 4.5,
  },
  {
    id: "prod-9",
    name: "Tailored Twill Overshirt",
    price: 112.0,
    category: "Apparel",
    image: "/products/twill-overshirt.svg",
    rating: 4.8,
  },
  {
    id: "prod-10",
    name: "Ribbed Glass Carafe Set",
    price: 46.0,
    category: "Kitchen",
    image: "/products/glass-carafe.jpg",
    rating: 4.6,
  },
  {
    id: "prod-11",
    name: "Leather Tech Organizer",
    price: 78.0,
    category: "Accessories",
    image: "/products/leather-organizer.jpg",
    rating: 4.9,
  },
  {
    id: "prod-12",
    name: "Architectural Concrete Planter",
    price: 58.0,
    category: "Living",
    image: "/products/concrete-planter.jpg",
    rating: 4.7,
  },
];

export const PRODUCT_MAP = new Map<string, Product>(
  MOCK_PRODUCTS.map((product) => [product.id, product])
);
