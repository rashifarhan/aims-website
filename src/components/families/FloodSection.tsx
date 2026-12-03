import type { CSSProperties, ReactNode } from "react";
import { StudioComb, type CombPlace } from "@/components/ui/StudioComb";
import { StudioGlow, type GlowPreset } from "@/components/ui/StudioGlow";
import "./flood.css";

export type FloodTone = "studio" | "access" | "time" | "entry" | "locks" | "parts" | "pos";

/**
 * A reading section of direction 3 (CLAUDE.md → Design rules → Layout): on the page's one studio ground (no
 * background of its own, under its still lights and an optional honeycomb corner; owner, 3 Dec 2026) or full bleed
 * on a family's ground, content in the one `wrap`. On a ground, `flood` turns the primary button white.
 */
export function FloodSection({
  id,
  tone,
  labelledBy,
  className = "",
  glow = "auto",
  comb,
  children,
}: {
  id: string;
  tone: FloodTone;
  labelledBy: string;
  className?: string;
  glow?: GlowPreset | false;
  comb?: CombPlace;
  children: ReactNode;
}) {
  const studio = tone === "studio";
  const ground = studio ? undefined : ({ "--ground": `var(--color-ground-${tone})` } as CSSProperties);
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`flood-section ${studio ? "flood-studio" : "flood flood-ground"} ${className}`}
      style={ground}
    >
      {studio && glow && <StudioGlow preset={glow} />}
      {studio && comb && <StudioComb place={comb} seed={id} />}
      <div className="wrap">{children}</div>
    </section>
  );
}
