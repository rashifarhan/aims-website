import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { FAMILIES } from "@/content/taxonomy";
import { localePath } from "@/i18n/config";
import { productCount } from "@/content/catalogue";
import { ArrowIcon } from "@/components/icons";
import { FamilyTile } from "@/components/families/FamilyTile";
import { familySlides } from "@/components/families/familySlides";
import { SectionHeader } from "./SectionHeader";
import { Section } from "./Section";

/**
 * The home page's five family tiles on an inner page (owner, 2 Dec 2026: product-led imagery where a page names the
 * families in text): each family's ground, AIMS's own cut-out, its name and the catalogue's real model count, linking
 * to the family page. No giant word (home only).
 */
export async function FamilyRange({
  id,
  kicker,
  title,
  lead,
}: {
  id: string;
  kicker?: string;
  title?: string;
  lead?: string;
}) {
  const t = await getDictionary();
  const locale = await getLocale();
  return (
    <Section labelledBy={id} className="family-range">
      <SectionHeader
        id={id}
        kicker={kicker ?? t.nav.products}
        title={title ?? fmt(t.home.families.heading, { count: productCount(), families: FAMILIES.length })}
        lead={lead}
        link={
          <Link href={localePath(locale, "/products")} className="flood-link">
            {t.home.families.all}
            <ArrowIcon width="16" height="16" className="rtl:-scale-x-100" />
          </Link>
        }
      />
      <ul className="fam-range-grid">
        {familySlides(t, locale).map((f) => (
          <li key={f.slug}>
            <FamilyTile family={f} models={t.home.stage.models} word={false} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
