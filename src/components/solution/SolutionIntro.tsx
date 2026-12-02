import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { PageHero } from "@/components/ui/PageHero";
import { productBySlug, productsInFamily } from "@/content/catalogue";
import { cutoutLineup } from "@/content/cutouts";
import type { SolutionPageData } from "@/content/solutionPages";
import type { IntroCopy } from "./types";

/**
 * T3 row 1: the shared split hero (ui/PageHero) fed from the page's data, so a new solution page never
 * builds its own crumbs or count: title, promise and two actions beside a small range of AIMS's own cut-outs from
 * the page's family, the hub card's product front and centre (owner review, 2 Dec 2026: a solution is a category,
 * and the click continues the card's picture). A lead without a cut-out falls back to its photograph.
 */
export async function SolutionIntro({ page, copy }: { page: SolutionPageData; copy: IntroCopy }) {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (p: string) => localePath(locale, p);
  const lineup = cutoutLineup(page.hero, page.family);
  return (
    <PageHero
      variant="split"
      crumbs={[
        { href: href("/"), label: t.common.home },
        { href: href("/solutions"), label: t.nav.solutions },
        { href: href(`/solutions/${page.slug}`), label: t.solutions[page.slug].name },
      ]}
      eyebrow={copy.eyebrow}
      title={copy.title}
      lead={copy.lead}
      primary={{ href: href(page.quote), label: copy.primary }}
      secondary={{
        href: href(`/products/${page.family}`),
        label: fmt(copy.secondary, { count: productsInFamily(page.family).length }),
      }}
      lineup={lineup}
      photo={lineup ? null : productBySlug(page.hero)?.images[0]}
    />
  );
}
