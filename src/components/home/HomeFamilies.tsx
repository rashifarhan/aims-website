import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { FAMILIES } from "@/content/taxonomy";
import { localePath } from "@/i18n/config";
import { productCount } from "@/content/catalogue";
import { FamilyTile } from "@/components/families/FamilyTile";
import { FloodHead } from "@/components/families/FloodHead";
import { FloodSection } from "@/components/families/FloodSection";
import { familySlides } from "@/components/families/familySlides";

/**
 * The five families as tiles on the studio ground, each on its own ground and linking to its family page (Products
 * menu).
 */
export async function HomeFamilies() {
  const t = await getDictionary();
  const locale = await getLocale();
  return (
    <FloodSection id="families" tone="studio" labelledBy="families-title">
      <FloodHead
        id="families-title"
        kicker={t.nav.products}
        title={fmt(t.home.families.heading, { count: productCount(), families: FAMILIES.length })}
        link={{ href: localePath(locale, "/products"), label: t.home.families.all }}
      />
      <ul className="hfam-grid">
        {familySlides(t, locale).map((f) => (
          <li key={f.slug}>
            <FamilyTile family={f} models={t.home.stage.models} />
          </li>
        ))}
      </ul>
    </FloodSection>
  );
}
