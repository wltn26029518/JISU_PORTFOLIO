import { describe, expect, it } from "vitest";
import { ANGLES, COLORS, colorMotion, parseState, stateQuery } from "./data";

describe("product state in the URL", () => {
  it("round-trips every color and angle", () => {
    for (const color of COLORS) {
      for (const angle of ANGLES) {
        const state = { color, angle };
        expect(parseState(new URLSearchParams(stateQuery(state)))).toEqual(
          state,
        );
      }
    }
  });

  it.each(["", "color=pink&angle=9", "angle=2.5", "color=&angle="])(
    "falls back to the first screen for %j",
    (query) => {
      expect(parseState(new URLSearchParams(query))).toEqual({
        color: "black",
        angle: 1,
      });
    },
  );
});

it("uses the prototype's shorter color transition only from the first frame", () => {
  expect(colorMotion({ color: "black", angle: 1 }).duration).toBe(300);
  expect(colorMotion({ color: "black", angle: 2 }).duration).toBe(600);
  expect(colorMotion({ color: "white", angle: 1 }).duration).toBe(600);
});
