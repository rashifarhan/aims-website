import { expect, test } from "@playwright/test";

// Owner, 2 Dec 2026: the wheel over the filter rail scrolled the product list, so the rail only moved by dragging its
// scrollbar. Smooth scrolling (Lenis, fine pointers only) must hand the wheel to a box that can still scroll itself.
test("the wheel over the filter rail scrolls the rail, not the page", async ({ page, isMobile }) => {
  test.skip(isMobile, "the rail is a desktop sidebar; phones use the filter sheet");
  await page.setViewportSize({ width: 1440, height: 640 });
  await page.goto("/products", { waitUntil: "load" });
  const rail = page.locator("aside[aria-label]").filter({ hasText: "Verification" }).first();
  await expect(rail).toBeVisible();
  // Lenis loads lazily after hydration; wait until it has taken the page.
  await expect(page.locator("html.lenis")).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(() => rail.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  const pageBefore = await page.evaluate(() => window.scrollY);

  const box = await rail.boundingBox();
  if (!box) throw new Error("rail has no box");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, 300);

  await expect.poll(() => rail.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(pageBefore);
});
