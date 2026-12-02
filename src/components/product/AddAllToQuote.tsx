"use client";

import { useState } from "react";
import { countLabel } from "@/i18n/format";
import { destinationFromSearch } from "@/lib/quote/context";
import { notOnList } from "@/lib/quote/store";
import { dispatchQuote, useQuote } from "@/lib/quote/useQuote";

type Props = {
  slugs: string[];
  labels: { addAll: string; addedAllOne: string; addedAll: string; allOnList: string };
};

/**
 * "Add all to quote" for "Often fitted with" (owner review, 2 Dec 2026): one press adds every listed item that is not
 * on the list yet, one of each, through the same store action as each card's own button; items already added keep
 * their quantity. The result is said in a live region. Once everything is on the list the button stays in place for
 * keyboard focus but is marked unavailable, and the line says why.
 */
export function AddAllToQuote({ slugs, labels }: Props) {
  const lines = useQuote().lines;
  const [status, setStatus] = useState("");
  const missing = notOnList(lines, slugs);
  const done = missing.length === 0;

  return (
    <div className="fitted-all">
      <button
        type="button"
        aria-disabled={done || undefined}
        // The card's own small outline Add (ui/actions.css), so the section's add-all is not a second filled button.
        className="home-button home-button-outline home-button-sm"
        onClick={() => {
          if (done) return;
          const preset = destinationFromSearch(window.location.search);
          for (const slug of missing) dispatchQuote({ type: "add", slug, qty: 1, preset });
          setStatus(countLabel(missing.length, labels.addedAllOne, labels.addedAll));
        }}
      >
        {labels.addAll}
      </button>
      <p role="status" className="fitted-all-status">
        {/* Once something leaves the list again, the old "added" line no longer holds, so it clears. */}
        {done ? status || labels.allOnList : ""}
      </p>
    </div>
  );
}
