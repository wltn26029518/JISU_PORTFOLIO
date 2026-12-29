import { asset } from "@/lib/base-path";

export const PRODUCT_IDS = [
  "strawberry",
  "raspberry",
  "peach",
  "cherry",
] as const;

export type ProductId = (typeof PRODUCT_IDS)[number];

export type Product = {
  id: ProductId;
  name: string;
  /** Name in the menu and footer. */
  label: string;
  price: number;
  listPrice: number;
  /** Color of the menu item on hover. */
  color: string;
  image: string;
  modelImage: string;
};

const product = (
  id: ProductId,
  name: string,
  english: string,
  color: string,
): Product => ({
  id,
  name,
  label: `${name} (${english})`,
  price: 13500,
  listPrice: 18000,
  color,
  image: asset(`/images/product-${id}.webp`),
  modelImage: asset(`/images/model-${id}.webp`),
});

export const PRODUCTS: Product[] = [
  product("strawberry", "딸기", "Strawberry", "#fa4f69"),
  product("raspberry", "라즈베리", "Raspberry", "#cc427a"),
  product("peach", "복숭아", "Peach", "#fa7c41"),
  product("cherry", "체리", "Cherry", "#960b27"),
];

export const isProductId = (value: unknown): value is ProductId =>
  PRODUCT_IDS.includes(value as ProductId);

export const getProduct = (id: ProductId) =>
  PRODUCTS.find((item) => item.id === id)!;

export const discountPercent = ({ price, listPrice }: Product) =>
  Math.round((1 - price / listPrice) * 100);

export const formatNumber = (value: number) => value.toLocaleString("ko-KR");
