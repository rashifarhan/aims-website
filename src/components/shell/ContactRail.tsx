import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { getDictionary } from "@/i18n/dictionaries";
import { CONTACT, whatsappUrl } from "@/lib/site";
import "./contact-rail.css";

/**
 * WhatsApp, Call and Email on the inline-end edge of every page, from the first screen (client feedback, 1 Dec 2026,
 * as on aimsuae.me; overrides Design Doc 6 "no floating button in the first screen", README → Decisions). One tap
 * opens the app: plain links, not ContactLink, so the rail skips the preview notice (Plan risk R5) by client request
 * while every other contact link stays guarded. No form, no script. Call is the showroom line, as on AIMS's own rail.
 */
export async function ContactRail() {
  const t = (await getDictionary()).contactRail;
  return (
    <nav className="contact-rail" aria-label={t.label}>
      <a
        href={whatsappUrl(t.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-rail-button contact-rail-whatsapp"
      >
        <WhatsAppIcon width="24" height="24" />
        <span className="sr-only">{t.whatsapp}</span>
      </a>
      <a href={`tel:${CONTACT.lines.showroom.tel}`} className="contact-rail-button">
        <PhoneIcon width="22" height="22" aria-hidden="true" />
        <span className="sr-only">{t.call}</span>
      </a>
      <a href={`mailto:${CONTACT.email}`} className="contact-rail-button">
        <MailIcon width="22" height="22" aria-hidden="true" />
        <span className="sr-only">{t.email}</span>
      </a>
    </nav>
  );
}
