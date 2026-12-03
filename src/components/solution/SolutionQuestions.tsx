import type { FaqCopy } from "./types";
import { FaqSection } from "@/components/ui/FaqSection";
import { getDictionary } from "@/i18n/dictionaries";
import type { SolutionSlug } from "@/lib/nav";
import { pageMessage } from "@/lib/whatsappMessage";

/**
 * T3 row 7: the page's questions in the one FAQ section (ui/FaqSection: heading, a line and the contact card beside
 * the accordion). Pages without a software row end on one more paper section, so they may pass `band`.
 */
export async function SolutionQuestions({
  idPrefix,
  solution,
  copy,
  ground = "paper",
}: {
  idPrefix: string;
  /** The solution this page is about: its name opens the WhatsApp chat; a location page has none. */
  solution?: SolutionSlug;
  copy: FaqCopy;
  ground?: "paper" | "band";
}) {
  const t = await getDictionary();
  return (
    <FaqSection
      id={`${idPrefix}-faq-title`}
      title={copy.heading}
      lead={copy.lead}
      kicker={copy.kicker}
      items={copy.items}
      ground={ground}
      whatsappMessage={pageMessage(t.common.whatsappAbout, solution && t.solutions[solution].name)}
    />
  );
}
