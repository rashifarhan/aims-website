import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT, whatsappUrl } from "@/lib/site";
import "./contact-rail.css";

type Props = { labels: Dictionary["contactRail"] };

/**
 * WhatsApp, call and email on every page from the first screen, fixed to the reading side's end edge and centred
 * vertically, as on aimsuae.me (client feedback, 1 Dec 2026: one tap, no form). This overrides Design Doc 6's "no
 * floating button in the first screen" (README → Decisions). A server component with plain links: the client
 * asked for no friction, so the rail skips the preview notice (Plan risk R5) that guards the other contact links.
 */
export function ContactRail({ labels }: Props) {
  const showroom = CONTACT.lines.showroom;
  return (
    <nav className="contact-rail" aria-label={labels.label}>
      <a
        href={whatsappUrl(labels.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-rail-button contact-rail-whatsapp"
      >
        <WhatsAppIcon aria-hidden="true" />
        <span className="sr-only">{labels.whatsapp}</span>
      </a>
      <a href={`tel:${showroom.tel}`} className="contact-rail-button">
        <PhoneIcon aria-hidden="true" />
        <span className="sr-only">{labels.call}</span>
      </a>
      <a href={`mailto:${CONTACT.email}`} className="contact-rail-button">
        <MailIcon aria-hidden="true" />
        <span className="sr-only">{labels.email}</span>
      </a>
    </nav>
  );
}
