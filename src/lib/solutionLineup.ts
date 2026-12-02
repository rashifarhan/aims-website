/**
 * The solution hero's line-up (owner review, 2 Dec 2026): a solution is a category, so its hero shows a small range
 * of AIMS's own cut-outs from that family, with the hub card's lead product front and centre and one or two other
 * models from the same family beside it. Pure, so the choice is tested apart from the catalogue.
 */
export type LineupCandidate = { slug: string; family: string };
export type LineupSlot = { slug: string; role: "lead" | "flank" };

/**
 * The slots in visual order (start → end). The lead stands in the middle when there are two flankers; with one, the
 * flanker follows it, so the pair stays centred as a group. A lead with no cut-out of its own, or a family with no
 * other cut-out, gives the lead alone. Candidates keep their registry order, so the choice is stable.
 */
export function solutionLineup(
  lead: string,
  family: string,
  candidates: readonly LineupCandidate[],
  maxFlankers = 2,
): LineupSlot[] {
  const leadSlot: LineupSlot = { slug: lead, role: "lead" };
  if (!candidates.some((c) => c.slug === lead)) return [leadSlot];
  const flankers = candidates
    .filter((c) => c.family === family && c.slug !== lead)
    .slice(0, Math.max(0, maxFlankers))
    .map((c): LineupSlot => ({ slug: c.slug, role: "flank" }));
  if (flankers.length === 2) return [flankers[0], leadSlot, flankers[1]];
  return [leadSlot, ...flankers];
}
