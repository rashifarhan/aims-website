import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { productBySlug } from "./catalogue";
import { PRODUCT_CUTOUTS, cutoutFor } from "./cutouts";
import { SOLUTION_CARDS } from "./solutions";

describe("product cut-outs", () => {
  it("every cut-out is a catalogue product with a file on disk", () => {
    for (const c of PRODUCT_CUTOUTS) {
      expect(productBySlug(c.slug), c.slug).toBeDefined();
      expect(existsSync(path.join(process.cwd(), "public", c.src)), c.src).toBe(true);
    }
  });

  for (const card of SOLUTION_CARDS) {
    it(`${card.slug}: the hub card's product has a cut-out`, () => {
      expect(cutoutFor(card.product), card.product).toBeDefined();
    });
  }
});
