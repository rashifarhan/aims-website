import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { restMotion } from "./rest";
import { expectReachFinished, expectReachResting, expectReachWaiting } from "./reach";

/** Let finite CSS animations end, so axe audits the settled frame (smoke.spec.ts). */
const settle = (page: Page) =>
  page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a instanceof CSSAnimation && Number.isFinite(a.effect?.getTiming().iterations))
        .map((a) => (a.timeline instanceof DocumentTimeline ? a.finished.catch(() => undefined) : a.cancel())),
    ),
  );
const noSideScroll = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

for (const base of ["/about", "/services", "/support"]) {
  for (const prefix of ["", "/ar"]) {
    const path = `${prefix}${base}`;
    test(`${path}: 200, one H1, title, canonical, axe clean, no side scroll at 320`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).length).toBeLessThanOrEqual(60);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
      // Play the page's moment, if it has one, then audit the finished frame.
      const moment = page.locator("[data-moment]");
      if (await moment.count()) {
        await moment.first().evaluate((el) => el.scrollIntoView({ block: "center" }));
        await expect(moment.first()).toHaveAttribute("data-played", "true");
      }
      await settle(page);
      await restMotion(page);
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
      expect(await noSideScroll(page)).toBe(true);
      await page.setViewportSize({ width: 320, height: 720 });
      expect(await noSideScroll(page)).toBe(true);
    });
  }
}

test("header and footer reach the built company pages, not the contact fallback", async ({ page, isMobile }) => {
  test.skip(isMobile, "the desktop header carries the links");
  await page.goto("/");
  // The desktop bar and the menu both carry them; none falls back to /contact or aimsuae.me.
  await expect(page.getByRole("banner").locator('a[href="/services"]').first()).toBeVisible();
  await expect(page.getByRole("banner").locator('a[href="/about"]').first()).toBeVisible();
  for (const href of ["/about", "/services", "/support", "/blog"])
    expect(await page.getByRole("contentinfo").locator(`a[href="${href}"]`).count(), href).toBeGreaterThan(0);
});

// Plan AT-13: the old warranty and FAQ URLs land on their sections here.
test("old warranty and FAQ URLs land on their sections, with AIMS's text", async ({ page }) => {
  await page.goto("/zkteco-warranty-policy");
  await expect(page).toHaveURL(/\/support#warranty$/);
  await expect(page.locator("#warranty .editorial-body")).toHaveAttribute("lang", "en");
  await page.goto("/faq");
  await expect(page).toHaveURL(/\/support#faq$/);
  const questions = page.locator("#faq details");
  expect(await questions.count()).toBeGreaterThan(5);
  // The claims policy replaces the FAQ's partner wording (Design Doc 3.1).
  await expect(page.locator("#faq")).not.toContainText(/strategic partner/i);
  await questions.first().locator("summary").click();
  await expect(questions.first().locator(".editorial-body")).toBeVisible();
});

test("about: company facts from site.ts, no founding year, the showrooms anchor", async ({ page }) => {
  await page.goto("/about");
  // The fact sheet stands under the story (owner review, 3 Dec 2026).
  await expect(page.locator(".co-story .in-ticket")).toContainText("AIMS Security Systems Trading LLC");
  await expect(page.locator("main")).not.toContainText(/established in|founded in|since 20\d\d/i);
  // The figures stand as AIMS's own statement, with no "stated by" note (owner, 2 Dec 2026).
  await expect(page.locator("#about-figures")).toContainText("2,200+");
  await expect(page.locator("main")).not.toContainText(/stated by AIMS/i);
  // Direction 2: the intro's first action.
  await page.locator(".pi-actions .in-pill").click();
  await expect(page).toHaveURL(/\/about#showrooms$/);
  await expect(page.locator("#showrooms")).toBeInViewport();
});

test("services: four cards open live pages; the quote action presets installation", async ({ page, request }) => {
  await page.goto("/ar/services");
  const cards = page.locator(".method-card");
  await expect(cards).toHaveCount(4);
  for (const href of await cards.evaluateAll((a) => a.map((el) => el.getAttribute("href") ?? ""))) {
    expect(href.startsWith("/ar/")).toBe(true);
    expect((await request.get(href)).status(), href).toBe(200);
  }
  await expect(page.locator('main a[href="/ar/quote?need=install"]')).toHaveCount(3);
});

// Round 4 (owner, 2 Dec 2026): the dealt moment of /services and /support is home's job ticket (JourneyBand), pinned
// on a desktop; under reduced motion and on a phone every step stands in the flow.
for (const [path, id, total] of [
  ["/services", "#services-process", 5],
  ["/support", "#process", 3],
] as const) {
  test(`${path}: the job ticket pins on a desktop and steps through its stages`, async ({ page, isMobile }) => {
    test.skip(isMobile, "Covered by the reduced-motion test below");
    await page.goto(path);
    const band = page.locator(id);
    await expect(band).toHaveAttribute("data-motion", "pinned");
    await expect(band.locator(".hj-step")).toHaveCount(total);
    const last = total - 1;
    await band.evaluate(
      (el, [i, n]) => {
        const header = document.querySelector("header")?.offsetHeight ?? 0;
        const start = el.getBoundingClientRect().top + scrollY - header;
        const end = start + (el as HTMLElement).offsetHeight - innerHeight + header;
        scrollTo({ top: start + ((i + 0.5) / n) * (end - start), behavior: "instant" });
      },
      [last, total],
    );
    await expect(band.locator(".hj-row").nth(last)).toHaveAttribute("data-state", "now");
    await expect(band.locator(".hj-row").nth(0)).toHaveAttribute("data-state", "done");
  });

  test(`${path}: under reduced motion every step stands in the flow`, async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(path);
    await expect(page.locator(id)).not.toHaveAttribute("data-motion");
    for (const step of await page.locator(`${id} .hj-step`).all()) await expect(step).toBeVisible();
    await expect(page.locator(`${id} .hj-ticket`)).toHaveAttribute("aria-hidden", "true");
    await context.close();
  });
}

test("/about: the reach map waits for its band, draws once, and ends drawn", async ({ page }) => {
  await page.goto("/about");
  const map = page.locator(".ui-reach-map");
  await expectReachWaiting(map);
  await map.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expectReachFinished(map);
});

test("/about: under reduced motion the reach map rests drawn", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/about");
  await expectReachResting(page.locator(".ui-reach-map"));
  await context.close();
});
