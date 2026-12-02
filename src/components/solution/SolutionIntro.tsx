import Link from "next/link";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { FamilyInside } from "@/components/products-inside/FamilyInside";
import { productBySlug, productCutout, productsInFamily } from "@/content/catalogue";
import type { SolutionPageData } from "@/content/solutionPages";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { pickLineup } from "@/lib/lineup";
import { splitModel } from "@/lib/modelCode";
import { SolutionLineup, type LineupItem } from "./SolutionLineup";
import type { IntroCopy } from "./types";

/**
 * A solution page's first screen, direction 2: the calm light intro with the page's H1, promise and two actions (the
 * quote with the need preset, the family's products with their count) beside a line-up of the family's products
 * (owner review, 2 Dec 2026): a solution is a range, so the hub card's product stands in front, the same picture the
 * visitor clicked, with other models of the family beside it. The family's facts follow, every figure counted from
 * the catalogue.
 */
export async function SolutionIntro({ page, copy }: { page: SolutionPageData; copy: IntroCopy }) {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (p: string) => localePath(locale, p);
  const leadProduct = productBySlug(page.hero);
  // Every shown product has its cut-out (content/productCutouts.test.ts), so a miss here is a broken page datum.
  const leadCut = leadProduct && productCutout(leadProduct);
  if (!leadProduct || !leadCut) throw new Error(`Solution ${page.slug}: hero ${page.hero} has no product cut-out`);
  const model = splitModel(leadProduct.model).code;
  const { flankers } = pickLineup({
    lead: leadProduct,
    family: page.family,
    picks: page.lineup.map(productBySlug),
    hasCutout: (p) => !!productCutout(p),
  });
  const toItem = (p: typeof leadProduct, lead: boolean): LineupItem[] => {
    const cut = productCutout(p);
    // Only the lead is meaningful (the "View the …" link names it); the flankers are decorative.
    return cut ? [{ slug: p.slug, ...cut, alt: lead ? model : "", lead }] : [];
  };
  const [first, ...rest] = flankers.flatMap((p) => toItem(p, false));
  const lead = toItem(leadProduct, true);
  // Two flankers stand either side of the lead; a single one stands beside it.
  const items = rest.length && first ? [first, ...lead, ...rest] : [...lead, ...(first ? [first] : [])];
  // The model code stays left to right inside Arabic text (CLAUDE.md §7).
  const [shownBefore, shownAfter = ""] = t.productsStage.shown.split("{model}");
  return (
    <>
      <PageIntro
        id={`${page.slug}-intro-title`}
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/solutions"), label: t.nav.solutions },
          { href: href(`/solutions/${page.slug}`), label: t.solutions[page.slug].name },
        ]}
        title={copy.title}
        lead={copy.lead}
        primary={{ href: href(page.quote), label: copy.primary }}
        secondary={{
          href: href(`/products/${page.family}`),
          label: fmt(copy.secondary, { count: productsInFamily(page.family).length }),
        }}
        visual={<SolutionLineup items={items} />}
        fact={
          <Link href={href(`/product/${leadProduct.slug}`)}>
            {/* One text run: the link is a flex box, which would drop the space before the model as its own item. */}
            <span>
              {shownBefore}
              <bdi dir="ltr">{model}</bdi>
              {shownAfter}
            </span>
          </Link>
        }
      />
      <FamilyInside family={page.family} stage={{ model, productSlug: leadProduct.slug, image: leadCut }} />
    </>
  );
}
