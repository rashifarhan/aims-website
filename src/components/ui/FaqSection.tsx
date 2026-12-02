import type { ReactNode } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { CONTACT, whatsappUrl } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { ContactLink } from "@/components/contact/ContactLink";
import { Faq } from "./Faq";
import { Section } from "./Section";
import "@/components/families/flood.css";

type Item = { q: string; a: ReactNode };

/**
 * A page's questions in the one FAQ layout (owner, 2 Dec 2026): the start column holds the kicker, the heading, a
 * one-line intro and a white "Still have a question?" card with WhatsApp and the showroom line (the contact rail's
 * own links, site.ts); the end column holds the accordion (ui/Faq). The intro column stays in view on desktop.
 */
export async function FaqSection({
  id,
  title,
  lead,
  items,
  ground = "paper",
  action,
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
  lang?: string;
  dir?: "ltr" | "rtl";
}) {
  const t = await getDictionary();
  const help = t.common.faqHelp;
  const showroom = CONTACT.lines.showroom;
  return (
    <Section ground={ground} labelledBy={id} className="ui-faq-section">
      <Faq
        items={items}
        lang={lang}
        dir={dir}
        intro={
          <>
            <p className="flood-kicker section-kicker">{t.common.kickers.questions}</p>
            <h2 id={id} className="section-title" data-heading-reveal>
              {title}
            </h2>
            {lead && <p className="section-lead">{lead}</p>}
            {action}
            <div className="ui-faq-help ui-card">
              <h3>{help.title}</h3>
              <p>{help.body}</p>
              <div className="ui-faq-help-actions">
                <ContactLink
                  kind="whatsapp"
                  href={whatsappUrl(t.contactRail.message)}
                  className="home-button home-button-outline home-button-whatsapp"
                >
                  <WhatsAppIcon width="18" height="18" aria-hidden="true" />
                  {t.common.whatsapp}
                  <span className="sr-only"> · {help.whatsappLabel}</span>
                </ContactLink>
                <ContactLink kind="phone" href={`tel:${showroom.tel}`} className="home-button home-button-outline">
                  <PhoneIcon width="18" height="18" aria-hidden="true" />
                  {t.common.call}
                  <span className="sr-only">
                    {" "}
                    · {help.callLabel} <bdi dir="ltr">{showroom.display}</bdi>
                  </span>
                </ContactLink>
              </div>
            </div>
          </>
        }
      />
    </Section>
  );
}
