import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { productCutout, products } from "./catalogue";

describe("product cut-outs", () => {
  it("every product page has its own cut-out, and the file is there", () => {
    const missing = products().filter((p) => {
      const cut = productCutout(p);
      return !cut || !existsSync(path.join(process.cwd(), "public", cut.src));
    });
    expect(missing.map((p) => p.slug)).toEqual([]);
  });

  it("takes the cut-out of the product's own photograph", () => {
    const cut = productCutout({ images: [{ src: "/images/products/f18.webp" }] });
    expect(cut?.src).toBe("/images/product-cutouts/f18.webp");
    expect(cut?.w).toBeGreaterThan(0);
    expect(productCutout({ images: [] })).toBeUndefined();
  });
});
