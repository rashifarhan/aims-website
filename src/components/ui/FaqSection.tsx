import type { ReactNode } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { CONTACT, whatsappUrl } from "@/lib/site";
import { whatsappPrefill } from "@/lib/whatsappPrefill";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { ContactLink } from "@/components/contact/ContactLink";
import { Faq } from "./Faq";
import { Section } from "./Section";
import "@/components/families/flood.css";

type Item = { q: string; a: ReactNode };

/**
 * A page's questions in the one FAQ layout (owner, 3 Dec 2026): stacked like common FAQ pages, the kicker, the
 * heading on one line and a one-line intro on top, the accordion (ui/Faq) below at the content width, then a plain
 * "Still have a question?" prompt on the page ground (no card: it is only text and two buttons) with WhatsApp and the
 * showroom line, the contact rail's own links (site.ts), in the site's button pair.
 */
export async function FaqSection({
  id,
  title,
  lead,
  items,
  ground = "paper",
  action,
  topic,
  lang,
  dir,
}: {
  /** The h2's id, which names the section. */
  id: string;
  title: string;
  lead?: string;
  items: readonly Item[];
  ground?: "paper" | "band";
  /** One text link under the intro (a page's own next step, e.g. "Discuss your requirements"). */
  action?: ReactNode;
  /** What the page is about (a solution, a software platform): the WhatsApp chat opens with it. */
  topic?: string;
  lang?: string;
  dir?: "ltr" | "rtl";
}) {
  const t = await getDictionary();
  const help = t.common.faqHelp;
  const showroom = CONTACT.lines.showroom;
  return (
    <Section ground={ground} labelledBy={id} className="ui-faq-section">
      <div className="ui-faq-intro">
        <p className="flood-kicker section-kicker">{t.common.kickers.questions}</p>
        <h2 id={id} className="section-title" data-heading-reveal>
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
        {action}
      </div>
      <Faq items={items} lang={lang} dir={dir} />
      <div className="ui-faq-help">
        <h3>{help.title}</h3>
        <p>{help.body}</p>
        <div className="ui-faq-help-actions">
          <ContactLink
            kind="whatsapp"
            href={whatsappUrl(whatsappPrefill(t.contactRail, { topic }))}
            className="home-button"
          >
            <WhatsAppIcon width="18" height="18" aria-hidden="true" />
            {t.common.whatsapp}
            <span className="sr-only"> · {help.whatsappLabel}</span>
            <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
          </ContactLink>
          <ContactLink kind="phone" href={`tel:${showroom.tel}`} className="home-secondary">
            <PhoneIcon width="18" height="18" aria-hidden="true" />
            {t.common.call}
            <span className="sr-only">
              {" "}
              · {help.callLabel} <bdi dir="ltr">{showroom.display}</bdi>
            </span>
          </ContactLink>
        </div>
      </div>
    </Section>
  );
}
