/**
 * Product taxonomy: 5 families replace the 16 overlapping categories on
 * aimsuae.me (Master Plan A10). Each old category maps to one family, or to
 * a filtered "all products" view when it is a brand umbrella. The plan's
 * sixth family, POS, was removed at the client's request (1 Dec 2026: AIMS
 * no longer sells POS systems; README → Decisions).
 */

export const FAMILIES = [
  {
    slug: "time-attendance",
    name: "Time attendance",
    summary: "Fingerprint, face and card terminals for recording working hours.",
  },
  {
    slug: "access-control",
    name: "Access control",
    summary: "Door readers, controllers and panels for securing rooms and buildings.",
  },
  {
    slug: "entrance-control",
    name: "Entrance & parking",
    summary: "Turnstiles, speed gates, swing gates and parking barriers.",
  },
  {
    slug: "door-locks",
    name: "Smart & hotel locks",
    summary: "Smart locks for homes and offices, and RFID locks for hotels.",
  },
  {
    slug: "door-hardware",
    // "Accessories" (client, 1 Dec 2026): the family holds readers and cards as well as locks, as on aimsuae.me.
    name: "Accessories",
    summary: "EM locks, exit buttons, brackets, cards, power supplies and readers.",
  },
] as const;

export type FamilySlug = (typeof FAMILIES)[number]["slug"];

/**
 * Families the import still assigns but the site no longer shows (client, 1 Dec 2026). AIMS's POS pages keep
 * importing and validating, so content/*.json stays generated; the catalogue accessors drop these products and
 * their old URLs 301 to /products (src/lib/redirects.ts).
 */
export const RETIRED_FAMILIES = ["pos"] as const;
export type RetiredFamily = (typeof RETIRED_FAMILIES)[number];
export type ImportedFamily = FamilySlug | RetiredFamily;
export const isRetiredFamily = (family: string): family is RetiredFamily =>
  (RETIRED_FAMILIES as readonly string[]).includes(family);

/**
 * Old aimsuae.me category slug → family. The order of keys is also the
 * priority used when a product sits in several categories: the first
 * matching (most specific) category decides its primary family.
 */
export const CATEGORY_TO_FAMILY: Record<string, ImportedFamily | null> = {
  "hotel-door-lock-system": "door-locks",
  "smart-lock": "door-locks",
  "parking-management": "entrance-control",
  "entrance-control": "entrance-control",
  "pos-windows": "pos",
  android: "pos",
  "zkteco-pos": "pos",
  "portable-time-attendance": "time-attendance",
  "time-attendance": "time-attendance",
  "control-pannel": "access-control",
  "visible-light": "access-control",
  "access-control-time-attendance": "access-control",
  alpha: "door-hardware",
  "zk-teco-accessories": "door-hardware",
  accessories: "door-hardware",
  // Brand umbrella, not a family: its members all sit in another category too.
  "zk-teco": null,
};

export const OLD_CATEGORIES = Object.keys(CATEGORY_TO_FAMILY);

/** Where each old /category/* URL should 301 to. */
export function categoryRedirectTarget(oldSlug: string): string {
  if (oldSlug === "zk-teco") return "/products?brand=zkteco";
  if (oldSlug === "alpha") return "/products/door-hardware?brand=alpha";
  if (oldSlug === "zk-teco-accessories") return "/products/door-hardware?brand=zkteco";
  if (oldSlug === "visible-light") return "/products/access-control?verify=face";
  if (oldSlug === "portable-time-attendance") return "/products/time-attendance?type=portable";
  if (oldSlug === "parking-management") return "/products/entrance-control?type=parking";
  if (oldSlug === "hotel-door-lock-system") return "/products/door-locks?type=hotel";
  const family = CATEGORY_TO_FAMILY[oldSlug];
  return family && !isRetiredFamily(family) ? `/products/${family}` : "/products";
}

/**
 * Product types, taken only from AIMS's own category membership (no
 * guessing from names). Used as a filter within a family.
 */
export const PRODUCT_TYPES = ["portable", "panel", "pedestrian", "parking", "smart", "hotel"] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];

export const CATEGORY_TO_TYPE: Partial<Record<string, ProductType>> = {
  "portable-time-attendance": "portable",
  "control-pannel": "panel",
  "entrance-control": "pedestrian",
  "parking-management": "parking",
  "smart-lock": "smart",
  "hotel-door-lock-system": "hotel",
};

export const typesFor = (sourceCategories: string[]): ProductType[] => [
  ...new Set(sourceCategories.map((c) => CATEGORY_TO_TYPE[c]).filter((t): t is ProductType => !!t)),
];

export const SOFTWARE_TYPES = ["time-attendance", "access-control", "security-platform"] as const;
export type SoftwareType = (typeof SOFTWARE_TYPES)[number];

/** Old /swcategory/* slug → software filter. */
export const SWCATEGORY_TO_TYPE: Record<string, SoftwareType | null> = {
  "time-attendance": "time-attendance",
  "access-control": "access-control",
  "zk-teco": null,
};
