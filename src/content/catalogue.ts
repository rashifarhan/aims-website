import "server-only";
import productsJson from "../../content/products.json";
import softwareJson from "../../content/software.json";
import { PRODUCT_CUTOUTS } from "./productCutouts";
import type { Product, Software } from "./schema";
import { isRetiredFamily, type FamilySlug } from "./taxonomy";

/** Typed access to the imported catalogue (validated at import time). */
const all = productsJson as Product[];
const software = softwareJson as Software[];

/**
 * Products shown on the site: duplicates are hidden (they 301 to the canonical), and so are retired families (POS,
 * removed by the client on 1 Dec 2026; their pages 301 to /products, redirects.ts).
 */
const shown = (p: Product) => !p.duplicateOf && !isRetiredFamily(p.family);
export const products = (): Product[] => all.filter(shown);
export const productCount = () => products().length;
export const productBySlug = (slug: string) => all.find((p) => p.slug === slug && shown(p));
export const productsInFamily = (family: FamilySlug) => products().filter((p) => p.family === family);

/**
 * The product's own transparent image, trimmed to the product (public/images/product-cutouts; docs/handoff/lift), for a
 * dark stage: the product stands on it with no plate or frame (owner review, 29 Nov 2026).
 */
export function productCutout(p: {
  images: readonly { src: string }[];
}): { src: string; w: number; h: number } | undefined {
  const name = p.images[0]?.src
    .split("/")
    .pop()
    ?.replace(/\.webp$/, "");
  const size = name ? PRODUCT_CUTOUTS[name] : undefined;
  return name && size ? { src: `/images/product-cutouts/${name}.webp`, w: size[0], h: size[1] } : undefined;
}
export const softwareList = (): Software[] => software;
export const softwareBySlug = (slug: string) => software.find((s) => s.slug === slug);

/**
 * A unique display name. Two AIMS pages share a title (zkbio810 is titled
 * "ZKAIO1000", see import report), so the URL slug disambiguates.
 */
export function uniqueName(p: Product): string {
  const clash = products().some((o) => o.slug !== p.slug && o.name === p.name);
  return clash ? `${p.name} (${p.slug})` : p.name;
}

/**
 * "Often fitted with" (Design Doc 10, T5) only when the product's own spec
 * sheet says it drives a lock and an exit button; the items are AIMS's
 * standard door hardware.
 */
export const FITTED_WITH = ["al-m280", "alf-b21-exit-button", "id-card-thin"] as const;

export function fittedWith(p: Product): Product[] {
  const iface = p.specs
    .flatMap((g) => g.rows)
    .find((r) => r.label === "Access control interface")
    ?.value.toLowerCase();
  if (!iface || !/lock/.test(iface) || !/exit/.test(iface)) return [];
  return FITTED_WITH.map((s) => productBySlug(s)).filter((x): x is Product => !!x && x.slug !== p.slug);
}
