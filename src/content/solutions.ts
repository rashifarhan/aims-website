import "server-only";
import type { SolutionSlug } from "@/lib/nav";
import type { FamilySlug } from "./taxonomy";

/**
 * T2 scope: existing catalogue examples, not recommended or preconfigured kits. Each card's product is its family's
 * lead on the home slider and has one of AIMS's cut-outs (content/cutouts.ts), so the card's picture is the one that
 * stands front and centre in the solution page's line-up (owner review, 2 Dec 2026: the click must continue the
 * card's picture, and a solution reads as a range of its own family).
 */
export const SOLUTION_CARDS = [
  { slug: "time-attendance", family: "time-attendance", product: "zkteco-iface-990-plus" },
  { slug: "access-control", family: "access-control", product: "speedface-v5l-p" },
  { slug: "entrance-parking", family: "entrance-control", product: "zkteco-mars-b1200-double-swing-barrier-gate" },
  { slug: "door-locks", family: "door-locks", product: "zkteco-tl700-fingerprint-smart-door-lock" },
] as const satisfies readonly { slug: SolutionSlug; family: FamilySlug; product: string }[];

export type SolutionCardData = (typeof SOLUTION_CARDS)[number];
