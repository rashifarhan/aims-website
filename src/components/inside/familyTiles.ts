import "server-only";
import { productsInFamily } from "@/content/catalogue";
import { localePath, type Locale } from "@/i18n/config";
import type { getDictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { familyPath } from "@/lib/nav";
import type { RangeTile } from "./RangeTiles";
import { SHOWCASE } from "./showcase";

type Dictionary = Awaited<ReturnType<typeof getDictionary>>;

/**
 * The five families as product tiles (RangeTiles): home's own cut-out of each family's lead model (inside/showcase),
 * the family's name and its real count from the catalogue, each opening its family page. For pages that name the
 * product range in words (about, the location pages; owner, 2 Dec 2026: product-led imagery).
 */
export function familyTiles(t: Dictionary, locale: Locale): RangeTile[] {
  return SHOWCASE.map(({ slug, image }) => ({
    key: slug,
    label: t.families[slug].name,
    count: fmt(t.productsStage.familyCount, { count: productsInFamily(slug).length }),
    href: localePath(locale, familyPath(slug)),
    image,
  }));
}
