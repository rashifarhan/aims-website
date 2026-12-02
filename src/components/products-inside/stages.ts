import type { FamilySlug } from "@/content/taxonomy";
import { SHOWCASE, type Cutout } from "@/components/inside/showcase";
import type { LocationMarket } from "@/lib/locationPages";

/**
 * The product each products page stands on its stage (direction 2: a different real AIMS product on every stage).
 * Images are AIMS's own transparent product images (docs/handoff/lift). Model codes are product data and
 * stay as AIMS names them.
 */
export type ProductStage = {
  model: string;
  productSlug: string;
  image: Cutout;
};

const cut = (file: string, w: number, h: number): Cutout => ({ src: `/images/cutouts/${file}.png`, w, h });

export const FAMILY_STAGES: Record<FamilySlug, ProductStage> = {
  "access-control": {
    model: "BioFace B1",
    productSlug: "bioface-b1",
    image: cut("bioface-b1", 159, 327),
  },
  "time-attendance": {
    model: "iFace 990 Plus",
    productSlug: "zkteco-iface-990-plus",
    image: cut("zkteco-iface-990-plus", 569, 593),
  },
  "entrance-control": {
    model: "MARS-B1200",
    productSlug: "zkteco-mars-b1200-double-swing-barrier-gate",
    image: cut("zkteco-mars-b1200-double-swing-barrier-gate", 496, 586),
  },
  "door-locks": {
    model: "TL800",
    productSlug: "zkteco-tl800-wi-fi-smart-digital-lock",
    image: cut("zkteco-tl800", 400, 674),
  },
  "door-hardware": {
    model: "ALF B21",
    productSlug: "alf-b21-exit-button",
    image: cut("alf-b21-exit-button", 739, 738),
  },
};

/**
 * A software page with no picture of its own shows a terminal it runs on, the Horus H1, a product no other page's first
 * screen shows (direction 2). The solution pages show their family's line-up instead (SolutionIntro).
 */
export const SOFTWARE_STAGE: ProductStage = {
  model: "Horus H1",
  productSlug: "zkteco-horus-h1",
  image: cut("zkteco-horus-h1", 514, 748),
};

/** The families in the client's order (handoff: access control first, time attendance second), as on the home page. */
export const FAMILY_ORDER: readonly FamilySlug[] = SHOWCASE.map((f) => f.slug);

/**
 * The location pages' stages (T7): the page's own hero model (lib/locationPages `hero`), lifted like the others.
 * Dubai is the showroom's terminal; Oman and Kenya are supplied from Dubai, so their products are the ones exported.
 */
export const LOCATION_STAGES: Record<LocationMarket, ProductStage> = {
  dubai: {
    model: "ProFace X",
    productSlug: "proface-x",
    image: cut("proface-x", 534, 1200),
  },
  oman: {
    model: "SpeedFace V5L-P",
    productSlug: "speedface-v5l-p",
    image: cut("speedface-v5l-p", 317, 728),
  },
  kenya: {
    model: "BioPro MH30",
    productSlug: "biopro-mh30",
    image: cut("biopro-mh30", 676, 807),
  },
};
