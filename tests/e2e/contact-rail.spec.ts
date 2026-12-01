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

// Plan risk R5 guards contact links behind a preview notice; the rail skips it by client request (no friction).
test("a tap on WhatsApp opens the chat, with no preview notice", async ({ page, context }) => {
  // The chat opens in a new tab; stop it at the network so the test never reaches WhatsApp.
  await context.route(/wa\.me|whatsapp\.com/, (route) => route.fulfill({ status: 200, body: "" }));
  await page.goto("/", { waitUntil: "load" });
  const [chat] = await Promise.all([context.waitForEvent("page"), rail(page).getByRole("link").first().click()]);
  await expect(chat).toHaveURL(/wa\.me|whatsapp\.com/);
  await expect(page.locator("dialog[open]")).toHaveCount(0);
});

test("sits on the end edge, mirrored in Arabic, with 44px targets", async ({ page }) => {
  for (const [path, side] of [
    ["/", "end"],
    ["/ar", "start"],
  ] as const) {
    await page.goto(path, { waitUntil: "load" });
    const width = page.viewportSize()?.width ?? 0;
    // The Arabic page names the rail in Arabic, so find it by its class here.
    const links = page.locator(".contact-rail a");
    await expect(links).toHaveCount(3);
    for (const box of await links.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()))) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      if (side === "end") expect(width - box.right).toBeLessThan(24);
      else expect(box.left).toBeLessThan(24);
    }
  }
});

// Client, 1 Dec 2026: text never sits under the rail. The page column ends before it (globals.css --rail-space), so
// no text in the viewport's width crosses the rail's column, whatever the scroll position.
for (const path of ["/", "/ar", "/product/f18", "/products", "/solutions", "/contact"]) {
  test(`no text runs under the rail on ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path, { waitUntil: "load" });
    const under = await page.evaluate(() => {
      const rail = document.querySelector(".contact-rail")?.getBoundingClientRect();
      if (!rail) return ["no rail"];
      const rtl = document.documentElement.dir === "rtl";
      const hits: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement;
        if (!node.textContent?.trim() || !el) continue;
        // The header sits above the rail; decorative giant words are art behind the product, not text to read.
        if (el.closest("header, .contact-rail, dialog, .sr-only, [aria-hidden='true'], [inert]")) continue;
        if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        // A row that scrolls inside itself (the quick picks) clips its chips before the rail: measure what shows.
        let clipLeft = 0;
        let clipRight = innerWidth;
        for (let a = el.parentElement; a; a = a.parentElement) {
          if (getComputedStyle(a).overflowX === "visible") continue;
          const r = a.getBoundingClientRect();
          clipLeft = Math.max(clipLeft, r.left);
          clipRight = Math.min(clipRight, r.right);
        }
        for (const box of range.getClientRects()) {
          const left = Math.max(box.left, clipLeft);
          const right = Math.min(box.right, clipRight);
          if (right - left < 1 || box.left < 0 || box.right > innerWidth) continue;
          if (rtl ? left < rail.right : right > rail.left) hits.push(node.textContent.trim().slice(0, 40));
        }
      }
      return hits;
    });
    expect(under).toEqual([]);
  });
}
