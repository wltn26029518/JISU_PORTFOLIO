import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { asset, BASE_PATH } from "@/lib/base-path";
import {
  dragDirection,
  parseSlide,
  SECTIONS,
  SLIDE_INFO,
  SLIDES,
  STORY_MENU,
  storyQuery,
} from "./story-data";

describe("slide in the URL", () => {
  it("round-trips every slide", () => {
    for (const slide of SLIDES) {
      expect(parseSlide(new URLSearchParams(storyQuery(slide)))).toBe(slide);
    }
  });

  it.each(["", "slide=0", "slide=5", "slide=2.5", "slide=x"])(
    "falls back to the first slide for %j",
    (query) => {
      expect(parseSlide(new URLSearchParams(query))).toBe(1);
    },
  );
});

describe("drag areas from the prototype", () => {
  it("goes back from the top strip and on from the bottom one, in any direction", () => {
    for (const dy of [-50, 50]) {
      expect(dragDirection(0.2, dy)).toBe(-1);
      expect(dragDirection(0.8, dy)).toBe(1);
    }
  });

  it("follows the drag direction in between", () => {
    expect(dragDirection(0.5, -50)).toBe(1);
    expect(dragDirection(0.5, 50)).toBe(-1);
  });
});

it("has every picture, and menus that lead to existing sections", () => {
  const files = [
    ...Object.values(SLIDE_INFO).flatMap((s) => [s.src, s.still ?? s.src]),
    ...SECTIONS.flatMap(({ id }) => [
      asset(`/drafts/bt3800/${id}.webp`),
      asset(`/drafts/bt3800/${id}-still.webp`),
    ]),
  ];
  for (const file of files) {
    expect(
      existsSync(path.join("public", file.replace(BASE_PATH, ""))),
      file,
    ).toBe(true);
  }
  for (const { section } of STORY_MENU) {
    if (section) expect(SECTIONS.map((s) => s.id)).toContain(section);
  }
});
