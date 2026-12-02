"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AddToQuote, type AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import { ContactLink } from "@/components/contact/ContactLink";
import { WhatsAppIcon } from "@/components/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { whatsappUrl } from "@/lib/site";

type Labels = AddToQuoteLabels & { askWhatsapp: string };

const noop = () => () => {};

type Props = { slug: string; name: string; whatsappMessage: string; labels: Labels };

/**
 * Product page actions: "Add to quote" + WhatsApp (Design Doc 10, T5). The quantity stepper appears only once the
 * product is on the list, bound to the list's own quantity, exactly as on a listing card (owner review, 2 Dec 2026:
 * a stepper before anything was added was confusing); the quote tray carries the way to the list. On mobile a sticky bar with the same control appears once the
 * inline one has scrolled above the viewport.
 */
export function ProductPurchase({ slug, name, whatsappMessage, labels }: Props) {
  const inline = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  // The bar is fixed to the viewport, so it renders into <body>: an ancestor with a transform (the product stage's
  // copy moves with the dive) would otherwise pin it to that ancestor instead.
  const host = useSyncExternalStore(
    noop,
    () => document.body,
    () => null,
  );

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
      <div ref={inline} data-purchase className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          {/* AddToQuote holds the one added state (stepper, "On your list", focus and announcements). The hero's
              primary leans toward a fine pointer, like the home hero's (premium pass, client decision 7); the
              stepper does not. A phone gives the button its own full-width row, as WhatsApp has. */}
          <AddToQuote
            slug={slug}
            name={name}
            labels={labels}
            size="lg"
            className="max-sm:w-full"
            buttonClassName="w-full whitespace-nowrap"
            wrapAdd={(button) => <Magnetic className="max-sm:w-full">{button}</Magnetic>}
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
      </div>

      {/* Mobile sticky bar (Design Doc 6) */}
      {host &&
        createPortal(
          <div
            data-purchase-bar
            data-bottom-bar
            aria-hidden={!showBar}
            inert={!showBar}
            className={`fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/96 py-3 shadow-3 backdrop-blur-md lg:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`}
          >
            <div className="wrap">
              <AddToQuote
                slug={slug}
                name={name}
                labels={labels}
                size="lg"
                className="w-full"
                buttonClassName="w-full min-w-0 px-4 whitespace-nowrap"
              />
            </div>
          </div>,
          host,
        )}
    </>
  );
}
