import { expect, test, type Page } from "@playwright/test";

const slide = (page: Page, number: number) =>
  page.getByRole("button", { name: `${number}번째 화면` });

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

test("the hero moves on by itself and stops under the pointer", async ({
  page,
}) => {
  await page.goto("/puregarden");
  await expect(slide(page, 2)).toHaveAttribute("aria-current", "true");

  await slide(page, 5).click();
  await expect(slide(page, 5)).toHaveAttribute("aria-current", "true");
  await expect(
    page.getByText("햇살을 머금은 갓 수확 복숭아처럼 따스한 피치 코랄"),
  ).toHaveCSS("opacity", "1");
  await page.waitForTimeout(4000);
  await expect(slide(page, 5)).toHaveAttribute("aria-current", "true");
});

const storyVideo = (page: Page) => page.locator("#story video");
const isPaused = (page: Page) =>
  storyVideo(page).evaluate((video: HTMLVideoElement) => video.paused);

test("the story video plays silently only while it is on screen", async ({
  page,
}) => {
  await page.goto("/puregarden");
  expect(await isPaused(page)).toBe(true);

  await storyVideo(page).scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      storyVideo(page).evaluate((video: HTMLVideoElement) => video.currentTime),
    )
    .toBeGreaterThan(0.3);
  expect(
    await storyVideo(page).evaluate((video: HTMLVideoElement) => video.muted),
  ).toBe(true);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(() => isPaused(page)).toBe(true);
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("nothing moves by itself", async ({ page }) => {
    await page.goto("/puregarden");
    await page.waitForTimeout(4000);
    await expect(slide(page, 1)).toHaveAttribute("aria-current", "true");
    await storyVideo(page).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    expect(await isPaused(page)).toBe(true);
  });

  test("the menu opens one group at a time and goes to a section", async ({
    page,
  }) => {
    await page.goto("/puregarden");
    const opener = page.getByRole("button", { name: "Menu 열기" });
    const menu = page.getByRole("dialog", { name: "메뉴" });
    const brand = menu.getByRole("button", { name: "Brand" });
    const pureGlow = menu.getByRole("button", { name: "Pure Glow" });

    await opener.click();
    await brand.click();
    await expect(brand).toHaveAttribute("aria-expanded", "true");
    await pureGlow.click();
    await expect(brand).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(opener).toBeFocused();

    await opener.click();
    await menu.getByRole("link", { name: "체리 (Cherry)" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#cherry$/);
    await expect(
      page.getByRole("heading", { name: "퓨어 글로우 틴트 [체리]" }),
    ).toBeInViewport();
  });

  test("Event says it is not ready yet, inside the menu", async ({ page }) => {
    await page.goto("/puregarden");
    await page.getByRole("button", { name: "Menu 열기" }).click();
    const menu = page.getByRole("dialog", { name: "메뉴" });
    await menu.getByRole("button", { name: "Community" }).click();
    await menu.getByRole("button", { name: "Event" }).click();
    await expect(menu.getByRole("status")).toHaveText("준비 중입니다");
  });

  test("the cart adds, counts, removes and survives a reload", async ({
    page,
  }) => {
    await page.goto("/puregarden");
    const cart = page.getByRole("dialog", { name: "장바구니" });
    const add = (name: string) =>
      page.getByRole("button", { name: `${name} 틴트 장바구니에 담기` });

    await add("딸기").click();
    await expect(cart).toContainText("ADD TO CART (1)");
    await cart.getByRole("button", { name: "하나 더하기" }).click();
    await expect(cart).toContainText("₩27,000");

    // Outside the panel, on the backdrop.
    await page.mouse.click(100, 400);
    await expect(cart).toBeHidden();

    await add("복숭아").click();
    await expect(cart).toContainText("₩40,500");

    await page.reload();
    await page.getByRole("button", { name: "장바구니 열기" }).click();
    await expect(cart).toContainText("ADD TO CART (3)");
    await cart.getByRole("button", { name: "딸기 삭제" }).click();
    await cart.getByRole("button", { name: "복숭아 삭제" }).click();
    await expect(cart).toContainText("₩0");
  });

  test("review arrows go around in both directions", async ({ page }) => {
    await page.goto("/puregarden");
    const first = page.locator("#review ul[data-active=true] li").first();
    await expect(first).toContainText("[딸기]");
    await page.getByRole("button", { name: "이전 리뷰" }).click();
    await expect(first).toContainText("[라즈베리] 외");
    await page.getByRole("button", { name: "다음 리뷰" }).click();
    await page.getByRole("button", { name: "다음 리뷰" }).click();
    await expect(first).toContainText("[복숭아]");
  });

  test("a phone has no sideways scroll and can close the cart", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/puregarden");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);

    const opener = page.getByRole("button", { name: "장바구니 열기" });
    await expect(opener).toBeInViewport({ ratio: 1 });
    await opener.click();
    const cart = page.getByRole("dialog", { name: "장바구니" });
    await cart.getByRole("button", { name: "닫기" }).click();
    await expect(cart).toBeHidden();
  });
});

test("the page fills the window, however wide or tall", async ({ page }) => {
  for (const [width, height] of [
    [1440, 900],
    [2560, 1500],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/puregarden");
    const hero = await page.locator("main > section").first().boundingBox();
    expect(hero!.width).toBe(width);
    expect(hero!.height).toBeGreaterThanOrEqual(height);
    // The content grows with the window instead of stopping at one size.
    const content = await page.locator("#products ul").boundingBox();
    expect(content!.width / width).toBeGreaterThan(0.85);
  }
});
