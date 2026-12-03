/**
 * The still honeycomb of the lit studio ground (owner, 3 Dec 2026; CLAUDE.md → Design rules → Palette): cells of one
 * hex lattice scattered at random, thinning out with distance from one anchor, each at its own faint stroke strength,
 * two or three barely tinted. It adds depth only and carries no content. A seeded generator places the cells, so a
 * page always draws the same pattern and server render needs no Math.random() (cacheComponents).
 */

/** Hex radius in viewBox units (the patch renders 1:1 in CSS pixels): a cell is about 38px wide. */
export const COMB_RADIUS = 22;

export type CombTint = "none" | "lime" | "white";
export type CombCell = { x: number; y: number; alpha: number; tint: CombTint };
export type CombOptions = {
  width: number;
  height: number;
  anchorX: number;
  anchorY: number;
  /** Cells further than this from the anchor are never drawn. */
  reach: number;
  seed: number;
  /** On a dark ground the strokes are a touch fainter and nothing is tinted. */
  dark?: boolean;
  radius?: number;
};

/** The most cells that carry a faint fill, so the tint stays a hint (owner: "should not be prominent"). */
export const COMB_MAX_TINTS = 3;

/** mulberry32: a tiny seeded generator returning numbers in [0, 1). */
export function mulberry32(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A stable seed from text (FNV-1a), so each section's id or title gives it its own scatter. */
export function seedFrom(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** The lattice's vertical squash: distance counts a little more up and down, as in the approved mockup. */
const SQUASH = 1.15;

export function combDistance(cell: { x: number; y: number }, anchorX: number, anchorY: number): number {
  return Math.hypot(cell.x - anchorX, (cell.y - anchorY) * SQUASH);
}

export function honeycomb(options: CombOptions): CombCell[] {
  const { width, height, anchorX, anchorY, reach, seed, dark = false, radius = COMB_RADIUS } = options;
  const rand = mulberry32(seed);
  const across = Math.sqrt(3) * radius;
  const down = 1.5 * radius;
  // Light: 0.045 to 0.135 alpha; dark: 0.04 to 0.11 (the brief's ranges), strongest near the anchor.
  const [base, span] = dark ? [0.04, 0.07] : [0.045, 0.09];
  const cells: CombCell[] = [];
  let tints = 0;
  for (let row = -1; row * down < height + radius; row += 1) {
    for (let col = -1; col * across < width + across; col += 1) {
      const x = col * across + (row % 2 ? across / 2 : 0);
      const y = row * down;
      const dist = combDistance({ x, y }, anchorX, anchorY);
      if (dist > reach) continue;
      const near = 1 - dist / reach;
      // Sparse, and thinning out with distance: about 78% of the sites by the anchor, 18% at the edge of the reach.
      if (rand() > 0.18 + 0.6 * near * near) continue;
      const alpha = Math.round((base + span * near * rand()) * 1000) / 1000;
      const pick = rand();
      let tint: CombTint = "none";
      if (!dark && near > 0.35 && tints < COMB_MAX_TINTS && pick < 0.09) {
        tint = pick < 0.05 ? "lime" : "white";
        tints += 1;
      }
      cells.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, alpha, tint });
    }
  }
  return cells;
}

/** One pointy-top hexagon as a relative subpath, so every cell shares the same short tail. */
export function hexPath(x: number, y: number, radius = COMB_RADIUS): string {
  const a = Math.round(((Math.sqrt(3) * radius) / 2) * 100) / 100;
  const b = radius / 2;
  const n = (v: number) => Math.round(v * 10) / 10;
  return `M${n(x)} ${n(y - radius)}l${a} ${b} 0 ${radius} -${a} ${b} -${a} -${b} 0 -${radius}z`;
}

export type CombGroup = { d: string; alpha: number; tint: CombTint };

/**
 * Cells merged into a few paths: one per stroke strength (rounded to 0.01) and tint, so an inline SVG of a hundred
 * cells stays a dozen elements.
 */
export function combGroups(cells: CombCell[], radius = COMB_RADIUS): CombGroup[] {
  const groups = new Map<string, CombGroup>();
  for (const cell of cells) {
    const alpha = Math.round(cell.alpha * 100) / 100;
    const key = `${alpha}|${cell.tint}`;
    const group = groups.get(key) ?? { d: "", alpha, tint: cell.tint };
    group.d += hexPath(cell.x, cell.y, radius);
    groups.set(key, group);
  }
  return [...groups.values()].sort((p, q) => p.alpha - q.alpha || p.tint.localeCompare(q.tint));
}
