import type { FamilySlug } from "@/content/taxonomy";

/**
 * The five families as the home dive shows them inside the terminal's screen (direction 2; handoff, client order:
 * access control first, time attendance second). Each shows AIMS's own transparent product image of a real model
 * (public/images/cutouts; owner's catalogue, 1 Dec 2026: docs/handoff/lift). Words, lines and facts are copy
 * (messages: home.inside.families); counts come from the catalogue at render time. Nothing here is invented. POS was
 * the sixth until the client removed it (1 Dec 2026).
 */
export type Cutout = { src: string; w: number; h: number };

export type ShowcaseFamily = {
  slug: FamilySlug;
  model: string;
  productSlug: string;
  image: Cutout;
};

const cut = (file: string, w: number, h: number): Cutout => ({ src: `/images/cutouts/${file}.png`, w, h });

export const SHOWCASE: readonly ShowcaseFamily[] = [
  {
    slug: "access-control",
    model: "SpeedFace-V5L",
    productSlug: "zkteco-speedface-v5l-qr",
    image: cut("speedface-v5l", 352, 765),
  },
  {
    slug: "time-attendance",
    model: "iFace 990 Plus",
    productSlug: "zkteco-iface-990-plus",
    image: cut("zkteco-iface-990-plus", 569, 593),
  },
  {
    slug: "entrance-control",
    model: "MARS-B1200",
    productSlug: "zkteco-mars-b1200-double-swing-barrier-gate",
    image: cut("zkteco-mars-b1200-double-swing-barrier-gate", 496, 586),
  },
  {
    slug: "door-locks",
    model: "TL700",
    productSlug: "zkteco-tl700-fingerprint-smart-door-lock",
    image: cut("zkteco-tl700-fingerprint-smart-door-lock", 738, 697),
  },
  {
    slug: "door-hardware",
    // The ZKTeco KR602 keypad reader leads (owner's pick, 1 Dec 2026): every lock cut-out in the owner's catalogue has a
    // pale, ragged rim at hero size; the KR602's edge is clean.
    model: "KR602",
    productSlug: "kr602",
    image: cut("kr602", 547, 551),
  },
];

/** The cut-outs the stages use outside the showcase. */
export const CUTOUTS = {
  speedface: cut("speedface-v5l", 352, 765),
  card: cut("id-card-thick", 629, 402),
} as const;
