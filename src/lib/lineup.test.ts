import { describe, expect, it } from "vitest";
import { FLANK_SCALE, lineupShares, pickLineup } from "./lineup";

const p = (slug: string, family = "door-locks") => ({ slug, family });
const cut = new Set(["lead", "a", "b", "c", "other"]);
const hasCutout = (x: { slug: string }) => cut.has(x.slug);

describe("pickLineup", () => {
  it("keeps the lead and takes the first two valid picks in order", () => {
    const { lead, flankers } = pickLineup({
      lead: p("lead", "access-control"),
      family: "door-locks",
      picks: [p("a"), p("b"), p("c")],
      hasCutout,
    });
    // The lead may come from another family (the hub card's choice); flankers may not.
    expect(lead.slug).toBe("lead");
    expect(flankers.map((f) => f.slug)).toEqual(["a", "b"]);
  });

  it("skips missing products, other families, products without a cut-out, the lead and repeats", () => {
    const { flankers } = pickLineup({
      lead: p("lead"),
      family: "door-locks",
      picks: [undefined, p("other", "time-attendance"), p("nocut"), p("lead"), p("a"), p("a"), p("c")],
      hasCutout,
    });
    expect(flankers.map((f) => f.slug)).toEqual(["a", "c"]);
  });

  it("leaves the lead alone when no pick qualifies", () => {
    expect(pickLineup({ lead: p("lead"), family: "door-locks", picks: [p("nocut")], hasCutout }).flankers).toEqual([]);
  });
});

describe("lineupShares", () => {
  it("sizes every product by height, the flankers at FLANK_SCALE", () => {
    const { shares, total } = lineupShares([
      { w: 100, h: 200, lead: false },
      { w: 300, h: 300, lead: true },
    ]);
    expect(shares).toEqual([0.5 * FLANK_SCALE, 1]);
    expect(total).toBeCloseTo(1 + 0.5 * FLANK_SCALE);
  });
});
