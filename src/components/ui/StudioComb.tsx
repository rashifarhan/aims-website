import { combGroups, honeycomb, seedFrom } from "@/lib/honeycomb";
import "./studio.css";

/**
 * The still honeycomb in one corner of a section (owner, 3 Dec 2026: "should not be prominent... randomly
 * distributed"; CLAUDE.md → Design rules → Palette). A fixed patch drawn 1:1 in the corner, so cells keep their size
 * at every width and nothing is measured on the client; `studio.css` fades the layer out inside its section with a
 * radial mask, away from headings, text, buttons and photographs. Static and decorative.
 */
export type CombPlace = "hero" | "top-end" | "bottom-start" | "close";

type Patch = { width: number; height: number; anchorX: number; anchorY: number; reach: number; dark?: boolean };

// Patches are drawn for the end side (top-end) or the start side (bottom-start) in LTR; RTL mirrors the layer.
const PATCHES: Record<CombPlace, Patch> = {
  hero: { width: 760, height: 520, anchorX: 730, anchorY: 40, reach: 430 },
  "top-end": { width: 600, height: 520, anchorX: 590, anchorY: 40, reach: 330 },
  "bottom-start": { width: 560, height: 440, anchorX: 10, anchorY: 250, reach: 300 },
  close: { width: 700, height: 520, anchorX: 680, anchorY: 20, reach: 420, dark: true },
};

const TINT_CLASS = { none: undefined, lime: "comb-lime", white: "comb-white" } as const;

/**
 * `tight` keeps a hero's comb in the strip above its title (studio.css), for a title long enough to run toward the
 * corner; phones and tablets always take the strip.
 */
export function StudioComb({ place, seed, tight = false }: { place: CombPlace; seed: string; tight?: boolean }) {
  const patch = PATCHES[place];
  const groups = combGroups(honeycomb({ ...patch, seed: seedFrom(`${place}:${seed}`) }));
  return (
    <div className="studio-comb" data-place={place} data-tight={tight || undefined} aria-hidden="true">
      <svg width={patch.width} height={patch.height} viewBox={`0 0 ${patch.width} ${patch.height}`} focusable="false">
        {groups.map((g) => (
          <path key={`${g.alpha}-${g.tint}`} d={g.d} className={TINT_CLASS[g.tint]} strokeOpacity={g.alpha} />
        ))}
      </svg>
    </div>
  );
}
