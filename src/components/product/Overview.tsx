import { CheckIcon } from "@/components/icons";
import { layoutOverview, type OverviewPart } from "@/content/overviewLayout";
import type { Block } from "@/content/schema";
import { headingCase } from "@/lib/headingCase";

type Data = { lang?: string; dir?: "ltr" };

/**
 * AIMS's overview copy as structured blocks (never raw HTML), laid out by its shape (owner review, 2 Dec 2026: a
 * stack of big headings over single sentences read as unprofessional): the opening as a lead, headings that carry
 * one sentence as a feature grid, lists as a checklist on a white card, the rest as titled prose at a readable
 * measure. Headings start at h3 under the section h2, h4 inside a titled grid, and read in sentence case when
 * imported in capitals. Some imported blocks run table cells together into one very long word; they break anywhere
 * rather than widen the page (CLAUDE.md 4: reflow at 320px).
 */
export function Overview({ blocks, data }: { blocks: Block[]; data: Data }) {
  return (
    <div className="pd-ov min-w-0 wrap-anywhere" {...data}>
      {layoutOverview(blocks).map((part, i) => (
        <Part key={i} part={part} />
      ))}
    </div>
  );
}

function Part({ part }: { part: OverviewPart }) {
  switch (part.kind) {
    case "lead":
      return (
        <div className="pd-ov-lead">
          {part.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      );
    case "features": {
      const Item = part.title ? "h4" : "h3";
      return (
        <div>
          {part.title && <h3 className="pd-ov-title">{headingCase(part.title)}</h3>}
          <ul className="pd-ov-features">
            {part.items.map((item, i) => (
              <li key={i}>
                <span className="pd-ov-tick" aria-hidden="true">
                  <CheckIcon width={14} height={14} />
                </span>
                <Item className="pd-ov-feature">{headingCase(item.title)}</Item>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "list":
      return (
        <div>
          {part.title && <h3 className="pd-ov-title">{headingCase(part.title)}</h3>}
          <ul className="pd-ov-checks">
            {part.items.map((item, i) => (
              <li key={i}>
                <CheckIcon width={18} height={18} className="pd-ov-check" />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "prose":
      return (
        <div className="pd-ov-prose">
          {part.title && <h3 className="pd-ov-title">{headingCase(part.title)}</h3>}
          {part.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      );
  }
}
