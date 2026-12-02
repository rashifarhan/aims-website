import { describe, expect, it } from "vitest";
import { solutionLineup } from "./solutionLineup";

const candidates = [
  { slug: "a1", family: "a" },
  { slug: "b1", family: "b" },
  { slug: "a2", family: "a" },
  { slug: "a3", family: "a" },
  { slug: "a4", family: "a" },
];

describe("solutionLineup", () => {
  it("puts the lead between two flankers from its own family, in registry order", () => {
    expect(solutionLineup("a2", "a", candidates)).toEqual([
      { slug: "a1", role: "flank" },
      { slug: "a2", role: "lead" },
      { slug: "a3", role: "flank" },
    ]);
  });

  it("keeps a lone flanker after the lead", () => {
    expect(solutionLineup("a1", "a", candidates, 1)).toEqual([
      { slug: "a1", role: "lead" },
      { slug: "a2", role: "flank" },
    ]);
  });

  it("shows the lead alone when its family has no other cut-out", () => {
    expect(solutionLineup("b1", "b", candidates)).toEqual([{ slug: "b1", role: "lead" }]);
  });

  it("shows the lead alone when the lead has no cut-out of its own", () => {
    expect(solutionLineup("zz", "a", candidates)).toEqual([{ slug: "zz", role: "lead" }]);
  });

  it("never takes a flanker from another family", () => {
    const slugs = solutionLineup("a1", "a", candidates).map((s) => s.slug);
    expect(slugs).not.toContain("b1");
  });
});
