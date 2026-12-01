import { ContactLink } from "@/components/contact/ContactLink";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT, whatsappUrl } from "@/lib/site";
import "./contact-rail.css";

type Props = { labels: Dictionary["contactRail"] };

/**
 * WhatsApp, call and email on every page from the first screen, fixed to the reading side's end edge and centred
 * vertically, as on aimsuae.me (client feedback, 1 Dec 2026: one tap, no form). This overrides Design Doc 6's "no
 * floating button in the first screen" (README → Decisions). A server component: each link is the shared
 * ContactLink leaf, so the preview notice (Plan risk R5) guards it until NEXT_PUBLIC_LIVE_CONTACT is "true".
 */
export function ContactRail({ labels }: Props) {
  const showroom = CONTACT.lines.showroom;
  return (
    <nav className="contact-rail" aria-label={labels.label}>
      <ContactLink
        kind="whatsapp"
        href={whatsappUrl(labels.message)}
        target={CONTACT.lines.mobile.display}
        message={labels.message}
        className="contact-rail-button contact-rail-whatsapp"
      >
        <WhatsAppIcon aria-hidden="true" />
        <span className="sr-only">{labels.whatsapp}</span>
      </ContactLink>
      <ContactLink kind="phone" href={`tel:${showroom.tel}`} target={showroom.display} className="contact-rail-button">
        <PhoneIcon aria-hidden="true" />
        <span className="sr-only">{labels.call}</span>
      </ContactLink>
      <ContactLink kind="email" href={`mailto:${CONTACT.email}`} target={CONTACT.email} className="contact-rail-button">
        <MailIcon aria-hidden="true" />
        <span className="sr-only">{labels.email}</span>
      </ContactLink>
    </nav>
  );
}
