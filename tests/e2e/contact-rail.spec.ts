import { expect, test, type Page } from "@playwright/test";

// WhatsApp, Call and Email on the inline-end edge of every page from the first screen (client feedback, 1 Dec 2026,
// as on aimsuae.me). One tap opens the app: plain links, no preview notice, no form.
const rail = (page: Page) => page.getByRole("navigation", { name: "Contact AIMS" });

for (const path of ["/", "/products", "/product/f18", "/software/biotime-9-5", "/contact", "/blog", "/about"]) {
  test(`shows on the first screen of ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: "load" });
    await expect(rail(page)).toBeInViewport();
  });
}

test("each button goes straight to its app", async ({ page }) => {
  await page.goto("/solutions/time-attendance", { waitUntil: "load" });
  const whatsapp = rail(page).getByRole("link", { name: "Chat with AIMS on WhatsApp" });
  await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/971565240495\?text=Hi%20AIMS/);
  await expect(whatsapp).toHaveAttribute("target", "_blank");
  await expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
  await expect(rail(page).getByRole("link", { name: "Call AIMS showroom" })).toHaveAttribute(
    "href",
    "tel:+97148808445",
  );
  await expect(rail(page).getByRole("link", { name: "Email AIMS" })).toHaveAttribute("href", "mailto:info@aimsuae.me");
});

test("sits on the end edge, mirrored in Arabic, with 44px targets", async ({ page }) => {
  for (const [path, side] of [
    ["/", "end"],
    ["/ar", "start"],
  ] as const) {
    await page.goto(path, { waitUntil: "load" });
    const width = page.viewportSize()?.width ?? 0;
    const links = rail(page).getByRole("link");
    await expect(links).toHaveCount(3);
    for (const box of await links.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()))) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      if (side === "end") expect(width - box.right).toBeLessThan(24);
      else expect(box.left).toBeLessThan(24);
    }
  }
});
