import { beforeEach, expect, test } from "vitest";
import {
  cartCount,
  cartTotal,
  MAX_QUANTITY,
  readSavedItems,
  useCart,
} from "@/stores/cart";

beforeEach(() => useCart.setState({ items: [] }));

test("adding the same product twice raises its quantity", () => {
  const { add } = useCart.getState();
  add("strawberry");
  add("cherry");
  add("strawberry");

  const { items } = useCart.getState();
  expect(items).toEqual([
    { id: "strawberry", quantity: 2 },
    { id: "cherry", quantity: 1 },
  ]);
  expect(cartCount(items)).toBe(3);
  expect(cartTotal(items)).toBe(40500);
});

test("quantity stays between 1 and the maximum", () => {
  const { add, setQuantity } = useCart.getState();
  add("peach");
  setQuantity("peach", 0);
  expect(useCart.getState().items[0].quantity).toBe(1);
  setQuantity("peach", 1000);
  expect(useCart.getState().items[0].quantity).toBe(MAX_QUANTITY);
});

test("removing a product takes it out of the cart", () => {
  const { add, remove } = useCart.getState();
  add("peach");
  remove("peach");
  expect(useCart.getState().items).toEqual([]);
});

test("broken saved data is ignored", () => {
  expect(readSavedItems(null)).toEqual([]);
  expect(readSavedItems({ items: "x" })).toEqual([]);
  expect(
    readSavedItems({
      items: [
        null,
        { id: "melon", quantity: 1 },
        { id: "peach", quantity: "2" },
        { id: "cherry", quantity: -3 },
      ],
    }),
  ).toEqual([{ id: "cherry", quantity: 1 }]);
});
