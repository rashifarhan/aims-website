import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { StepsBand } from "@/components/ui/StepsBand";

/** How AIMS works, the five steps, on the time ground (Services menu). */
export async function HomeJourney() {
  const t = await getDictionary();
  const locale = await getLocale();
  const j = t.home.journey;
  return (
    <StepsBand
      id="journey"
      titleId="journey-title"
      kicker={t.nav.services}
      title={j.heading}
      lead={j.lead}
      link={{ href: localePath(locale, "/services"), label: j.services }}
      steps={[
        { title: j.tell.title, body: j.tell.body },
        { title: j.quote.title, body: `${j.quote.attendance} ${j.quote.doors}` },
        { title: j.supply.title, body: j.supply.body },
        { title: j.install.title, body: j.install.body },
        { title: j.support.title, body: j.support.body },
      ]}
    />
  );
}
