import "server-only";
import { solutionLineup } from "@/lib/solutionLineup";
import { productBySlug } from "./catalogue";
import type { FamilySlug } from "./taxonomy";

/**
 * AIMS's product photographs cut out of their white studio grounds (public/images/cutouts, CLAUDE.md → Imagery), by
 * catalogue slug, with the files' own pixel sizes. Only real products: the generic card cut-out is not one. The family
 * comes from the catalogue, never from here.
 */
export type ProductCutout = { slug: string; src: string; width: number; height: number };

const cut = (slug: string, file: string, width: number, height: number): ProductCutout => ({
  slug,
  src: `/images/cutouts/${file}.png`,
  width,
  height,
});

/* Registry order is the line-up's order of preference for flankers (lib/solutionLineup). */
export const PRODUCT_CUTOUTS: readonly ProductCutout[] = [
  cut("zkteco-iface-990-plus", "zkteco-iface-990-plus", 569, 593),
  cut("zkteco-horus-h1", "zkteco-horus-h1", 514, 748),
  cut("speedface-v5l-p", "speedface-v5l", 362, 776),
  cut("inbio-pro-260", "inbio-pro-260", 753, 506),
  cut("zkteco-mars-b1200-double-swing-barrier-gate", "zkteco-mars-b1200-double-swing-barrier-gate", 496, 586),
  cut("zkteco-barrier-gates-bgm-1060", "zkteco-barrier-gates-bgm-1060", 816, 290),
  cut("zkteco-tl700-fingerprint-smart-door-lock", "zkteco-tl700-fingerprint-smart-door-lock", 738, 697),
  cut("zkteco-lh6500-door-lock", "zkteco-lh6500-door-lock", 409, 717),
  cut("kr602", "kr602", 547, 551),
  cut("kr600", "kr600", 371, 573),
  cut("acm-100s", "acm-100s", 784, 516),
  cut("alf-b21-exit-button", "alf-b21-exit-button", 739, 738),
];

export const cutoutFor = (slug: string) => PRODUCT_CUTOUTS.find((c) => c.slug === slug);

export type LineupPiece = ProductCutout & { alt: string; role: "lead" | "flank" };

/**
 * A solution hero's line-up of cut-outs (lib/solutionLineup): the lead keeps its photograph's alt, the flankers are
 * decorative. Null when the lead has no cut-out, so the hero falls back to the lead's own photograph.
 */
export function cutoutLineup(lead: string, family: FamilySlug): LineupPiece[] | null {
  const candidates = PRODUCT_CUTOUTS.flatMap((c) => {
    const family = productBySlug(c.slug)?.family;
    return family ? [{ slug: c.slug, family }] : [];
  });
  const slots = solutionLineup(lead, family, candidates);
  const pieces = slots.flatMap(({ slug, role }) => {
    const cutout = cutoutFor(slug);
    if (!cutout) return [];
    const alt = role === "lead" ? (productBySlug(slug)?.images[0]?.alt ?? "") : "";
    return [{ ...cutout, alt, role }];
  });
  return pieces.some((p) => p.role === "lead") ? pieces : null;
}

/**
 * A hero line-up from named cut-outs in visual order (start → end), for a page whose subject spans families (the
 * solutions hub: each card's product). The lead keeps its photograph's alt and is the one preloaded image; the rest
 * are decorative. A slug without a cut-out is left out.
 */
export function cutoutRow(slugs: readonly string[], lead: string): LineupPiece[] {
  return slugs.flatMap((slug) => {
    const cutout = cutoutFor(slug);
    if (!cutout) return [];
    const role = slug === lead ? "lead" : "flank";
    const alt = role === "lead" ? (productBySlug(slug)?.images[0]?.alt ?? "") : "";
    return [{ ...cutout, alt, role }];
  });
}
