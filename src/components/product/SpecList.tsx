import type { SpecGroup } from "@/content/schema";
import { specHint, type SpecHints } from "@/content/glossary";

type Props = {
  groups: SpecGroup[];
  hints: SpecHints;
  /** Spread on English product data (label, value, title): `{ lang: "en", dir: "ltr" }` on Arabic pages. */
  data: { lang?: string; dir?: "ltr" };
};

/**
 * Specifications exactly as AIMS publishes them (verbatim values), with a plain-language hint in the page's
 * language under labels buyers may not know (review decision 3). A spec table on a white card (owner review,
 * 2 Dec 2026): label and value share a row, rows run in two columns from 1024px so a short list never stretches
 * across the page, and a phone stacks the label over its value. Long unbroken values wrap inside their cell so the
 * table never widens the page at 390px (CLAUDE.md 4: reflow).
 */
export function SpecList({ groups, hints, data }: Props) {
  return (
    <div className="pd-specs">
      {groups.map((g) => (
        <div key={g.title}>
          {groups.length > 1 && (
            <h3 className="pd-specs-group">
              <span {...data}>{g.title}</span>
            </h3>
          )}
          <dl>
            {g.rows.map((r) => {
              const hint = specHint(r.label, hints);
              return (
                <div key={r.label}>
                  <dt>
                    <span {...data}>{r.label}</span>
                    {hint && <span className="pd-specs-hint">{hint}</span>}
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
