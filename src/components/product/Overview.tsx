import { layoutOverview, type OverviewPart } from "@/content/overviewLayout";
import type { Block } from "@/content/schema";
import { headingCase } from "@/lib/headingCase";

type Data = { lang?: string; dir?: "ltr" };

/** A part's title as an h3 (the section's h2 is above); sentence case for imported capitals. */
function Title({ text }: { text: string | null }) {
  return text ? <h3 className="product-overview-title">{headingCase(text)}</h3> : null;
}

function Part({ part }: { part: OverviewPart }) {
  switch (part.kind) {
    case "lead":
      return (
        <div className="product-overview-lead">
          {part.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      );
    case "features": {
      // Heading order never skips: the items are h4 under a group title, h3 without one.
      const Item = part.title ? "h4" : "h3";
      return (
        <div>
          <Title text={part.title} />
          <ul className="product-feature-grid">
            {part.items.map((item, i) => (
              <li key={i} className="product-feature">
                <Item className="product-feature-title">{headingCase(item.title)}</Item>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "list":
      return (
        <div className="product-features">
          <Title text={part.title} />
          <ul className="product-checklist">
            {part.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      );
    case "prose":
      return (
        <div className="product-overview-prose">
          <Title text={part.title} />
          {part.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      );
  }
}

/**
 * AIMS's overview copy laid out as a product page (owner review, 2 Dec 2026): a lead, feature grids, checklists and
 * prose, from layoutOverview. Structured blocks only, never raw HTML. Some imported blocks run table cells together
 * into one very long word; they break anywhere rather than widen the page (CLAUDE.md 4: reflow at 320px).
 */
export function Overview({ blocks, data }: { blocks: Block[]; data: Data }) {
  return (
    <div className="product-overview-copy" {...data}>
      {layoutOverview(blocks).map((part, i) => (
        <Part key={i} part={part} />
      ))}
    </div>
  );
}
