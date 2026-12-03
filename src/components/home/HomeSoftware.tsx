import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { FloodHead } from "@/components/families/FloodHead";
import { FloodSection } from "@/components/families/FloodSection";
import { SoftwareRows } from "./SoftwareRows";
import { platformRows } from "./platformRows";

/**
 * Software, on the studio ground (Software menu): open rows beside a white card that shows the row in hand
 * (SoftwareRows).
 */
export async function HomeSoftware() {
  const t = await getDictionary();
  const locale = await getLocale();
  const s = t.home.software;
  return (
    <FloodSection id="software" tone="studio" labelledBy="software-title">
      <FloodHead
        id="software-title"
        kicker={t.nav.software}
        title={s.heading}
        lead={s.lead}
        link={{ href: localePath(locale, "/software"), label: s.centre }}
      />
      <SoftwareRows rows={platformRows(t, locale)} />
    </FloodSection>
  );
}
