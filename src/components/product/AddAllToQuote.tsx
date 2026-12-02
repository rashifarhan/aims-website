"use client";

import { useState } from "react";
import { fmt } from "@/i18n/format";
import { destinationFromSearch } from "@/lib/quote/context";
import { notOnList } from "@/lib/quote/missing";
import { dispatchQuote, getQuote } from "@/lib/quote/store";
import { useQuote } from "@/lib/quote/useQuote";

type Props = {
  slugs: string[];
  labels: { add: string; allOnList: string; addedAnnounce: string };
};

/**
 * "Add all to quote" for "Often fitted with" (owner review, 2 Dec 2026): every listed accessory at quantity 1 through
 * the one quote store, skipping those already on the list (their quantities stay). The confirmed state follows the
 * list itself, so it holds after a reload and when each card's own Add finishes the set. The button stays in the
 * tab order (aria-disabled, not removed) so focus never drops, and the count is announced in a live region.
 */
export function AddAllToQuote({ slugs, labels }: Props) {
  const lines = useQuote().lines;
  const [status, setStatus] = useState("");
  const allOnList = notOnList(slugs, lines).length === 0;

  const addAll = () => {
    if (allOnList) return;
    // Read the store, not the render's lines: a card's Add clicked a moment ago must not be counted twice.
    const missing = notOnList(slugs, getQuote().lines);
    const preset = destinationFromSearch(window.location.search);
    for (const slug of missing) dispatchQuote({ type: "add", slug, qty: 1, preset });
    setStatus(fmt(labels.addedAnnounce, { count: missing.length }));
  };

  return (
    <>
      <button
        type="button"
        onClick={addAll}
        aria-disabled={allOnList}
        className={`home-button home-button-outline home-button-sm ${allOnList ? "text-green-700" : ""}`}
      >
        {allOnList ? (
          <>
            <span aria-hidden="true">✓</span> {labels.allOnList}
          </>
        ) : (
          labels.add
        )}
      </button>
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  );
}
