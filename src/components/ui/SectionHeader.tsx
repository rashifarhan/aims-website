import type { ReactNode } from "react";

/**
 * The one section header (design-taste-frontend one system; Design Doc 5): an optional kicker, an h2 on the shared
 * heading token, an optional lead and an optional link at the end of the row (ui/sections.css .section-heading). The
 * kicker is the home page's mono eyebrow with its dashed lead-in (inside.css .in-eyebrow), so every section on every
 * page opens like home's (owner, 2 Dec 2026: one section-heading system).
 * Night grounds recolour the title from their own section class. A plain-text title is marked for the GSAP reveal
 * (motion/HeadingReveal.tsx): its words rise out of masked lines as it scrolls into view.
 */
export function SectionHeader({
  id,
  kicker,
  title,
  lead,
  link,
}: {
  id: string;
  kicker?: string;
  title: ReactNode;
  lead?: ReactNode;
  link?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        {kicker && <p className="in-eyebrow section-kicker">{kicker}</p>}
        <h2 id={id} className="section-title" data-heading-reveal={typeof title === "string" || undefined}>
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {link}
    </div>
  );
}
