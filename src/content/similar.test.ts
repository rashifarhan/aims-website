import { describe, expect, it } from "vitest";
import products from "../../content/products.json";
import type { Product } from "./schema";
import { MAX_SIMILAR, similarModels } from "./similar";

type P = Pick<Product, "slug" | "family" | "sourceCategories" | "methods" | "images">;
const img = [{ src: "/x.webp", width: 1, height: 1, alt: "", source: "https://aimsuae.me/x" }];
const make = (slug: string, family: string, cats: string[] = [], methods: P["methods"] = [], images = img): P => ({
  slug,
  family,
  sourceCategories: cats,
  methods,
  images,
});

describe("similarModels", () => {
  it("keeps to the product's own family and never lists the product itself", () => {
    const me = make("me", "access-control");
    const list = [me, make("a", "access-control"), make("b", "time-attendance"), make("c", "access-control")];
    expect(similarModels(me, list).map((p) => p.slug)).toEqual(["a", "c"]);
  });

  it("ranks a shared type first, then shared verification methods, then catalogue order", () => {
    const me = make("me", "door-locks", ["smart-lock"], ["fingerprint", "card"]);
    const list = [
      make("hotel", "door-locks", ["hotel-door-lock-system"], ["fingerprint", "card"]),
      make("smart-one", "door-locks", ["smart-lock"], ["card"]),
      make("smart-two", "door-locks", ["smart-lock"], ["fingerprint", "card"]),
      make("smart-three", "door-locks", ["smart-lock"], ["card"]),
    ];
    expect(similarModels(me, list).map((p) => p.slug)).toEqual(["smart-two", "smart-one", "smart-three", "hotel"]);
  });

  it("puts products without a photograph last and returns at most four", () => {
    const me = make("me", "door-hardware");
    const list = ["a", "b", "c", "d", "e"].map((s) => make(s, "door-hardware", [], [], s === "a" ? [] : img));
    expect(similarModels(me, list).map((p) => p.slug)).toEqual(["b", "c", "d", "e"]);
    expect(similarModels(me, list)).toHaveLength(MAX_SIMILAR);
  });

  it("finds same-family models for real catalogue products", () => {
    const live = (products as Product[]).filter((p) => !p.duplicateOf && p.family !== "pos");
    const f18 = live.find((p) => p.slug === "f18");
    if (!f18) throw new Error("f18 is in the catalogue");
    const similar = similarModels(f18, live);
    expect(similar).toHaveLength(MAX_SIMILAR);
    expect(similar.every((p) => p.family === f18.family && p.slug !== "f18")).toBe(true);
  });
});
