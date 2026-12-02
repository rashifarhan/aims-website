import { expect, test, type Page } from "@playwright/test";

// Owner review, 2 Dec 2026 (issue 5): the wheel over the filter rail scrolls the rail, not the page. Lenis only
// runs on the home page in this direction, so the listing scrolls natively; these checks hold whether the listing
// is opened directly or reached by client navigation from home (where Lenis must be torn down first).
test.use({ viewport: { width: 1440, height: 640 } });

const wheelOverRail = async (page: Page) => {
  // Scroll a little first so the rail is sticky and taller than the space it has.
  await page.mouse.move(720, 400);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(400);
  const rail = page.locator("aside[aria-label]").filter({ hasText: "Verification" });
  const box = await rail.boundingBox();
  expect(box).not.toBeNull();
  if (!box) return;
  const before = await page.evaluate(() => scrollY);
  await page.mouse.move(box.x + box.width / 2, Math.min(box.y + box.height / 2, 600));
  await page.mouse.wheel(0, 300);
  await expect.poll(() => rail.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => scrollY)).toBe(before);
};

test.describe("filter rail wheel scrolling", () => {
  test.skip(({ isMobile }) => isMobile, "The rail is a desktop column; phones use the filter sheet.");

  test("on a direct load of /products the wheel scrolls the rail and leaves the page still", async ({ page }) => {
    await page.goto("/products");
    await wheelOverRail(page);
  });

  test("after client navigation from home, Lenis is gone and the rail still takes the wheel", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html.lenis")).toHaveCount(1);
    await page.locator("footer").getByRole("link", { name: "All products", exact: true }).first().click();
    await page.waitForURL("**/products");
    await expect(page.locator("html.lenis")).toHaveCount(0);
    await wheelOverRail(page);
  });
});
