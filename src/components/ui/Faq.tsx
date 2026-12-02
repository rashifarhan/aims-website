import type { ReactNode } from "react";

type Item = { q: string; a: ReactNode };

/**
 * The one FAQ on the site (design-taste-frontend one system; Design Doc 9): native disclosures, so answers stay in
 * the DOM for search and work by keyboard without ARIA (CLAUDE.md §4). A string answer is a paragraph; structured
 * answers (support's published blocks) arrive as nodes. Large rows on one white card, each with a +/− sign that
 * turns as it opens (owner, 2 Dec 2026). With `intro`, the heading column stands beside the list on desktop
 * (ui/FaqSection adds the "Still have a question?" card to it). The styles live in ui/sections.css.
 */
export function Faq({
  items,
  intro,
  lang,
  dir,
}: {
  items: readonly Item[];
  intro?: ReactNode;
  /** Support's answers are AIMS's published English, kept LTR on /ar (CLAUDE.md §7). */
  lang?: string;
  dir?: "ltr" | "rtl";
}) {
  const list = (
    <div className="ui-faq" lang={lang} dir={dir}>
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            <span className="ui-faq-q">{item.q}</span>
            <span className="ui-faq-sign" aria-hidden="true" />
          </summary>
          <div className="ui-faq-answer">{typeof item.a === "string" ? <p>{item.a}</p> : item.a}</div>
        </details>
      ))}
    </div>
  );
  if (!intro) return list;
  return (
    <div className="ui-faq-split">
      <div className="ui-faq-intro">{intro}</div>
      {list}
    </div>
  );
}
