import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { DRAFTS } from "./drafts";

test("the list and the draft folders match", () => {
  const root = join(process.cwd(), "src/app/drafts");
  const folders = readdirSync(root, { withFileTypes: true })
    .filter(
      (e) => e.isDirectory() && existsSync(join(root, e.name, "page.tsx")),
    )
    .map((e) => e.name);
  expect(DRAFTS.map((d) => d.slug).sort()).toEqual(folders.sort());
});
