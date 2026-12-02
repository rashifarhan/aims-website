import type { ReactNode } from "react";
import "@/components/families/flood.css";

/**
 * The one section header (owner, 2 Dec 2026: one section-heading system, the home page's): a kicker naming what the
 * section is about, the h2 on the home page's display size, an optional lead and an optional link at the end of the
 * row (ui/d3-sections.css). Night grounds recolour the title from their own section class. A plain-text title is
 * marked for the GSAP reveal (motion/HeadingReveal.tsx): its words rise out of masked lines as it scrolls into view.
 */
export function SectionHeader({
  id,
  kicker,
  title,
  lead,
  link,
}: {
  id: string;
  /** The home page's kicker (families/FloodHead): a short label with its dot, above the title. */
  kicker?: string;
  title: ReactNode;
  lead?: ReactNode;
  link?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        {kicker && <p className="flood-kicker section-kicker">{kicker}</p>}
        <h2 id={id} className="section-title" data-heading-reveal={typeof title === "string" || undefined}>
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {link}
    </div>
  );
}
