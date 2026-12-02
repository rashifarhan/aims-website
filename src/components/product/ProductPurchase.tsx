"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AddToQuote, type AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import { ContactLink } from "@/components/contact/ContactLink";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

type Labels = AddToQuoteLabels & { askWhatsapp: string };

const noSubscribe = () => () => undefined;
const isClient = () => true;
const isServer = () => false;

type Props = { slug: string; name: string; whatsappMessage: string; labels: Labels };

/**
 * Product page actions: "Add to quote" + WhatsApp (Design Doc 10, T5). Only the button shows until the product is
 * on the list; then the stepper, bound to the list's quantity, and "On your list" take its place, exactly as on the
 * listing cards (owner review, 2 Dec 2026: a quantity before anything was added read as already added); the quote
 * tray that rises after the first add leads on to the request. On mobile a
 * sticky bar with the same control appears once the inline one has scrolled above the viewport; both read the one
 * quote store, so they always agree.
 */
export function ProductPurchase({ slug, name, whatsappMessage, labels }: Props) {
  const inline = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  // The bar renders into <body> only on the client (there is no document on the server): false while rendering on
  // the server and hydrating, true after.
  const mounted = useSyncExternalStore(noSubscribe, isClient, isServer);

  useEffect(() => {
    // Position check rather than IntersectionObserver: a fast fling or jump
    // can skip past the actions without ever "intersecting" them.
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = inline.current;
      if (el) setShowBar(el.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={inline} className="product-actions">
        <AddToQuote
          slug={slug}
          name={name}
          labels={labels}
          size="lg"
          buttonClassName="whitespace-nowrap max-sm:w-full"
          className="max-sm:w-full"
        />
        <ContactLink
          kind="whatsapp"
          href={whatsappUrl(whatsappMessage)}
          className="home-button home-button-outline home-button-whatsapp w-full sm:w-auto"
        >
          <WhatsAppIcon width={18} height={18} />
          {labels.askWhatsapp}
        </ContactLink>
      </div>

      {/* Mobile sticky bar (Design Doc 6). Portalled to <body>: the product hero's entrance animation leaves a
          transform on its wrapper, and a transformed ancestor makes `fixed` position against that wrapper instead of
          the screen, which stranded the hidden bar over the description on phones (client report, 30 Nov 2026). */}
      {mounted &&
        createPortal(
          <div
            data-purchase-bar
            data-on={showBar || undefined}
            aria-hidden={!showBar}
            inert={!showBar}
            className={`fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/96 py-3 shadow-3 backdrop-blur-md lg:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
          >
            <div className="wrap">
              <AddToQuote
                slug={slug}
                name={name}
                labels={labels}
                size="md"
                className="flex-nowrap"
                buttonClassName="w-full"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
