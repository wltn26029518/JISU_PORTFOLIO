import { expect, test } from "@playwright/test";

test("home page loads without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/puregarden");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  // Proves the client bundle hydrated and the dev tools are wired up.
  await expect(
    page.getByRole("button", { name: /tanstack query devtools/i }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
