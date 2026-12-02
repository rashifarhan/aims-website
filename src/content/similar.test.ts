import { describe, expect, it } from "vitest";
import { similarModels } from "./similar";

const make = (slug: string, family: string, cats: string[], facts: [string, string][] = []) => ({
  slug,
  family,
  sourceCategories: cats,
  specs: [{ title: "", rows: facts.map(([label, value]) => ({ label, value })) }],
});

const here = make("here", "entrance-control", ["entrance-control"], [["Lane width", "550 mm"]]);

describe("similarModels", () => {
  it("keeps to the family and leaves the product itself out", () => {
    const pool = [
      here,
      make("a", "entrance-control", []),
      make("b", "entrance-control", []),
      make("x", "door-locks", []),
    ];
    expect(similarModels(here, pool).map((o) => o.slug)).toEqual(["a", "b"]);
  });

  it("puts the same type first, then the most shared key facts, equal values ahead", () => {
    const pool = [
      make("no-type-same-width", "entrance-control", [], [["Lane width", "550 mm"]]),
      make("type-no-facts", "entrance-control", ["entrance-control"]),
      make("type-other-width", "entrance-control", ["entrance-control"], [["Lane width", "600 mm"]]),
      make("type-same-width", "entrance-control", ["entrance-control"], [["Lane width", "550 mm"]]),
    ];
    expect(similarModels(here, pool).map((o) => o.slug)).toEqual([
      "type-same-width",
      "type-other-width",
      "type-no-facts",
      "no-type-same-width",
    ]);
  });

  it("breaks ties by slug and stops at the limit", () => {
    const pool = ["d", "b", "e", "a", "c"].map((s) => make(s, "entrance-control", []));
    expect(similarModels(here, pool).map((o) => o.slug)).toEqual(["a", "b", "c", "d"]);
    expect(similarModels(here, pool, 2).map((o) => o.slug)).toEqual(["a", "b"]);
  });

  it("returns nothing when fewer than two models are similar", () => {
    expect(similarModels(here, [here, make("a", "entrance-control", [])])).toEqual([]);
  });
});
