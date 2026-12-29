import { expect, test, type Page } from "@playwright/test";

const isPaused = (page: Page) =>
  page
    .locator("#texture video")
    .evaluateAll((videos: HTMLVideoElement[]) => videos.map((v) => v.paused));

const showVideos = (page: Page) =>
  page.getByRole("button", { name: /^영상/ }).scrollIntoViewIfNeeded();

test("home page loads without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/greektok");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  // Proves the client bundle hydrated and the dev tools are wired up.
  await expect(
    page.getByRole("button", { name: /tanstack query devtools/i }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("every menu link goes to its section", async ({ page }) => {
  await page.goto("/greektok");
  const menu = page.getByRole("navigation", { name: "주요 메뉴" });
  for (const link of await menu.getByRole("link").all()) {
    const id = (await link.getAttribute("href"))!;
    await link.click();
    await expect(page.locator(id)).toBeInViewport();
    await expect
      .poll(() =>
        page.locator(id).evaluate((el) => el.getBoundingClientRect().top),
      )
      .toBeCloseTo(0, -1);
  }
});

test("the texture videos play on screen and can be stopped", async ({
  page,
}) => {
  await page.goto("/greektok");
  expect(await isPaused(page)).toEqual([true, true]);

  await showVideos(page);
  await expect.poll(() => isPaused(page)).toEqual([false, false]);

  await page.getByRole("button", { name: "영상 멈추기" }).click();
  await expect.poll(() => isPaused(page)).toEqual([true, true]);
  await expect(page.getByRole("button", { name: "영상 재생" })).toBeVisible();
});

test("with reduced motion the videos wait for the play button", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/greektok");
  await showVideos(page);
  await page.waitForTimeout(500);
  expect(await isPaused(page)).toEqual([true, true]);

  await page.getByRole("button", { name: "영상 재생" }).click();
  await expect.poll(() => isPaused(page)).toEqual([false, false]);
});

for (const width of [360, 768, 1024]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/greektok");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });
}

test("the page fills the window, however wide or tall", async ({ page }) => {
  for (const [width, height] of [
    [1440, 900],
    [2560, 1500],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/greektok");
    const hero = await page.locator("main > section").first().boundingBox();
    expect(hero!.width).toBe(width);
    expect(hero!.height).toBeGreaterThanOrEqual(height);
    // The content grows with the window instead of stopping at one size.
    const content = await page.locator("footer p >> nth=0").boundingBox();
    expect(content!.width / width).toBeGreaterThan(0.85);
  }
});
