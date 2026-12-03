import { describe, expect, it } from "vitest";
import {
  COMB_MAX_TINTS,
  combDistance,
  combGroups,
  hexPath,
  honeycomb,
  mulberry32,
  seedFrom,
  type CombOptions,
} from "./honeycomb";

const patch: CombOptions = { width: 720, height: 560, anchorX: 680, anchorY: 80, reach: 420, seed: 11 };

describe("honeycomb", () => {
  it("draws the same cells for the same seed, and others for another", () => {
    expect(honeycomb(patch)).toEqual(honeycomb(patch));
    expect(honeycomb({ ...patch, seed: 12 })).not.toEqual(honeycomb(patch));
  });

  it("draws nothing outside the reach", () => {
    const cells = honeycomb(patch);
    expect(cells.length).toBeGreaterThan(20);
    for (const cell of cells) expect(combDistance(cell, patch.anchorX, patch.anchorY)).toBeLessThanOrEqual(patch.reach);
  });

  it("thins out with distance from the anchor", () => {
    // A wide patch with the anchor in the middle, so every distance band is whole.
    const wide: CombOptions = { width: 2000, height: 2000, anchorX: 1000, anchorY: 1000, reach: 900, seed: 5 };
    const sites = (r0: number, r1: number) => {
      // Every lattice site in a band, counted the same way the generator walks the lattice.
      const across = Math.sqrt(3) * 22;
      let n = 0;
      for (let row = -1; row * 33 < 2000 + 22; row += 1)
        for (let col = -1; col * across < 2000 + across; col += 1) {
          const d = combDistance({ x: col * across + (row % 2 ? across / 2 : 0), y: row * 33 }, 1000, 1000);
          if (d > r0 && d <= r1) n += 1;
        }
      return n;
    };
    const kept = (r0: number, r1: number) =>
      honeycomb(wide).filter((c) => {
        const d = combDistance(c, 1000, 1000);
        return d > r0 && d <= r1;
      }).length;
    const inner = kept(0, 300) / sites(0, 300);
    const middle = kept(300, 600) / sites(300, 600);
    const outer = kept(600, 900) / sites(600, 900);
    expect(inner).toBeGreaterThan(middle);
    expect(middle).toBeGreaterThan(outer);
  });

  it("keeps every stroke faint", () => {
    const light = honeycomb(patch);
    for (const c of light) {
      expect(c.alpha).toBeGreaterThanOrEqual(0.045);
      expect(c.alpha).toBeLessThanOrEqual(0.135);
    }
    const dark = honeycomb({ ...patch, dark: true });
    for (const c of dark) {
      expect(c.alpha).toBeGreaterThanOrEqual(0.04);
      expect(c.alpha).toBeLessThanOrEqual(0.11);
      expect(c.tint).toBe("none");
    }
  });

  it("tints at most three cells", () => {
    for (let seed = 1; seed < 40; seed += 1) {
      const tinted = honeycomb({ ...patch, seed }).filter((c) => c.tint !== "none");
      expect(tinted.length).toBeLessThanOrEqual(COMB_MAX_TINTS);
    }
  });
});

describe("hexPath and combGroups", () => {
  it("writes one closed hexagon per cell", () => {
    expect(hexPath(100, 50)).toBe("M100 28l19.05 11 0 22 -19.05 11 -19.05 -11 0 -22z");
  });

  it("merges cells of the same strength and tint into one path", () => {
    const groups = combGroups([
      { x: 0, y: 0, alpha: 0.051, tint: "none" },
      { x: 40, y: 0, alpha: 0.049, tint: "none" },
      { x: 80, y: 0, alpha: 0.05, tint: "lime" },
      { x: 120, y: 0, alpha: 0.12, tint: "none" },
    ]);
    expect(groups).toHaveLength(3);
    expect(groups[0]).toMatchObject({ alpha: 0.05, tint: "lime" });
    expect(groups[1].d.match(/M/g)).toHaveLength(2);
    expect(groups[2].alpha).toBe(0.12);
  });
});

describe("mulberry32 and seedFrom", () => {
  it("repeats for a seed and stays in [0, 1)", () => {
    const a = mulberry32(7);
    const b = mulberry32(7);
    for (let i = 0; i < 100; i += 1) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it("gives each text its own stable seed", () => {
    expect(seedFrom("Access control")).toBe(seedFrom("Access control"));
    expect(seedFrom("Access control")).not.toBe(seedFrom("Door locks"));
  });
});
