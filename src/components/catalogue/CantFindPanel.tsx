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
  /** The installation note, a glass panel at the band's end. */
  install: { title: string; body: string; action: string; href: string };
};

/**
 * "Can't find your model?" (design note): the listing's closing band, so a buyer is never stuck. Owner review,
 * 2 Dec 2026: a white card read as an afterthought, so it is a full-width band on the access ground like the home
 * page's closing band, with the direction's primary button, and no giant word (home only). It adds a free-text
 * request to the quote list (the same line the empty state's "Ask us about" adds), or opens WhatsApp or a call. It
 * promises only what AIMS says: it will check availability and reply, never that it can source anything.
 */
export function CantFindPanel({ initial, preset, hrefs, t, install }: Props) {
  const [typed, setTyped] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const text = typed ?? initial;
  const wanted = text.trim();
  const message = wanted ? fmt(t.cantFindWhatsappText, { text: wanted }) : t.cantFindWhatsappGeneric;

  return (
    <section aria-labelledby="cant-find-title" className="section section-night lst-close">
      <div className="wrap lst-close-grid">
        <div className="lst-close-main">
          <h2 id="cant-find-title" className="lst-close-title">
            {t.cantFindTitle}
          </h2>
          <p className="lst-close-body">{t.cantFindBody}</p>

          <form
            className="lst-close-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!wanted) return;
              dispatchQuote({ type: "addCustom", id: `ask-${Date.now()}`, text: wanted, qty: 1, preset });
              setTyped("");
              setAdded(true);
            }}
          >
            <div className="min-w-0 flex-1">
              <label htmlFor="cant-find-field" className="lst-close-label">
                {t.cantFindField}
              </label>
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
                className="lst-close-input"
              />
            </div>
            <button type="submit" className="home-button">
              {t.cantFindSubmit}
              <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
            </button>
          </form>

          <p role="status" className="lst-close-status">
            {added && (
              <>
                <span className="font-semibold">{t.cantFindAdded}</span>{" "}
                <Link href={hrefs.quote} className="ui-link">
                  {t.viewQuote}
                </Link>
              </>
            )}
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <ContactLink
              kind="whatsapp"
              href={whatsappUrl(message)}
              className="home-button home-button-outline home-button-whatsapp home-button-sm"
            >
              <WhatsAppIcon width={18} height={18} />
              {t.cantFindWhatsapp}
            </ContactLink>
            <ContactLink
              kind="phone"
              href={`tel:${CONTACT.lines.showroom.tel}`}
              className="home-button home-button-outline home-button-sm"
            >
              <PhoneIcon width={18} height={18} />
              {t.cantFindCall}
            </ContactLink>
          </div>

          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <Link href={hrefs.solutions} className="ui-link inline-flex min-h-11 items-center">
              {t.cantFindSolutions}
            </Link>
            <Link href={hrefs.showroom} className="ui-link inline-flex min-h-11 items-center">
              {t.cantFindShowroom}
            </Link>
          </p>
        </div>

        <div className="lst-close-install">
          <h3 className="lst-close-install-title">{install.title}</h3>
          <p>{install.body}</p>
          {/* The secondary outline, which carries no arrow anywhere on the site (owner review, 2 Dec 2026). */}
          <Link href={install.href} className="home-secondary">
            {install.action}
          </Link>
        </div>
      </div>
    </section>
  );
}
