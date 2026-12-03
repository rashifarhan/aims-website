import type { ReactNode } from "react";
import { StudioComb, type CombPlace } from "./StudioComb";
import { StudioGlow, type GlowPreset } from "./StudioGlow";
import "./d3-sections.css";

/**
 * The one section box (design-taste-frontend one system; CLAUDE.md §2 "one section per screen"). The <section> is
 * the ground (paper, band with hairlines, or night green) and holds one in-flow `.wrap`, the content line every
 * section shares (layout-v4.md 2, SR-6). Its height is its content plus the shared rhythm (README Decisions: no
 * forced screen heights). `className` stays on the
 * <section>, so a dealt moment's CSS keyed to [data-played] keeps working (`moment` sets data-moment for
 * MomentTrigger). A light section paints no ground of its own: it sits on the page's one studio ground under its still
 * lights (`glow`), with the honeycomb in one corner where a page asks for it (`comb`; owner, 3 Dec 2026).
 */
export function Section({
  ground = "paper",
  id,
  labelledBy,
  className,
  moment = false,
  glow = "auto",
  comb,
  children,
}: {
  ground?: "paper" | "band" | "night";
  id?: string;
  /** The id of the section's heading; a section without a visible heading needs none. */
  labelledBy?: string;
  className?: string;
  moment?: boolean;
  /** The light section's glow preset; `auto` picks one by the section's place. Night sections take none. */
  glow?: GlowPreset | false;
  /** One honeycomb corner, on at most one or two sections a page. */
  comb?: CombPlace;
  children: ReactNode;
}) {
  // Every section's blocks rise and fade in as they scroll into view (ui/reveal.css; client decision, 24 Nov 2026).
  const classes = ["section", "section-reveal", `section-${ground}`, className ?? ""];
  return (
    <section
      id={id}
      className={classes.filter(Boolean).join(" ")}
      aria-labelledby={labelledBy}
      data-moment={moment || undefined}
    >
      {ground !== "night" && glow && <StudioGlow preset={glow} />}
      {comb && <StudioComb place={comb} seed={labelledBy ?? id ?? comb} />}
      <div className="wrap">{children}</div>
    </section>
  );
}
