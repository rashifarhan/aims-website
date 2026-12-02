import type { FaqCopy } from "./types";
import { FaqSection } from "@/components/ui/FaqSection";

/**
 * T3 row 7: the page's questions in the one FAQ section (ui/FaqSection: heading, a line and the contact card beside
 * the accordion). Pages without a software row end on one more paper section, so they may pass `band`.
 */
export function SolutionQuestions({
  idPrefix,
  copy,
  ground = "paper",
}: {
  idPrefix: string;
  copy: FaqCopy;
  ground?: "paper" | "band";
}) {
  return (
    <FaqSection
      id={`${idPrefix}-faq-title`}
      title={copy.heading}
      lead={copy.lead}
      kicker={copy.kicker}
      items={copy.items}
      ground={ground}
    />
  );
}
