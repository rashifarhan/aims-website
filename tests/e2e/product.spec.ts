import { expect, test } from "@playwright/test";

// Pages whose imported overview or spec values carry long unbroken words (audit T1).
const LONG_WORD_PAGES = [
  "biopro-mh20",
  "c3-400",
  "ec10",
  "g2",
  "gl300",
  "inbio-pro-460-package-b",
  "sc405",
  "sf300",
  "tf1700",
  "x8-bt",
  "zkteco-kr500-m-rfid-reader",
  "zkteco-lh6500-door-lock",
];

test.describe("product page (T5)", () => {
  test("no page scrolls sideways at 390px, in English or Arabic (T1)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const slug of LONG_WORD_PAGES) {
      for (const prefix of ["", "/ar"]) {
        await page.goto(`${prefix}/product/${slug}`);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${prefix}/product/${slug}`).toBeLessThanOrEqual(0);
      }
    }
  });

  // Owner feedback, 1 Dec 2026: a calm, light product page. The photograph large and whole on a plain light surface
  // (no dark stage, no giant word), beside the H1, the key facts, Add to quote and Ask on WhatsApp, all on the first
  // screen at 1440x900; the photograph starts on the header's edge. Owner, 2 Dec 2026: the page stands on the home
  // page's cream and the photograph on a white card.
  for (const path of ["/product/f18", "/ar/product/f18", "/product/zkteco-barrier-gates-bgm-1060"]) {
    test(`${path}: the photograph stands on a light surface beside the facts and the purchase`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const hero = page.locator("main .pd");
      await expect(page.locator("main .in-word, main .in-stage")).toHaveCount(0);
      await expect(hero).toHaveCSS("background-color", "rgb(245, 241, 232)");
      await expect(hero.locator(".pd-photo")).toHaveCSS("background-color", "rgb(255, 255, 255)");
      await expect(hero.locator(".pd-photo img")).toHaveAttribute("src", /product-cutouts/);

      const ar = path.startsWith("/ar");
      const shell = await page.locator("header .wrap").first().boundingBox();
      const photo = await hero.locator(".pd-photo").boundingBox();
      const info = await hero.locator(".pd-info").boundingBox();
      if (!shell || !photo || !info) throw new Error(`the header, photograph and facts must render on ${path}`);
      expect(ar ? photo.x + photo.width : photo.x).toBeCloseTo(ar ? shell.x + shell.width : shell.x, 0);
      // Side by side: the facts on the end side of the photograph.
      if (ar) expect(info.x + info.width).toBeLessThanOrEqual(photo.x);
      else expect(info.x).toBeGreaterThanOrEqual(photo.x + photo.width);
      // Everything a buyer needs is on the first screen (the key facts where AIMS publishes two or more).
      for (const el of [
        hero.locator("h1"),
        hero.locator("section[aria-labelledby='key-specs']"),
        hero.locator("[data-quote-add] button.home-button"),
        hero.locator("[data-quote-add] .home-button-whatsapp"),
        hero.locator(".pd-photo"),
      ]) {
        if (!(await el.count())) continue;
        const box = await el.boundingBox();
        expect((box?.y ?? 900) + (box?.height ?? 0)).toBeLessThanOrEqual(900);
      }
    });
  }

  test("the H1 is said once: no kicker or model line repeats the name, and the facts ticket holds only facts", async ({
    page,
  }) => {
    await page.goto("/product/f18");
    await expect(page.locator(".pt-kicker, .pt-model, .ps-head")).toHaveCount(0);
    const facts = page.getByRole("region", { name: "Key specifications" });
    await expect(facts).toBeVisible();
    await expect(facts).not.toContainText("Brand");
    // A product AIMS publishes no key facts for shows its summary alone, and no jump to a table it doesn't have.
    await page.goto("/product/acm-100s");
    await expect(page.getByRole("region", { name: "Key specifications" })).toHaveCount(0);
    await expect(page.locator(".pd-lead")).toBeVisible();
    await expect(page.getByRole("link", { name: "See the full specifications" })).toHaveCount(0);
  });

  test("English product data keeps its order on Arabic pages (G4)", async ({ page }) => {
    await page.goto("/ar/product/f18");
    await expect(page.locator("h1 [lang='en'][dir='ltr']")).toHaveText("ZKTeco F18");
    // Spec values are a description list since the two-column specs (Phase 2A): dd, formerly td.
    const value = page.locator("#specs ~ * dd [dir='ltr']").first();
    await expect(value).toHaveAttribute("lang", "en");
    await expect(page.getByRole("region", { name: "المواصفات الرئيسية" }).locator("[dir='ltr']").first()).toBeVisible();
    // Spec hints are translated, not left in English.
    await expect(page.getByText("ملحقات الباب التي يشغّلها الجهاز مباشرةً", { exact: false })).toBeVisible();
  });

  test("'How it connects' draws only what the product's own data lists", async ({ page }) => {
    await page.goto("/product/f18");
    const section = page.getByRole("region", { name: "How it connects" });
    const nodes = section.locator("dd");
    await expect(nodes).toHaveText([
      "TCP/IP (network)",
      "RS485",
      "USB",
      "Wiegand",
      /3rd Party Electric Lock/,
      "Door Sensor",
      "Exit Button",
      "Alarm",
      "Doorbell",
    ]);
    await expect(section.locator("path.connects-line").first()).toBeAttached();
    // The moment plays once the diagram is in view (MomentTrigger), then rests drawn.
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator("[data-moment]")).toHaveAttribute("data-played", "true");

    await page.goto("/product/kr600");
    await expect(page.getByRole("region", { name: "How it connects" })).toHaveCount(0);
  });

  test("repeat add announces the new total; plurals read correctly (T2)", async ({ page }) => {
    await page.goto("/product/f18");
    const add = page.getByRole("button", { name: "Add to quote" }).first();
    await add.click();
    const live = page.getByRole("status").filter({ hasText: "On your list" });
    await expect(live).toContainText("ZKTeco F18 added to quote. Quantity: 1");
    await add.click();
    await expect(live).toContainText("ZKTeco F18: quantity 2");
    await expect(live).not.toContainText("units");
  });

  test("fitted items are cards with the outline Add; text links are 44px targets (T2, T3)", async ({ page }) => {
    await page.goto("/product/f18");
    const fitted = page.getByRole("region", { name: "Often fitted with" });
    const cards = fitted.getByRole("listitem");
    await expect(cards.first()).toHaveClass(/ui-card-interactive/);
    for (const button of await fitted.getByRole("button", { name: "Add to quote" }).all())
      await expect(button).toHaveClass(/home-button-outline/);

    const compare = page.getByRole("link", { name: "Compare with similar models" });
    const box = await compare.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  });
});
