import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { ReachMap } from "@/components/home/ReachMap";
import { ReachBand } from "@/components/ui/ReachBand";
import "@/components/signature/reach.css";

/**
 * Master Plan 12 #5 "coverage; warranty": where AIMS supplies and installs (as it publishes on the homepage and
 * /contact) beside the shared reach map, and ZKTeco's warranty, linked rather than restated (CLAUDE.md §1). Round 4
 * (owner, 2 Dec 2026): two short cards alone read thin, so they stand beside the map on the light band. The map is
 * still: the page's one dealt moment is the job ticket above.
 */
export async function ServicesCover() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.services.cover;
  const cards = [
    { title: c.areaTitle, body: c.areaBody, href: localePath(locale, "/contact"), action: c.areaAction },
    {
      title: c.warrantyTitle,
      body: c.warrantyBody,
      href: `${localePath(locale, "/support")}#warranty`,
      action: c.warrantyAction,
    },
  ];
  return (
    <ReachBand
      id="coverage"
      titleId="services-cover-title"
      kicker={t.services.kickers.cover}
      heading={c.heading}
      lead={c.lead}
      ground="band"
      still
      map={<ReachMap labels={t.home.reach} />}
    >
      <ul className="co-cover co-cover-stack">
        {cards.map((card) => (
          <li key={card.title} className="ui-card ui-card-interactive co-cover-card">
            <h3>{card.title}</h3>
            <p>{card.body}</p>
            <Link href={card.href} className="home-text-link co-cover-link">
              {card.action}
              <ArrowIcon width="16" height="16" className="home-action-arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </ReachBand>
  );
}
