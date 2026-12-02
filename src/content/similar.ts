import type { Product } from "./schema";
import { typesFor } from "./taxonomy";

/** "Similar models" shows at most four (owner review, 2 Dec 2026): one row of cards at desktop. */
export const MAX_SIMILAR = 4;

type Candidate = Pick<Product, "slug" | "family" | "sourceCategories" | "methods" | "images">;

const shared = <T>(a: readonly T[], b: readonly T[]) => a.filter((x) => b.includes(x)).length;

/**
 * Up to four products a buyer weighing `product` could fairly compare it with: the same family only, ranked by the
 * catalogue's own data (sharing a product type first, then the most verification methods in common), with ties kept
 * in catalogue order so the list is stable. Products without a photograph go last, since the card leads with one.
 * Nothing is inferred beyond the imported categories and methods.
 */
export function similarModels<T extends Candidate>(
  product: Candidate,
  catalogue: readonly T[],
  max = MAX_SIMILAR,
): T[] {
  const types = typesFor(product.sourceCategories);
  return catalogue
    .filter((p) => p.family === product.family && p.slug !== product.slug)
    .map((p, index) => ({
      p,
      index,
      score: [
        p.images.length > 0 ? 1 : 0,
        shared(typesFor(p.sourceCategories), types) > 0 ? 1 : 0,
        shared(p.methods, product.methods),
      ],
    }))
    .sort((a, b) => b.score[0] - a.score[0] || b.score[1] - a.score[1] || b.score[2] - a.score[2] || a.index - b.index)
    .slice(0, max)
    .map(({ p }) => p);
}
