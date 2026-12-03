import "./studio.css";

/**
 * The lit studio's still lights (owner, 3 Dec 2026; CLAUDE.md → Design rules → Palette): soft glows on the one
 * continuous ground, white from above in the hero, a faint lime warmth in one far corner and a faint green on the
 * other side. They are free layers behind the section's content that may cross its edges, never a section
 * background, so no colour step ever shows between two light sections. Positions live in `studio.css` per preset;
 * `auto` lets the section's place on the page pick one, so neighbours never share a light and pages place none by hand.
 */
export type GlowPreset = "hero" | "start" | "wide" | "end" | "low" | "auto";

export function StudioGlow({ preset = "auto" }: { preset?: GlowPreset }) {
  return (
    <span className="studio-light" data-glow={preset} aria-hidden="true">
      <span className="studio-glow" />
      <span className="studio-glow" />
      <span className="studio-glow" />
    </span>
  );
}
