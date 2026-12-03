import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { getDictionary } from "@/i18n/dictionaries";
import type { OptionItem, SectionCopy } from "./types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";

/**
 * T3 row 3: an option guide ("Choose your method"); each card opens a filtered listing (Plan 14). The card
 * is the shared linked card (resting shadow, lift, press: DESIGN.md Plinth rule) and its icon sits beside
 * the heading, not in a tile above it (impeccable: icon-tile feature cards are the generic shape).
 */
export async function SolutionOptions({
  idPrefix,
  copy,
  items,
}: {
  idPrefix: string;
  copy: SectionCopy;
  items: readonly OptionItem[];
}) {
  const { common } = await getDictionary();
  return (
    <Section labelledBy={`${idPrefix}-methods-title`} comb="bottom-start">
      <SectionHeader
        id={`${idPrefix}-methods-title`}
        kicker={common.kickers.choose}
        title={copy.heading}
        lead={copy.lead}
      />
      <ul className="method-grid">
        {items.map((item) => (
          <li key={item.key}>
            <Link href={item.href} className="method-card ui-card ui-card-interactive">
              <div className="method-head">
                <span className="method-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 32 32"
                    width="28"
                    height="28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={item.icon} />
                  </svg>
                </span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.body}</p>
              <span className="method-count">
                <span className="tabular-nums">{item.count}</span>
                <ArrowIcon width="16" height="16" className="home-action-arrow" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
