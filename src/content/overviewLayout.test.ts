import { describe, expect, it } from "vitest";
import products from "../../content/products.json";
import { layoutOverview, type OverviewPart } from "./overviewLayout";
import type { Block } from "./schema";

const p = (text: string): Block => ({ type: "p", text });
const h = (text: string): Block => ({ type: "h", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });

const words = (parts: OverviewPart[]) =>
  parts.flatMap((part) => {
    if (part.kind === "lead") return part.paragraphs;
    if (part.kind === "features") return [part.title ?? "", ...part.items.flatMap((x) => [x.title, x.body])];
    if (part.kind === "list") return [part.title ?? "", ...part.items];
    return [part.title ?? "", ...part.paragraphs];
  });
const source = (blocks: Block[]) => blocks.flatMap((b) => (b.type === "ul" ? b.items : [b.text]));

describe("layoutOverview", () => {
  it("makes the opening paragraphs the lead and a heading over a list a checklist", () => {
    expect(layoutOverview([p("A"), p("B"), h("KEY FEATURES"), ul("x", "y")])).toEqual([
      { kind: "lead", paragraphs: ["A", "B"] },
      { kind: "list", title: "KEY FEATURES", items: ["x", "y"] },
    ]);
  });

  it("turns headings that each carry one sentence into a feature grid, titled by the heading above", () => {
    expect(layoutOverview([h("Key Features"), h("Fast"), p("f"), h("Small"), p("s"), h("Uses"), ul("u")])).toEqual([
      {
        kind: "features",
        title: "Key Features",
        items: [
          { title: "Fast", body: "f" },
          { title: "Small", body: "s" },
        ],
      },
      { kind: "list", title: "Uses", items: ["u"] },
    ]);
  });

  it("keeps a heading with several paragraphs as prose, and a lone heading and sentence too", () => {
    expect(layoutOverview([h("About"), p("1"), p("2"), h("Note"), p("n")])).toEqual([
      { kind: "prose", title: "About", paragraphs: ["1", "2"] },
      { kind: "prose", title: "Note", paragraphs: ["n"] },
    ]);
  });

  it("keeps a heading whose sentence leads into a list out of the feature grid", () => {
    expect(layoutOverview([h("A"), p("a"), h("B"), p("b"), h("Uses"), p("Used in:"), ul("x")])).toEqual([
      {
        kind: "features",
        title: null,
        items: [
          { title: "A", body: "a" },
          { title: "B", body: "b" },
        ],
      },
      { kind: "prose", title: "Uses", paragraphs: ["Used in:"] },
      { kind: "list", title: null, items: ["x"] },
    ]);
  });

  it("never loses a group title that has a titled part under it", () => {
    expect(layoutOverview([h("Group"), h("List"), ul("a")])).toEqual([
      { kind: "prose", title: "Group", paragraphs: [] },
      { kind: "list", title: "List", items: ["a"] },
    ]);
  });

  it("keeps every word of every product's overview, in order", () => {
    for (const product of products as { overview: Block[] }[]) {
      expect(words(layoutOverview(product.overview)).filter(Boolean)).toEqual(source(product.overview));
    }
  });
});
