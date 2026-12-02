import type { ProcessCopy } from "./types";
import { getDictionary } from "@/i18n/dictionaries";
import { JourneyBand } from "@/components/home-inside/JourneyBand";
import "@/components/home-inside/home-inside.css";

/**
 * T3 row 5: installation and support process with owners (Plan 14), as home's job ticket on the stage's ground: the
 * page's one dark mid-page band (owner, 2 Dec 2026: home's ground rhythm). Pinned only where it is the page's dealt
 * moment (time attendance: the journey ticket); elsewhere the steps stand beside the ticket. No durations: AIMS
 * hasn't published any.
 */
export async function SolutionProcess({
  idPrefix,
  copy,
  pinned = false,
}: {
  idPrefix: string;
  copy: ProcessCopy;
  pinned?: boolean;
}) {
  const t = await getDictionary();
  const i = t.home.inside;
  return (
    <JourneyBand
      id={`${idPrefix}-process`}
      eyebrow={t.common.kickers.process}
      heading={copy.heading}
      lead={copy.lead}
      ownerLabel={copy.owner}
      ticket={{ title: i.ticket, place: i.ticketPlace, done: i.done, now: i.now }}
      steps={copy.steps.map((step) => ({ title: step.title, body: step.body, who: step.owner, points: [] }))}
      pinned={pinned}
    />
  );
}
