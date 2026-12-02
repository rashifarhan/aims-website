import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { journeySteps } from "./journeySteps";
import { JourneyBand } from "./JourneyBand";

/**
 * How AIMS works (direction 2, stage): the job ticket, the home page's second pinned sequence (JourneyBand). As the
 * page scrolls, each of the five steps is punched in turn and its detail stands beside the ticket.
 */
export async function InsideJourney() {
  const t = await getDictionary();
  const locale = await getLocale();
  const j = t.home.journey;
  const i = t.home.inside;
  return (
    <JourneyBand
      id="journey"
      eyebrow={i.journeyEyebrow}
      heading={j.heading}
      lead={j.lead}
      link={{ href: localePath(locale, "/services"), label: j.services }}
      ownerLabel={t.services.process.owner}
      ticket={{ title: i.ticket, place: i.ticketPlace, done: i.done, now: i.now }}
      steps={journeySteps(t, locale)}
    />
  );
}
