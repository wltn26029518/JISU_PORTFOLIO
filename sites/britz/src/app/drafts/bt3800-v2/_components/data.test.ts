import { expect, test } from "vitest";
import {
  addToCart,
  cartCount,
  dragDirection,
  EMPTY_CART,
  parseCart,
  parseState,
  stepMotion,
  toQuery,
  won,
} from "./data";

const parse = (query: string) => parseState(new URLSearchParams(query));

test("starts at the intro without a known screen", () => {
  expect(parse("")).toMatchObject({ screen: "intro", color: "black" });
  expect(parse("screen=nope&color=red&photo=9&feature=x")).toEqual(parse(""));
});

test("a query leads back to the same state", () => {
  for (const query of [
    "screen=about&color=white",
    "screen=features&color=black&feature=driver",
    "screen=buy&color=white&photo=3",
  ])
    expect(toQuery(parse(query))).toBe(`?${query}`);
});

test("drags follow the larger movement", () => {
  expect(dragDirection(5, -40)).toBe(1);
  expect(dragDirection(-40, 5)).toBe(1);
  expect(dragDirection(5, 40)).toBe(-1);
  expect(dragDirection(40, -5)).toBe(-1);
});

test("transitions keep the prototype's timing", () => {
  expect(stepMotion("intro", "noise", "black").ms).toBe(1000);
  expect(stepMotion("noise", "points", "black").easing).toBe("linear");
  expect(stepMotion("spec", "about", "black").ms).toBe(500);
  expect(stepMotion("spec", "about", "white").kind).toBe("move");
});

test("the cart holds up to ten of each color", () => {
  let cart = addToCart(EMPTY_CART, "black", 7);
  cart = addToCart(cart, "black", 7);
  cart = addToCart(cart, "white", 1);
  expect(cart).toEqual({ black: 10, white: 1 });
  expect(won(cartCount(cart))).toBe("₩528,000");
  expect(won(0)).toBe("₩0");
});

test("a saved cart is read back, and broken data is ignored", () => {
  const cart = { black: 2, white: 0 };
  expect(parseCart(JSON.stringify(cart))).toEqual(cart);
  expect(parseCart('{"black":99,"white":"3"}')).toEqual({
    black: 10,
    white: 0,
  });
  for (const broken of [null, "", "{", "null", "[]", "5"])
    expect(parseCart(broken)).toEqual(EMPTY_CART);
});
