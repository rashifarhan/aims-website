/**
 * Which product pictures each tile of a range (owner, 2 Dec 2026: wherever a page names product types as plain text,
 * show them as tiles with AIMS's own cut-outs). Each tile takes the first product, in catalogue order, that matches it
 * and has a cut-out, preferring one no earlier tile shows, so a row of tiles never repeats a picture while another
 * fits. A tile no product matches gets none.
 */
export function pickTileProducts<P, T>(
  tiles: readonly T[],
  products: readonly P[],
  matches: (tile: T, product: P) => boolean,
  hasCutout: (product: P) => boolean,
): (P | undefined)[] {
  const used = new Set<P>();
  return tiles.map((tile) => {
    const fits = products.filter((p) => hasCutout(p) && matches(tile, p));
    const pick = fits.find((p) => !used.has(p)) ?? fits[0];
    if (pick) used.add(pick);
    return pick;
  });
}
