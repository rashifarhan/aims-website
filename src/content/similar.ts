import { keyFacts } from "./facts";
import type { Product } from "./schema";
import { typesFor } from "./taxonomy";

type Candidate = Pick<Product, "slug" | "family" | "sourceCategories" | "specs">;

/** Models shown under a product. */
export const SIMILAR_LIMIT = 4;
/** A "similar models" row of one is just a link; two or more earn the section. */
export const SIMILAR_MIN = 2;

/** The same product type outweighs any number of shared facts, so a lock never leads a row of terminals. */
const SAME_TYPE = 1000;
const SHARED_FACT = 10;
const SAME_VALUE = 5;
const FACTS_COMPARED = 6;

const norm = (v: string) => v.toLowerCase().replace(/\s+/g, "");

/**
 * Other models from the product's own family, closest first (owner review, 2 Dec 2026): the same type (AIMS's own
 * category membership, taxonomy.ts), then the most key facts in common with the same label, a matching value
 * counting extra. Everything comes from the catalogue's published spec rows; ties break by slug so the page is
 * stable between builds. Fewer than SIMILAR_MIN means no section.
 */
export function similarModels<T extends Candidate>(p: Candidate, pool: readonly T[], limit = SIMILAR_LIMIT): T[] {
  const types = new Set(typesFor(p.sourceCategories));
  const facts = new Map(keyFacts(p, FACTS_COMPARED).map((f) => [f.label, norm(f.value)] as const));
  const score = (o: T) => {
    let s = typesFor(o.sourceCategories).some((t) => types.has(t)) ? SAME_TYPE : 0;
    for (const f of keyFacts(o, FACTS_COMPARED)) {
      const mine = facts.get(f.label);
      if (mine !== undefined) s += SHARED_FACT + (mine === norm(f.value) ? SAME_VALUE : 0);
    }
    return s;
  };
  const ranked = pool
    .filter((o) => o.slug !== p.slug && o.family === p.family)
    .map((o) => ({ o, s: score(o) }))
    .sort((a, b) => b.s - a.s || a.o.slug.localeCompare(b.o.slug))
    .slice(0, limit)
    .map((r) => r.o);
  return ranked.length >= SIMILAR_MIN ? ranked : [];
}
