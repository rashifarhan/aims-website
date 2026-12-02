import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { productBySlug } from "./catalogue";
import { PRODUCT_CUTOUTS, cutoutFor, cutoutLineup, cutoutRow } from "./cutouts";
import { SOLUTION_CARDS } from "./solutions";

describe("product cut-outs", () => {
  it("every cut-out is a catalogue product with a file on disk", () => {
    for (const c of PRODUCT_CUTOUTS) {
      expect(productBySlug(c.slug), c.slug).toBeDefined();
      expect(existsSync(path.join(process.cwd(), "public", c.src)), c.src).toBe(true);
    }
  });

  for (const card of SOLUTION_CARDS) {
    it(`${card.slug}: the hub card's product leads a line-up from its own family`, () => {
      expect(cutoutFor(card.product), card.product).toBeDefined();
      const lineup = cutoutLineup(card.product, card.family);
      expect(lineup).not.toBeNull();
      const pieces = lineup ?? [];
      const leads = pieces.filter((p) => p.role === "lead");
      expect(leads.map((p) => p.slug)).toEqual([card.product]);
      // The lead is the meaningful picture; the flankers are decorative.
      expect(leads[0]?.alt).not.toBe("");
      for (const p of pieces) {
        expect(productBySlug(p.slug)?.family, p.slug).toBe(card.family);
        if (p.role === "flank") expect(p.alt).toBe("");
      }
      // Every family on the solutions hub has at least one other cut-out, so each hero reads as a range.
      expect(pieces.length).toBeGreaterThanOrEqual(2);
    });
  }
});

describe("cutoutRow", () => {
  const [first, second] = PRODUCT_CUTOUTS;
  it("keeps the given order, marks the lead and gives only the lead an alt", () => {
    const row = cutoutRow([first.slug, second.slug], second.slug);
    expect(row.map((p) => [p.slug, p.role])).toEqual([
      [first.slug, "flank"],
      [second.slug, "lead"],
    ]);
    expect(row[0].alt).toBe("");
    expect(row[1].alt).toBe(productBySlug(second.slug)?.images[0]?.alt ?? "");
  });

  it("skips a product with no cut-out", () => {
    expect(cutoutRow(["no-such-product", first.slug], first.slug).map((p) => p.slug)).toEqual([first.slug]);
  });
});
