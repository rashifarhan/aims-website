import { CheckIcon } from "@/components/icons";
import type { Block } from "@/content/schema";

/**
 * AIMS's overview copy as structured blocks (never raw HTML), in AIMS's order. Feature bullets are a checklist that
 * spans the section, two columns from 1024px (owner review, 2 Dec 2026); headings and paragraphs keep a readable
 * measure. Headings start at h3 under the section h2. Some imported blocks run table cells together into one very
 * long word; they break anywhere rather than widen the page (CLAUDE.md 4: reflow at 320px).
 */
export function Overview({ blocks, data }: { blocks: Block[]; data: { lang?: string; dir?: "ltr" } }) {
  return (
    <div className="min-w-0 space-y-5 text-base leading-relaxed wrap-anywhere text-ink-700" {...data}>
      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <ul key={i} className="grid gap-x-10 gap-y-3 lg:grid-cols-2">
            {b.items.map((item, j) => (
              <li key={j} className="flex items-start gap-3">
                <CheckIcon width={20} height={20} className="mt-0.5 flex-none text-green-700" />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        ) : b.type === "h" ? (
          <h3 key={i} className="max-w-[70ch] pt-2 text-home-subtitle font-card text-ink">
            {b.text}
          </h3>
        ) : (
          <p key={i} className="max-w-[70ch]">
            {b.text}
          </p>
        ),
      )}
    </div>
  );
}
