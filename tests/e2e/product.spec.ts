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

  // Owner review, 2 Dec 2026: the hero shows only "Add to quote" until the product is on the list; then the stepper,
  // bound to the list's quantity, replaces it (as on the listing cards), so a second press of Add no longer exists.
  test("the stepper appears only after adding; changes are announced; plurals read correctly (T2)", async ({
    page,
  }) => {
    await page.goto("/product/f18");
    const hero = page.locator(".product-hero");
    await expect(hero.getByRole("textbox", { name: /^Quantity/ })).toHaveCount(0);
    const live = hero.getByRole("status").first();
    await expect(async () => {
      await hero.getByRole("button", { name: "Add to quote" }).click({ timeout: 1000 });
      await expect(live).toContainText("ZKTeco F18 added to quote. Quantity: 1", { timeout: 1000 });
    }).toPass();
    await expect(hero.getByText("In your quote list")).toBeVisible();
    // Focus moves to "+", not to "−", which at 1 would take the product straight back out.
    await expect(hero.getByRole("button", { name: "Increase quantity" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(live).toContainText("ZKTeco F18: quantity 2");
    await expect(live).not.toContainText("units");
    await expect(hero.getByRole("textbox", { name: /^Quantity/ })).toHaveValue("2");
  });

  test("the purchase area keeps two actions, quiet links and AIMS's own buying facts", async ({ page }) => {
    await page.goto("/product/f18");
    const hero = page.locator(".product-hero");
    const links = hero.getByRole("list", { name: "More about this model" });
    await expect(links.getByRole("link", { name: "See the full specifications" })).toHaveAttribute("href", "#specs");
    await expect(links.getByRole("link", { name: /Datasheet/ })).toHaveAttribute("target", "_blank");
    const trust = hero.getByRole("list", { name: "Buying from AIMS" });
    await expect(trust).toContainText("Authorized ZKTeco Distributor · UAE");
    await expect(trust.getByRole("link", { name: "One-year ZKTeco limited warranty" })).toHaveAttribute(
      "href",
      "/support#warranty",
    );
    await expect(trust.getByRole("link", { name: "Need it installed?" })).toHaveAttribute(
      "href",
      "/quote?need=install",
    );
    // The overview has no downloads column beside it (the card there is the purchase card).
    await expect(page.getByRole("heading", { name: "Downloads" })).toHaveCount(0);

    // ZKTeco's warranty is only claimed on ZKTeco products.
    await page.goto("/product/al-m280");
    await expect(page.locator(".product-hero").getByText("One-year ZKTeco limited warranty")).toHaveCount(0);
  });

  test("'Add all to quote' adds each fitted item once and keeps quantities already on the list", async ({ page }) => {
    await page.goto("/product/f18");
    const fitted = page.getByRole("region", { name: "Often fitted with" });
    const lock = fitted.getByRole("listitem").filter({ hasText: "AL M280" });
    await expect(async () => {
      await lock.getByRole("button", { name: "Add to quote" }).click({ timeout: 1000 });
      await expect(lock.getByText("In your quote list")).toBeVisible({ timeout: 1000 });
    }).toPass();
    await lock.getByRole("button", { name: "Increase quantity" }).click();
    await fitted.getByRole("button", { name: "Add all to quote" }).click();
    await expect(fitted.locator(".fitted-all").getByRole("status")).toHaveText("2 items added to your quote request.");
    const lines = await page.evaluate(() => JSON.parse(localStorage.getItem("aims.quote.v1") ?? "{}").lines);
    expect(lines).toEqual([
      { kind: "product", slug: "al-m280", qty: 2 },
      { kind: "product", slug: "alf-b21-exit-button", qty: 1 },
      { kind: "product", slug: "id-card-thin", qty: 1 },
    ]);
    await expect(fitted.getByRole("button", { name: "Add all to quote" })).toHaveAttribute("aria-disabled", "true");
  });

  test("'Similar models' lists up to four from the same family and compares them with this one", async ({ page }) => {
    await page.goto("/product/f18");
    const similar = page.getByRole("region", { name: "Similar models" });
    const cards = similar.getByRole("article");
    expect(await cards.count()).toBeGreaterThan(0);
    expect(await cards.count()).toBeLessThanOrEqual(4);
    await expect(cards.first().getByRole("button", { name: "Add to quote" })).toBeVisible();
    await expect(similar.getByRole("link", { name: /Compare these/ })).toHaveAttribute(
      "href",
      /^\/products\/compare\?items=f18,[a-z0-9-]+,[a-z0-9-]+&from=/,
    );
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
