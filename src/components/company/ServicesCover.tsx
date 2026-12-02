import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { FloodHead } from "@/components/families/FloodHead";
import { FloodSection } from "@/components/families/FloodSection";

/**
 * Master Plan 12 #5 "coverage; warranty": where AIMS supplies and installs (as it publishes on the homepage and
 * /contact), and ZKTeco's warranty, linked rather than restated (CLAUDE.md §1). The page's one dark band mid-page,
 * in the home page's places style: glass panels on the entrance ground, each one link (owner, 2 Dec 2026).
 */
export async function ServicesCover() {
  const { services, common } = await getDictionary();
  const locale = await getLocale();
  const c = services.cover;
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
    <FloodSection id="coverage" tone="entry" labelledBy="services-cover-title" className="co-cover-band">
      <FloodHead id="services-cover-title" kicker={common.kickers.coverage} title={c.heading} />
      <ul className="co-cover reveal">
        {cards.map((card) => (
          <li key={card.title}>
            <Link href={card.href} className="co-glass">
              <span className="co-glass-title">{card.title}</span>
              <span className="co-glass-body">{card.body}</span>
              <span className="co-glass-foot">
                <span>{card.action}</span>
                <span className="flood-go" aria-hidden="true">
                  <ArrowIcon width="18" height="18" className="rtl:-scale-x-100" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </FloodSection>
  );
}
