"use client";

import Link from "next/link";
import { useState } from "react";
import { ContactLink } from "@/components/contact/ContactLink";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import type { QuoteContext } from "@/lib/quote/context";
import { dispatchQuote } from "@/lib/quote/useQuote";
import { CONTACT, whatsappUrl } from "@/lib/site";

type Props = {
  /** The listing's search text; it fills the field until the buyer types their own. */
  initial: string;
  preset?: Partial<QuoteContext>;
  hrefs: { quote: string; solutions: string; showroom: string };
  t: Dictionary["catalogue"];
};

/**
 * "Can't find your model?" (design note): the listing's closing section on the night green, like the home page's
 * closing ask (owner, 2 Dec 2026: more prominence than a card), without the home page's giant word (owner, 1 Dec
 * 2026). It adds a free-text request to the quote list (the same line the empty state's "Ask us about" adds), or
 * opens WhatsApp or a call. It promises only what AIMS says: it will check availability and reply, never that it can
 * source anything.
 */
export function CantFindPanel({ initial, preset, hrefs, t }: Props) {
  const [typed, setTyped] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const text = typed ?? initial;
  const wanted = text.trim();
  const message = wanted ? fmt(t.cantFindWhatsappText, { text: wanted }) : t.cantFindWhatsappGeneric;

  return (
    <section aria-labelledby="cant-find-title" className="cf in-night">
      <div className="cf-ask">
        <h2 id="cant-find-title" className="in-h2">
          {t.cantFindTitle}
        </h2>
        <p className="in-lead">{t.cantFindBody}</p>

        <form
          className="cf-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!wanted) return;
            dispatchQuote({ type: "addCustom", id: `ask-${Date.now()}`, text: wanted, qty: 1, preset });
            setTyped("");
            setAdded(true);
          }}
        >
          <label htmlFor="cant-find-field" className="cf-label">
            {t.cantFindField}
          </label>
          <div className="cf-field">
            <input
              id="cant-find-field"
              type="text"
              required
              maxLength={200}
              value={text}
              onChange={(e) => {
                setTyped(e.target.value);
                setAdded(false);
              }}
              autoComplete="off"
            />
            <button type="submit" className="cf-submit">
              {t.cantFindSubmit}
              <span className="in-pill-arrow" aria-hidden="true">
                <ArrowIcon width="18" height="18" />
              </span>
            </button>
          </div>
        </form>

        <p role="status" className="cf-status">
          {added && (
            <>
              <span className="cf-added">{t.cantFindAdded}</span> <Link href={hrefs.quote}>{t.viewQuote}</Link>
            </>
          )}
        </p>
      </div>

      <div className="cf-side">
        <p className="in-mono cf-side-label">{t.cantFindTalk}</p>
        <div className="cf-contact">
          <ContactLink kind="whatsapp" href={whatsappUrl(message)} className="in-link">
            <WhatsAppIcon width={18} height={18} className="cf-whatsapp" />
            {t.cantFindWhatsapp}
          </ContactLink>
          <ContactLink kind="phone" href={`tel:${CONTACT.lines.showroom.tel}`} className="in-link">
            <PhoneIcon width={18} height={18} />
            {t.cantFindCall}
          </ContactLink>
        </div>
        <ul className="cf-links">
          <li>
            <Link href={hrefs.solutions}>{t.cantFindSolutions}</Link>
          </li>
          <li>
            <Link href={hrefs.showroom}>{t.cantFindShowroom}</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
