import type { SpecGroup } from "@/content/schema";
import { specHint, type SpecHints } from "@/content/glossary";

type Props = {
  groups: SpecGroup[];
  hints: SpecHints;
  /** Spread on English product data (label, value, title): `{ lang: "en", dir: "ltr" }` on Arabic pages. */
  data: { lang?: string; dir?: "ltr" };
};

/**
 * Specifications exactly as AIMS publishes them (verbatim values) as one white spec table, with a plain-language
 * hint in the page's language under labels buyers may not know (review decision 3). Each row puts the label on the
 * start side and the value on the end side; rows flow in two columns from 1024px so a short list does not run the
 * full width (owner review, 2 Dec 2026), and stack label over value on a phone. Long unbroken values wrap inside
 * their cell so the table never widens the page at 390px (CLAUDE.md 4: reflow).
 */
export function SpecList({ groups, hints, data }: Props) {
  return (
    <div className="spec-card">
      {groups.map((g) => (
        <div key={g.title}>
          {groups.length > 1 && (
            <h3 className="spec-group-title">
              <span {...data}>{g.title}</span>
            </h3>
          )}
          <dl className="spec-rows">
            {g.rows.map((r) => {
              const hint = specHint(r.label, hints);
              return (
                <div key={r.label} className="spec-row">
                  <dt>
                    <span {...data}>{r.label}</span>
                    {hint && <span className="spec-hint">{hint}</span>}
                  </dt>
                  {/* An inline isolate keeps "3000 Templates" in order on Arabic pages (G4). */}
                  <dd>
                    <span {...data}>{r.value}</span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ))}
    </div>
  );
}
