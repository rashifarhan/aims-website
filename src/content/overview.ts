import type { Block } from "./schema";

export type OverviewParts = {
  /** The feature list shown as a checklist above the description; null when AIMS's copy has no list. */
  features: string[] | null;
  /** The rest of AIMS's copy in its own order. */
  rest: Block[];
};

const FEATURE_HEADING = /feature/i;

/**
 * Splits AIMS's overview copy for the product page (owner review, 2 Dec 2026: the feature bullets lead as a
 * checklist, the description reads below at a measure). The feature list is the first list under a heading that
 * names features (that heading goes with it, the checklist has its own), else the first list with no heading of its
 * own; a list under another heading ("Applications") is never relabelled as features. Every other block stays, in
 * order; no words are added or lost.
 */
export function splitOverview(blocks: Block[]): OverviewParts {
  const heading = (i: number) => {
    const before = blocks[i - 1];
    return before?.type === "h" ? before.text : null;
  };
  const lists = blocks.flatMap((b, i) => (b.type === "ul" ? [i] : []));
  const headed = lists.find((i) => FEATURE_HEADING.test(heading(i) ?? ""));
  const at = headed ?? lists.find((i) => heading(i) === null);
  const list = at === undefined ? undefined : blocks[at];
  if (at === undefined || list?.type !== "ul") return { features: null, rest: blocks };
  const drop = new Set(headed === undefined ? [at] : [at, at - 1]);
  return { features: list.items, rest: blocks.filter((_, i) => !drop.has(i)) };
}
