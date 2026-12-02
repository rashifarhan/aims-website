/** How tall a flanker stands beside the lead: smaller and behind, so the lead reads first (owner review, 2 Dec 2026). */
export const FLANK_SCALE = 0.74;

export type Lineup<T> = { lead: T; flankers: T[] };

/**
 * The solution hero's line-up (owner review, 2 Dec 2026): a solution is a range, so its first screen shows the hub
 * card's product front and centre with one or two other models of the solution's family beside it. Flankers come in
 * the page's editorial order; each must be in the family, have its own cut-out (a product never stands on a white
 * box), and not repeat the lead or another flanker. With none left the lead stands alone.
 */
export function pickLineup<T extends { slug: string; family: string }>({
  lead,
  family,
  picks,
  hasCutout,
}: {
  lead: T;
  family: string;
  picks: readonly (T | undefined)[];
  hasCutout: (p: T) => boolean;
}): Lineup<T> {
  const flankers: T[] = [];
  for (const p of picks) {
    if (flankers.length === 2) break;
    if (!p || p.family !== family || !hasCutout(p)) continue;
    if (p.slug === lead.slug || flankers.some((f) => f.slug === p.slug)) continue;
    flankers.push(p);
  }
  return { lead, flankers };
}

/**
 * Each product's share of the line-up's width when every one is sized by height (lead 1, flankers FLANK_SCALE): its
 * aspect ratio times its scale. Used as flex-grow, the shares keep every product's natural shape and its relative
 * height whatever the row's width, so all stand on one baseline. `total` sets the row's width for a given lead height.
 */
export function lineupShares(items: readonly { w: number; h: number; lead: boolean }[]): {
  shares: number[];
  total: number;
} {
  const shares = items.map((i) => (i.w / i.h) * (i.lead ? 1 : FLANK_SCALE));
  return { shares, total: shares.reduce((a, b) => a + b, 0) };
}
