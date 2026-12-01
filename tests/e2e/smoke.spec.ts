import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { builtRoutes } from "../../src/lib/routes";

// The home page is always checked; every route flipped to "built" joins it.
const pages = [...new Set(["/", "/ar", "/ar/products", "/ar/product/f18", ...builtRoutes().map((r) => r.path)])];

test.describe("pages", () => {
  for (const path of pages) {
    test(`${path} renders, one h1, zoom allowed, no axe violations`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('meta[name="viewport"]')).not.toHaveAttribute(
        "content",
        /user-scalable=no|maximum-scale=1/,
      );
      // Audit the rendered text after approved entrance fades, not a translucent animation frame.
      // Infinite domain loops stay active and have separate motion/reduced-motion coverage. Scroll-driven reveals
      // (client decision 7, 24 Nov 2026) follow the scroll position, not the clock, so they never "finish" here.
      await page.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter(
              (animation) =>
                animation instanceof CSSAnimation &&
                animation.timeline instanceof DocumentTimeline &&
                Number.isFinite(animation.effect?.getTiming().iterations),
            )
            .map((animation) => animation.finished.catch(() => undefined)),
        ),
      );
      // The scroll reveals rest whole once read; the audit is of that resting text, so they are set to rest here
      // rather than audited half-faded at the fold (their scroll behaviour is covered in home-premium.spec.ts).
      await page.evaluate(() =>
        document
          .getAnimations()
          .filter((animation) => !(animation.timeline instanceof DocumentTimeline))
          .forEach((animation) => animation.cancel()),
      );
      // GSAP sequences (the home hero and journey) are not CSS animations: the motion's rest switch reverts them to
      // the server-rendered final frame, the same resting text (motion/gsap.ts; motion in home*.spec.ts).
      await page.evaluate(() => {
        document.documentElement.dataset.motionRest = "true";
        document.dispatchEvent(new Event("aims:motion-rest"));
      });
      // Resting can start CSS transitions (a highlighted step returning to its plain colours); audit their end state,
      // not a colour caught halfway.
      await page.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((animation) => animation instanceof CSSTransition)
            .map((animation) => animation.finished.catch(() => undefined)),
        ),
      );
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }
});

test.describe("locale routing", () => {
  test("English is unprefixed; /en/* redirects to it", async ({ request }) => {
    const res = await request.get("/en/products", { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers().location).toMatch(/\/products$/);
  });

  test("Arabic pages are RTL", async ({ page }) => {
    await page.goto("/ar");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });
});

test.describe("SEO guards", () => {
  test("preview is not indexable", async ({ page, request }) => {
    const res = await request.get("/");
    expect(res.headers()["x-robots-tag"]).toContain("noindex");
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  });

  test("old URLs 301 to the new routes (AT-13 sample)", async ({ request }) => {
    const cases: [string, string][] = [
      ["/category/time-attendance", "/products/time-attendance"],
      ["/category/alpha", "/products/door-hardware?brand=alpha"],
      ["/getaquote", "/quote"],
      ["/enquiry", "/contact"],
      ["/product/f18-1", "/product/f18"],
      // POS is no longer sold (client, 1 Dec 2026): its pages and products go straight to the catalogue.
      ["/solutions/pos", "/products"],
      ["/ar/solutions/pos", "/ar/products"],
      ["/products/pos", "/products"],
      ["/product/zkaio1000", "/products"],
      ["/blog/zkteco--pos-point-of-sales", "/products"],
    ];
    for (const [from, to] of cases) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status(), from).toBe(301);
      expect(
        new URL(res.headers().location, "http://x").pathname + new URL(res.headers().location, "http://x").search,
      ).toBe(to);
    }
  });

  test("unknown URLs return a real 404 page", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("Page not found");
  });
});
