"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { fmt } from "@/i18n/format";
import { destinationFromSearch, type QuoteContext } from "@/lib/quote/context";
import { dispatchQuote, useQuote } from "@/lib/quote/useQuote";

export type AddToQuoteLabels = {
  add: string;
  inQuote: string;
  addedAnnounce: string;
  qtyAnnounce: string;
  qty: string;
  decrease: string;
  increase: string;
  /** The "−" button's name at quantity 1, where it takes the model back out of the quote. */
  remove: string;
  removedAnnounce: string;
};

type Props = {
  slug: string;
  name: string;
  labels: AddToQuoteLabels;
  /** "lg" is the product page's full-height button and stepper (ProductPurchase). */
  size?: "lg" | "md" | "sm";
  /** A card's own action is the outline button, so a grid never shows a wall of filled green (DESIGN.md). */
  variant?: "primary" | "outline";
  className?: string;
  /** Extra classes for the "Add to quote" button only (the product page's bar sizes it to its row). */
  buttonClassName?: string;
  /** Wraps the "Add to quote" button alone (the hero leans it toward the pointer); the stepper stays still. */
  wrapAdd?: (button: ReactNode) => ReactNode;
  /** A location page's destination (Design Doc 10.1 T7): saved with the add unless the buyer already chose a need. */
  preset?: Partial<QuoteContext>;
};

/**
 * "Add to quote" that becomes a quantity stepper + "✓ In quote" once
 * added (Design Doc 9). Never "Buy" or "Order". Changes are announced. "−" at 1
 * takes the model back out (client report, 25 Nov 2026: a disabled "−" read as broken).
 */
export function AddToQuote({
  slug,
  name,
  labels,
  size = "sm",
  variant = "primary",
  className = "",
  buttonClassName = "",
  wrapAdd,
  preset,
}: Props) {
  const quote = useQuote();
  const line = quote.lines.find(
    (l): l is Extract<typeof l, { kind: "product" }> => l.kind === "product" && l.slug === slug,
  );
  const [status, setStatus] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const justAdded = useRef(false);
  const justRemoved = useRef(false);

  // The button unmounts once the line exists; keep keyboard focus on the control that replaced it
  // (WCAG 2.4.3) instead of dropping it to the page. The "+" button, not the field, so a phone doesn't
  // open its keyboard.
  useEffect(() => {
    if (!line || !justAdded.current) return;
    justAdded.current = false;
    // "−" is the first button but at 1 it removes the line, so a second Enter would undo the add.
    root.current?.querySelector<HTMLButtonElement>(`button[aria-label="${CSS.escape(labels.increase)}"]`)?.focus();
  }, [line, labels.increase]);
  // Removing at 1 unmounts the stepper; the "Add to quote" button that returns takes focus.
  useEffect(() => {
    if (line || !justRemoved.current) return;
    justRemoved.current = false;
    root.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [line]);

  // The outline is always the small one; it only appears inside cards.
  const button = `home-button ${variant === "outline" ? "home-button-outline home-button-sm" : size === "sm" ? "home-button-sm" : ""} ${buttonClassName}`;

  return (
    <div ref={root} data-quote-add className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      {line ? (
        <>
          <QtyStepper
            size={size}
            value={line.qty}
            label={`${labels.qty}, ${name}`}
            decreaseLabel={labels.decrease}
            increaseLabel={labels.increase}
            removeLabel={`${labels.remove}, ${name}`}
            onRemove={() => {
              justRemoved.current = true;
              dispatchQuote({ type: "remove", key: slug });
              setStatus(fmt(labels.removedAnnounce, { name }));
            }}
            onChange={(qty) => {
              dispatchQuote({ type: "setQty", key: slug, qty });
              setStatus(fmt(labels.qtyAnnounce, { name, qty }));
            }}
          />
          {/* In a card on a phone the column beside the contact rail fits the stepper and the tick, not the words:
              the label goes visually hidden there so adding never wraps a third row (the card keeps its height). */}
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-700">
            <span aria-hidden="true">✓</span>{" "}
            <span className={variant === "outline" ? "max-sm:sr-only" : undefined}>{labels.inQuote}</span>
          </span>
        </>
      ) : (
        (wrapAdd ?? ((b) => b))(
          <button
            type="button"
            onClick={() => {
              justAdded.current = true;
              dispatchQuote({
                type: "add",
                slug,
                qty: 1,
                preset: preset ?? destinationFromSearch(window.location.search),
              });
              setStatus(fmt(labels.addedAnnounce, { name, qty: 1 }));
            }}
            className={button}
          >
            {labels.add}
          </button>,
        )
      )}
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
