import type { FloodTone } from "@/components/families/FloodSection";
import { FloodHead } from "@/components/families/FloodHead";
import { FloodSection } from "@/components/families/FloodSection";
import "@/components/home/journey-band.css";

/** `owner` says who does the step ("You", "AIMS engineer"), read after `ownerLabel` by screen readers. */
export type BandStep = { title: string; body: string; owner?: string };

/**
 * The home page's journey band (HomeJourney): numbered steps under one heading on a family ground, the page's one
 * dark band mid-page (owner, 2 Dec 2026: ground rhythm). `reveal` lets the steps rise as they enter (ui/reveal.css),
 * as every inner section's blocks do; the heading rises through the shared GSAP reveal.
 */
export function StepsBand({
  id,
  titleId,
  kicker,
  title,
  lead,
  link,
  steps,
  tone = "time",
  reveal = false,
  ownerLabel,
}: {
  id: string;
  titleId: string;
  kicker: string;
  title: string;
  lead?: string;
  link?: { href: string; label: string };
  steps: readonly BandStep[];
  tone?: Exclude<FloodTone, "studio">;
  reveal?: boolean;
  ownerLabel?: string;
}) {
  return (
    <FloodSection id={id} tone={tone} labelledBy={titleId} className="steps-band">
      <FloodHead id={titleId} kicker={kicker} title={title} lead={lead} link={link} />
      <ol className={reveal ? "hj-steps reveal" : "hj-steps"} data-count={steps.length}>
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="hj-number" dir="ltr" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {s.owner && (
              <p className="hj-owner">
                {ownerLabel && <span className="sr-only">{ownerLabel}: </span>}
                {s.owner}
              </p>
            )}
          </li>
        ))}
      </ol>
    </FloodSection>
  );
}
