import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { softwareBySlug } from "@/content/catalogue";
import { isBuiltSoftware } from "@/lib/software";
import { ArrowIcon } from "@/components/icons";
import { SoftwareRows, type SoftwareRow } from "@/components/home/SoftwareRows";
import type { SectionCopy } from "./types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";

type Item = { slug: string; kind: string; purpose: string };

/**
 * T3 row 6: software that fits, as the home page's software spotlight (owner, 2 Dec 2026): open rows beside a white
 * card showing AIMS's image of the row in hand. A built software page opens here (Plan 12 #29–31); the others open
 * AIMS's current page, marked ↗, so no row leads to an unbuilt route (CLAUDE.md §6).
 */
export async function SolutionSoftware({
  idPrefix,
  copy,
  items,
}: {
  idPrefix: string;
  copy: SectionCopy;
  items: readonly Item[];
}) {
  const t = await getDictionary();
  const locale = await getLocale();
  const rows: SoftwareRow[] = items.flatMap(({ slug, kind, purpose }) => {
    const software = softwareBySlug(slug);
    if (!software) return [];
    const built = isBuiltSoftware(slug);
    return [
      {
        slug,
        name: software.name,
        image: software.image,
        runs: kind,
        purpose,
        href: built ? localePath(locale, `/software/${slug}`) : software.sourceUrl,
        external: built ? undefined : t.common.externalSite,
      },
    ];
  });
  return (
    <Section labelledBy={`${idPrefix}-software-title`} className="t3-software">
      <SectionHeader
        id={`${idPrefix}-software-title`}
        kicker={t.nav.software}
        title={copy.heading}
        lead={copy.lead}
        link={
          <Link href={localePath(locale, "/software")} className="flood-link">
            {t.home.software.centre}
            <ArrowIcon width="16" height="16" className="rtl:-scale-x-100" />
          </Link>
        }
      />
      <SoftwareRows rows={rows} />
    </Section>
  );
}
