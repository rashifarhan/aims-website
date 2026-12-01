import { describe, expect, it } from "vitest";
import type { ProductCard } from "@/content/cards";
import { FAMILIES } from "@/content/taxonomy";
import { applyFilters, defaultOrder, parseFilters, relaxations, serializeFilters } from "./filters";

const card = (slug: string, family: ProductCard["family"], complete: boolean): ProductCard => ({
  slug,
  name: slug,
  model: slug,
  brand: "zkteco",
  family,
  types: [],
  verify: [],
  conn: [],
  outdoor: false,
  facts: complete ? [{ label: "Doors", value: "2" }] : [],
  image: complete ? { src: `/${slug}.png`, width: 1, height: 1 } : null,
  keywords: "",
});

// Import order: incomplete cards first, families interleaved (what /products used to open on).
const cards = [
  card("hw-bare", "door-hardware", false),
  card("hw-full", "door-hardware", true),
  card("ta-bare", "time-attendance", false),
  card("ta-full-1", "time-attendance", true),
  card("ac-full", "access-control", true),
  card("ta-full-2", "time-attendance", true),
];

describe("default listing order (T5)", () => {
  it("puts cards with a photo and key facts first, families in FAMILIES order, import order within", () => {
    expect(defaultOrder(cards).map((c) => c.slug)).toEqual([
      "ta-full-1",
      "ta-full-2",
      "ac-full",
      "hw-full",
      "ta-bare",
      "hw-bare",
    ]);
  });

  it("only reorders: the same products appear, and the input is untouched", () => {
    const before = cards.map((c) => c.slug);
    const sorted = defaultOrder(cards);
    expect([...sorted.map((c) => c.slug)].sort()).toEqual([...before].sort());
    expect(cards.map((c) => c.slug)).toEqual(before);
  });

  it("a card missing only its photo, or only its facts, counts as incomplete", () => {
    const noPhoto = { ...card("no-photo", "time-attendance", true), image: null };
    const noFacts = { ...card("no-facts", "time-attendance", true), facts: [] };
    const full = card("full", "door-locks", true);
    expect(defaultOrder([noPhoto, noFacts, full]).map((c) => c.slug)).toEqual(["full", "no-photo", "no-facts"]);
  });

  it("applies with no search, and search relevance wins when there is one", () => {
    const none = parseFilters({});
    expect(applyFilters(cards, none, null)[0].slug).toBe("ta-full-1");
    expect(applyFilters(cards, none, ["hw-bare", "ac-full"]).map((c) => c.slug)).toEqual(["hw-bare", "ac-full"]);
  });

  it("keeps filtered views in the same order", () => {
    const s = parseFilters({ family: "time-attendance" });
    expect(applyFilters(cards, s, null).map((c) => c.slug)).toEqual(["ta-full-1", "ta-full-2", "ta-bare"]);
  });

  it("ranks every family", () => {
    const one = FAMILIES.map((f) => card(f.slug, f.slug, true)).reverse();
    expect(defaultOrder(one).map((c) => c.family)).toEqual(FAMILIES.map((f) => f.slug));
  });
});

describe("sort and page in the URL state", () => {
  it("parses and serialises sort and page", () => {
    const s = parseFilters({ sort: "name", page: "3" });
    expect([s.sort, s.page]).toEqual(["name", 3]);
    expect(serializeFilters(s)).toBe("?sort=name&page=3");
  });

  it("falls back to relevance and page 1 on bad values", () => {
    expect(parseFilters({ sort: "bogus", page: "abc" })).toMatchObject({ sort: "relevance", page: 1 });
    expect(parseFilters({ page: "0" }).page).toBe(1);
    expect(parseFilters({ page: "-4" }).page).toBe(1);
    expect(parseFilters({ page: "2.5" }).page).toBe(1);
  });

  it("omits the defaults from the URL", () => {
    expect(serializeFilters(parseFilters({ page: "1", sort: "relevance" }))).toBe("");
  });
});

describe("relaxations (zero-results recovery)", () => {
  const withProps = (slug: string, patch: Partial<ProductCard>): ProductCard => ({
    ...card(slug, "access-control", true),
    ...patch,
  });
  const fixture = [
    withProps("a", { verify: ["palm"] }),
    withProps("b", { verify: ["face"], conn: ["wifi"] }),
    withProps("c", { verify: ["card"], conn: ["wifi", "poe"] }),
  ];

  it("offers the single removals that bring products back, biggest first, with their counts", () => {
    const s = parseFilters({ verify: "palm", conn: "wifi" });
    expect(applyFilters(fixture, s, null)).toHaveLength(0);
    expect(relaxations(fixture, s, null)).toEqual([
      { group: "verify", value: "palm", count: 2 },
      { group: "conn", value: "wifi", count: 1 },
    ]);
  });

  it("respects the limit", () => {
    const s = parseFilters({ verify: "palm", conn: "wifi" });
    expect(relaxations(fixture, s, null, 1)).toEqual([{ group: "verify", value: "palm", count: 2 }]);
  });

  it("returns nothing when no filter is applied", () => {
    expect(relaxations(fixture, parseFilters({}), null)).toEqual([]);
  });

  it("skips removals that still leave nothing", () => {
    const s = parseFilters({ verify: "palm", conn: "wifi", brand: "alpha" });
    expect(relaxations(fixture, s, null)).toEqual([]);
  });

  it("counts the family and outdoor filters too", () => {
    // door-locks since the client removed the POS family (1 Dec 2026).
    const s = parseFilters({ family: "door-locks", outdoor: "1" });
    const out = relaxations([withProps("d", { outdoor: true }), withProps("e", { family: "door-locks" })], s, null);
    expect(out).toEqual([
      { group: "family", value: "door-locks", count: 1 },
      { group: "outdoor", value: "1", count: 1 },
    ]);
  });
});
