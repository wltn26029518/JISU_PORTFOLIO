import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct, isProductId, type ProductId } from "@/lib/products";

export const MAX_QUANTITY = 99;

export type CartItem = { id: ProductId; quantity: number };

type CartState = {
  items: CartItem[];
  add: (id: ProductId) => void;
  setQuantity: (id: ProductId, quantity: number) => void;
  remove: (id: ProductId) => void;
};

const clamp = (quantity: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)));

/** Browser storage can hold anything, so keep only valid, unique items. */
export function readSavedItems(saved: unknown): CartItem[] {
  const items = (saved as { items?: unknown } | null)?.items;
  if (!Array.isArray(items)) return [];
  const valid = new Map<ProductId, CartItem>();
  for (const item of items) {
    if (isProductId(item?.id) && Number.isFinite(item?.quantity)) {
      valid.set(item.id, { id: item.id, quantity: clamp(item.quantity) });
    }
  }
  return [...valid.values()];
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (id) =>
        set(({ items }) => ({
          items: items.some((item) => item.id === id)
            ? items.map((item) =>
                item.id === id
                  ? { id, quantity: clamp(item.quantity + 1) }
                  : item,
              )
            : [...items, { id, quantity: 1 }],
        })),
      setQuantity: (id, quantity) =>
        set(({ items }) => ({
          items: items.map((item) =>
            item.id === id ? { id, quantity: clamp(quantity) } : item,
          ),
        })),
      remove: (id) =>
        set(({ items }) => ({ items: items.filter((item) => item.id !== id) })),
    }),
    {
      name: "puregarden-cart",
      partialize: ({ items }) => ({ items }),
      merge: (saved, current) => ({ ...current, items: readSavedItems(saved) }),
      // Loaded after hydration, so the first render matches the server.
      skipHydration: true,
    },
  ),
);

export const cartCount = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);

export const cartTotal = (items: CartItem[]) =>
  items.reduce(
    (sum, item) => sum + getProduct(item.id).price * item.quantity,
    0,
  );
