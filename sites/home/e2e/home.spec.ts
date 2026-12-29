import { expect, test } from "@playwright/test";
import { PORTFOLIO } from "../src/lib/portfolio";

test("home lists the portfolio without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(
    PORTFOLIO.length,
  );
  await expect(page.getByRole("link", { name: /BRITZ/ })).toHaveAttribute(
    "href",
    /^\/britz/,
  );
  await expect(page.getByRole("link", { name: /퓨어가든/ })).toHaveAttribute(
    "href",
    "/puregarden",
  );
  await expect(page.getByRole("link", { name: /그릭톡/ })).toHaveAttribute(
    "href",
    "/greektok",
  );
  expect(errors).toEqual([]);
});
