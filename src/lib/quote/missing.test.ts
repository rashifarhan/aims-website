import { describe, expect, it } from "vitest";
import { notOnList } from "./missing";

describe("notOnList", () => {
  it("skips products already on the list and ignores custom lines", () => {
    const lines = [
      { kind: "product", slug: "b", qty: 3 },
      { kind: "custom", id: "a", text: "a", qty: 1 },
    ] as const;
    expect(notOnList(["a", "b", "c"], lines)).toEqual(["a", "c"]);
    expect(notOnList(["b"], lines)).toEqual([]);
  });
});
