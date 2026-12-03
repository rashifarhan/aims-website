import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import Image from "next/image";
import { CONTACT, LOCATIONS, SHOWROOM_PHOTO, whatsappUrl } from "@/lib/site";
import { ArrowIcon } from "@/components/icons";
import { ContactLink } from "@/components/contact/ContactLink";
import { FloodHead } from "@/components/families/FloodHead";
import { FloodSection } from "@/components/families/FloodSection";
import { ExternalLink } from "./ExternalLink";
import "./visit.css";

/**
 * Visit or call, on the studio ground (Locations menu): the Deira showroom address with its directions, and AIMS's
 * published lines (CLAUDE.md, Truth: brief-given). Opening hours are not published, so the lead asks visitors to call
 * ahead. Numbers stay left-to-right. Shared with /locations, /contact and /about (owner, 2 Dec 2026): `link` drops the
 * "All locations" link where it would point at the page itself; `reveal` rises the block as inner sections do.
 */
export async function HomeVisit({
  id = "visit",
  titleId = "visit-title",
  kicker,
  link = true,
  reveal = false,
  detailed = false,
}: {
  id?: string;
  titleId?: string;
  kicker?: string;
  link?: boolean;
  reveal?: boolean;
  /** Inner pages: each office line carries its full published address, and AIMS's showroom photo once supplied. */
  detailed?: boolean;
} = {}) {
  const t = await getDictionary();
  const locale = await getLocale();
  const l = t.home.locations;
  const arrow = <ArrowIcon width="18" height="18" className="rtl:-scale-x-100" />;
  const address = (office: "headOffice" | "showroom" | "abuDhabi") =>
    LOCATIONS.find((place) => place.id === office)?.address;
  const phones = [
    { name: l.headOffice, note: l.dubaiArea, place: address("headOffice"), line: CONTACT.lines.headOffice },
    { name: l.showroom, note: l.showroomArea, place: address("showroom"), line: CONTACT.lines.showroom },
    { name: l.abuDhabi, note: l.abuDhabiArea, place: address("abuDhabi"), line: CONTACT.lines.abuDhabi },
  ];
  return (
    <FloodSection id={id} tone="studio" labelledBy={titleId} className="visit-block">
      <FloodHead
        id={titleId}
        kicker={kicker ?? t.nav.locations}
        title={l.heading}
        lead={l.lead}
        link={link ? { href: localePath(locale, "/locations"), label: l.all } : undefined}
      />
      <div className={reveal ? "hv-grid reveal" : "hv-grid"}>
        <div>
          {detailed && SHOWROOM_PHOTO && (
            // AIMS's own showroom photograph, once supplied (site.ts SHOWROOM_PHOTO); until then, nothing.
            <Image
              src={SHOWROOM_PHOTO.src}
              alt={t.contactPage.showroomPhotoAlt}
              width={SHOWROOM_PHOTO.width}
              height={SHOWROOM_PHOTO.height}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="hv-photo"
            />
          )}
          <p className="hv-label">{l.showroom}</p>
          <address className="hv-address">
            <bdi lang="en">{CONTACT.showroomAddress}</bdi>
          </address>
          <ExternalLink
            href={CONTACT.showroomMap}
            target="_blank"
            rel="noreferrer"
            label={l.newTab}
            className="home-button hv-map"
          >
            {l.map}
          </ExternalLink>
        </div>
        <ul className="hv-lines">
          {phones.map(({ name, note, place, line }) => (
            <li key={line.tel}>
              <p>
                <strong>{name}</strong>
                {detailed && place ? <bdi lang="en">{place}</bdi> : note}
              </p>
              <ContactLink kind="phone" href={`tel:${line.tel}`} className="hv-tel">
                <span className="sr-only">
                  {l.call} {name}{" "}
                </span>
                <bdi dir="ltr">{line.display}</bdi>
                {arrow}
              </ContactLink>
            </li>
          ))}
          <li>
            <p>
              <strong>{t.footer.mobile}</strong>
              {l.mobileNote}
            </p>
            <ContactLink kind="whatsapp" href={whatsappUrl()} className="hv-tel">
              {/* It opens WhatsApp outside the site: said to screen readers too, not only by the label beside it. */}
              <span className="sr-only">{t.common.whatsapp} </span>
              <bdi dir="ltr">{CONTACT.lines.mobile.display}</bdi>
              {arrow}
            </ContactLink>
          </li>
          <li>
            <p>
              <strong>{t.footer.email}</strong>
              {l.emailNote}
            </p>
            <ContactLink kind="email" href={`mailto:${CONTACT.email}`} className="hv-tel">
              <bdi dir="ltr">{CONTACT.email}</bdi>
              {arrow}
            </ContactLink>
          </li>
        </ul>
      </div>
    </FloodSection>
  );
}
