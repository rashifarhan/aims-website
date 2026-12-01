import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { CONTACT } from "../../src/lib/site";
import { restMotion } from "./rest";

/*
 * The contact rail (client feedback, 1 Dec 2026, after aimsuae.me): WhatsApp, call and email on every page, fixed at
 * the inline-end edge and centred vertically, visible on the first screen, each one tap and at least 44 × 44 px.
 */
const PAGES = ["/", "/products", "/product/f18", "/software", "/contact", "/blog", "/about"];

for (const locale of ["en", "ar"] as const) {
  const prefix = locale === "ar" ? "/ar" : "";
  for (const path of PAGES) {
    const url = path === "/" ? prefix || "/" : `${prefix}${path}`;
    test(`${locale} contact rail shows on the first screen of ${url}`, async ({ page }) => {
      await page.goto(url);
      const rail = page.getByRole("navigation", { name: locale === "en" ? "Contact AIMS" : "تواصل مع AIMS" });
      await expect(rail).toBeInViewport();
      const links = rail.getByRole("link");
      await expect(links).toHaveCount(3);
      await expect(links.nth(0)).toHaveAttribute("href", new RegExp(`^https://wa\\.me/${CONTACT.whatsapp}\\?text=.+`));
      await expect(links.nth(0)).toHaveAttribute("target", "_blank");
      await expect(links.nth(0)).toHaveAttribute("rel", "noopener noreferrer");
      await expect(links.nth(1)).toHaveAttribute("href", `tel:${CONTACT.lines.showroom.tel}`);
      await expect(links.nth(2)).toHaveAttribute("href", `mailto:${CONTACT.email}`);
      const viewport = page.viewportSize() ?? { width: 0, height: 0 };
      const box = await rail.boundingBox();
      if (!box) throw new Error("the rail must render");
      // At the inline end: the right edge in English, the left in Arabic; centred vertically.
      if (locale === "en") expect(viewport.width - (box.x + box.width)).toBeLessThanOrEqual(24);
      else expect(box.x).toBeLessThanOrEqual(24);
      expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThanOrEqual(2);
      for (const link of await links.all()) {
        const b = await link.boundingBox();
        expect(b?.width ?? 0).toBeGreaterThanOrEqual(44);
        expect(b?.height ?? 0).toBeGreaterThanOrEqual(44);
      }
    });
  }

  test(`${locale} contact rail has no axe violations on the home page`, async ({ page }) => {
    await page.goto(prefix || "/");
    await restMotion(page);
    const results = await new AxeBuilder({ page }).include(".contact-rail").analyze();
    expect(results.violations).toEqual([]);
  });
}

// No friction (client feedback): a tap on the rail goes straight to WhatsApp, with no preview notice in between.
test("contact rail opens WhatsApp in one tap", async ({ page, context }) => {
  await page.goto("/");
  const rail = page.getByRole("navigation", { name: "Contact AIMS" });
  const tab = context.waitForEvent("page");
  await rail.getByRole("link").first().click();
  expect((await tab).url()).toMatch(/wa\.me|whatsapp\.com/);
  await expect(page.locator("dialog[open]")).toHaveCount(0);
});
