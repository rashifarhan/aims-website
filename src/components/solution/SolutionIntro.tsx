import { PageIntro } from "@/components/page-intro/PageIntro";
import { FamilyInside } from "@/components/products-inside/FamilyInside";
import { productBySlug, productCutout, productsInFamily } from "@/content/catalogue";
import type { SolutionPageData } from "@/content/solutionPages";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { splitModel } from "@/lib/modelCode";
import type { IntroCopy } from "./types";

/**
 * A solution page's first screen, direction 2: the calm light intro with the page's H1, promise and two actions (the
 * quote with the need preset, the family's products with their count), copy only (owner review, 3 Dec 2026: the
 * product line-up beside the title squeezed it). The family's facts follow, every figure counted from the catalogue.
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
      />
      <FamilyInside family={page.family} stage={{ model, productSlug: leadProduct.slug, image: leadCut }} />
    </>
  );
}
