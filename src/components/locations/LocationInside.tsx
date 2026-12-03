import { ContactLink } from "@/components/contact/ContactLink";
import { Ticket, type TicketRow } from "@/components/inside/Ticket";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import type { LocationMarket } from "@/lib/locationPages";
import { CONTACT, LOCATIONS } from "@/lib/site";
import { RangeTiles } from "@/components/inside/RangeTiles";
import { familyTiles } from "@/components/inside/familyTiles";

/**
 * The panel after a location page's intro (direction 2): the place on a ticket, every value from site.ts
 * or the page's own copy (CLAUDE.md, Truth). Dubai is the showroom to visit; Oman and Kenya are supplied from the
 * Deira head office, and no office there is claimed (lib/locationPages). Beside it the range AIMS supplies there, as
 * home's family tiles with real counts (owner, 2 Dec 2026: the end side stood empty).
 */
export async function LocationInside({ market }: { market: LocationMarket }) {
  const t = await getDictionary();
  const locale = await getLocale();
  const s = t.locationsStage;
  const c = t.locations[market];
  const common = t.locations.common;
  const dubai = market === "dubai";
  const line = CONTACT.lines.headOffice;
  const headOffice = LOCATIONS.find((l) => l.id === "headOffice");

  const call: TicketRow = {
    label: common.call,
    value: (
      <ContactLink kind="phone" href={`tel:${line.tel}`} className="ps-model">
        <bdi dir="ltr" className="tabular-nums">
          {line.display}
        </bdi>
      </ContactLink>
    ),
  };
  // Oman and Kenya only: Dubai's address, line and hours stand in the visit block just below, so a ticket there would
  // say them twice (owner review, 3 Dec 2026: no information shown twice on a page).
  const rows: TicketRow[] = [
    {
      label: s.rowFrom,
      value: (
        <span lang="en" dir="ltr">
          {headOffice?.address}
        </span>
      ),
    },
    { label: s.rowTo, value: s.countries[market === "oman" ? "oman" : "kenya"] },
    call,
  ];

  return (
    <div className="ps-glass ps-fam in-paper">
      <p className="ps-head in-mono">
        <span>{c.title}</span>
      </p>
      <div className="ps-fam-grid">
        <div className="ps-fam-copy">
          {!dubai && <Ticket title={c.eyebrow} titleAs="h2" rows={rows} className="ps-ticket" />}
          <div className="ps-range">
            <p className="ps-line">{common.rangeLine}</p>
            <RangeTiles tiles={familyTiles(t, locale)} label={common.kickers.range} />
          </div>
        </div>
      </div>
    </div>
  );
}
