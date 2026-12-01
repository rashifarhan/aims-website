import Link from "next/link";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { FamilyInside } from "@/components/products-inside/FamilyInside";
import { SOLUTION_STAGES } from "@/components/products-inside/stages";
import { productsInFamily } from "@/content/catalogue";
import type { SolutionPageData } from "@/content/solutionPages";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import type { IntroCopy } from "./types";

/**
 * A solution page's first screen, direction 2 (owner feedback, 1 Dec 2026): the calm light intro with the page's H1,
 * promise and two actions (the quote with the need preset, the family's products with their count) beside its own
 * product, large and whole. The family's facts follow, every figure counted from the catalogue.
 */
export async function SolutionIntro({ page, copy }: { page: SolutionPageData; copy: IntroCopy }) {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (p: string) => localePath(locale, p);
  const stage = SOLUTION_STAGES[page.slug];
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
        photo={{ ...stage.image, alt: stage.model }}
        fact={
          <Link href={href(`/product/${stage.productSlug}`)}>{fmt(t.productsStage.shown, { model: stage.model })}</Link>
        }
      />
      <FamilyInside family={page.family} stage={stage} />
    </>
  );
}
