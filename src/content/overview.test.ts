import { describe, expect, it } from "vitest";
import type { Block } from "./schema";
import { splitOverview } from "./overview";

const p = (text: string): Block => ({ type: "p", text });
const h = (text: string): Block => ({ type: "h", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });

describe("splitOverview", () => {
  it("leaves copy without a list as the description", () => {
    const blocks = [p("One"), p("Two")];
    expect(splitOverview(blocks)).toEqual({ features: null, rest: blocks });
  });

  it("takes a list that leads the copy", () => {
    expect(splitOverview([ul("Fast", "Accurate")])).toEqual({ features: ["Fast", "Accurate"], rest: [] });
  });

  it("prefers the list under a features heading and takes that heading with it", () => {
    const blocks = [
      p("Intro"),
      h("Applications"),
      ul("Offices"),
      h("KEY FEATURES"),
      ul("Low power", "Silent"),
      p("End"),
    ];
    expect(splitOverview(blocks)).toEqual({
      features: ["Low power", "Silent"],
      rest: [p("Intro"), h("Applications"), ul("Offices"), p("End")],
    });
  });

  it("falls back to the first list with no heading of its own and keeps every other block in order", () => {
    const blocks = [p("Intro"), h("Uses"), ul("C"), p("More"), ul("A", "B")];
    expect(splitOverview(blocks)).toEqual({
      features: ["A", "B"],
      rest: [p("Intro"), h("Uses"), ul("C"), p("More")],
    });
  });

  it("never relabels a list under another heading as features", () => {
    const blocks = [p("Intro"), h("Applications"), ul("Offices")];
    expect(splitOverview(blocks)).toEqual({ features: null, rest: blocks });
  });
});
