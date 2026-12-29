import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { PORTFOLIO } from "./portfolio";
import { ZONES, zoneRewrites } from "./zones";

test("every link leads to a known site and every picture exists", () => {
  for (const { href, image } of PORTFOLIO) {
    if (href) {
      expect(ZONES.some((z) => `${href}/`.startsWith(`${z.path}/`))).toBe(true);
    }
    if (image) expect(existsSync(`public${image.src}`)).toBe(true);
  }
});

test("a deployed address replaces the local one", () => {
  const [root, nested] = zoneRewrites({ BRITZ_URL: "https://britz.example" });
  expect(root.destination).toBe("https://britz.example/britz");
  expect(nested.destination).toBe("https://britz.example/britz/:path+");
  expect(zoneRewrites({})[0].destination).toBe("http://localhost:3000/britz");
});
