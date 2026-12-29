import { useMemo, useSyncExternalStore } from "react";
import { parseCart, type Cart } from "./data";

const KEY = "drafts/bt3800-v2/cart";
const listeners = new Set<() => void>();
// Used when the browser does not allow storage, so the cart still works.
let memory: string | null = null;

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function save(cart: Cart) {
  memory = JSON.stringify(cart);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // Kept in memory above.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed it.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** The cart stays in this browser after a refresh. */
export function useCart() {
  const stored = useSyncExternalStore(subscribe, read, () => null);
  return [useMemo(() => parseCart(stored), [stored]), save] as const;
}
