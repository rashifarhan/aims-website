import type { ReactNode } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { NEED_CHANNELS, whatsappUrl } from "@/lib/site";
import { ContactLink } from "@/components/contact/ContactLink";
import { PillArrow } from "@/components/inside/StagePill";
import { Faq } from "./Faq";
import { Section } from "./Section";

type Item = { q: string; a: ReactNode };

/**
 * The one FAQ section, stacked as on any FAQ page (owner, 3 Dec 2026): home's kicker, the heading on one line and one
 * line of lead on top, then the accordion (ui/Faq: native disclosures, roomy rows, a +/− sign) at a readable width on
 * the same start edge, then "Still have a question?" as plain text on the ground with the site's own button pair
 * (WhatsApp primary, Call outline) on AIMS's sales line (NEED_CHANNELS.sales, the mobile and WhatsApp line the contact
 * page names for questions before buying). No white card: it only wraps text and buttons (CLAUDE.md, white cards).
 * The heading rises word by word as every section title does (SectionHeader's reveal).
 */
export async function FaqSection({
  id,
  anchor,
  title,
  lead,
  kicker,
  items,
  ground = "paper",
  lang,
  dir,
  whatsappMessage,
}: {
  id: string;
  /** The section's own id, where an old URL's 301 points to it (/faq → /support#faq). */
  anchor?: string;
  title: string;
  lead?: string;
  kicker?: string;
  items: readonly Item[];
  ground?: "paper" | "band";
  lang?: string;
  dir?: "ltr" | "rtl";
  /** The chat's opening line, naming the page (lib/whatsappMessage); none opens the plain chat. */
  whatsappMessage?: string;
}) {
  const t = await getDictionary();
  const line = NEED_CHANNELS.sales;
  return (
    <Section ground={ground} id={anchor} labelledBy={id} className="faq-section">
      <div className="faq-pro">
        <p className="in-eyebrow section-kicker">{kicker ?? t.common.faqKicker}</p>
        <h2 id={id} className="section-title" data-heading-reveal>
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
        <Faq items={items} lang={lang} dir={dir} />
        <div className="faq-still in-light">
          <p className="faq-still-title">{t.common.faqStillTitle}</p>
          <p className="faq-still-line">{t.common.faqStillLine}</p>
          <div className="faq-still-actions">
            <ContactLink kind="whatsapp" href={whatsappUrl(whatsappMessage)} className="in-pill">
              {t.common.whatsapp}
              <span className="sr-only">, {t.home.locations.newTab}</span>
              <PillArrow />
            </ContactLink>
            <ContactLink kind="phone" href={`tel:${line.tel}`} className="in-link">
              <span>{t.common.call}</span> <bdi dir="ltr">{line.display}</bdi>
            </ContactLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
