import { describe, expect, it } from "vitest";
import { pickTileProducts } from "./tileProducts";

type P = { slug: string; tags: string[]; cut: boolean };
const products: P[] = [
  { slug: "a", tags: ["face", "card"], cut: true },
  { slug: "b", tags: ["face"], cut: true },
  { slug: "c", tags: ["card"], cut: false },
  { slug: "d", tags: ["card"], cut: true },
];
const pick = (tiles: string[]) =>
  pickTileProducts(
    tiles,
    products,
    (tile, p) => p.tags.includes(tile),
    (p) => p.cut,
  ).map((p) => p?.slug);

describe("pickTileProducts", () => {
  it("takes the first match in catalogue order", () => {
    expect(pick(["face"])).toEqual(["a"]);
  });
  it("prefers a product no earlier tile shows", () => {
    expect(pick(["face", "card"])).toEqual(["a", "d"]);
    expect(pick(["card", "face"])).toEqual(["a", "b"]);
  });
  it("skips products without a cut-out", () => {
    expect(pick(["card", "card"])).toEqual(["a", "d"]);
  });
  it("repeats a picture only when nothing else fits", () => {
    expect(pick(["face", "face", "face"])).toEqual(["a", "b", "a"]);
  });
  it("leaves a tile no product matches empty", () => {
    expect(pick(["palm"])).toEqual([undefined]);
  });
});
