"use client";

import { useId } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { lineKey, NOTE_MAX, requestKind, type QuoteLine } from "@/lib/quote/store";
import { dispatchQuote } from "@/lib/quote/useQuote";

type Props = { line: Extract<QuoteLine, { kind: "custom" }>; t: Dictionary["quote"] };

/** The optional note under a request item; 16px text so iOS doesn't zoom (Design Doc 5). */
export function NoteField({ line, t }: Props) {
  const id = useId();
  return (
    <div className="col-span-full">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {t.noteLabel}
      </label>
      <textarea
        id={id}
        rows={2}
        maxLength={NOTE_MAX}
        value={line.note ?? ""}
        placeholder={t.notePlaceholders[requestKind(line)]}
        onChange={(e) => dispatchQuote({ type: "setNote", key: lineKey(line), note: e.target.value })}
        className="w-full rounded-md border border-line-strong bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-400 focus:border-green-700 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-green-700"
      />
    </div>
  );
}
