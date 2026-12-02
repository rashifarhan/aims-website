import type { ReactNode } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { NEED_CHANNELS, whatsappUrl } from "@/lib/site";
import { ContactLink } from "@/components/contact/ContactLink";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Faq } from "./Faq";
import { Section } from "./Section";

type Item = { q: string; a: ReactNode };

/**
 * The one FAQ section (owner, 2 Dec 2026: a professional two-column layout). The start column holds home's kicker,
 * the heading and one line, then a white "Still have a question?" card with WhatsApp and Call on AIMS's sales line
 * (NEED_CHANNELS.sales, the mobile and WhatsApp line the contact page names for questions before buying). The end
 * column is the accordion (ui/Faq): native disclosures with roomy rows and a +/− sign. The heading rises word by word
 * as every section title does (SectionHeader's reveal); the columns rise with the section's blocks (ui/reveal.css).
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
}) {
  const t = await getDictionary();
  const line = NEED_CHANNELS.sales;
  return (
    <Section ground={ground} id={anchor} labelledBy={id} className="faq-section">
      <div className="faq-pro">
        <div className="faq-pro-intro">
          <p className="in-eyebrow section-kicker">{kicker ?? t.common.faqKicker}</p>
          <h2 id={id} className="section-title" data-heading-reveal>
            {title}
          </h2>
          <p className="section-lead">{lead ?? t.common.faqLead}</p>
          <div className="faq-still">
            <p className="faq-still-title">{t.common.faqStillTitle}</p>
            <p className="faq-still-line">{t.common.faqStillLine}</p>
            <div className="faq-still-actions">
              <ContactLink kind="whatsapp" href={whatsappUrl()} className="faq-still-link faq-still-whatsapp">
                <WhatsAppIcon width="20" height="20" aria-hidden="true" />
                <span>{t.common.whatsapp}</span>
                <span className="sr-only">, {t.home.locations.newTab}</span>
              </ContactLink>
              <ContactLink kind="phone" href={`tel:${line.tel}`} className="faq-still-link">
                <PhoneIcon width="20" height="20" aria-hidden="true" />
                <span>{t.common.call}</span> <bdi dir="ltr">{line.display}</bdi>
              </ContactLink>
            </div>
          </div>
        </div>
        <Faq items={items} lang={lang} dir={dir} />
      </div>
    </Section>
  );
}
