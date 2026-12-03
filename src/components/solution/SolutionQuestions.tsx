import { getDictionary } from "@/i18n/dictionaries";
import { FaqSection } from "@/components/ui/FaqSection";
import type { FamilySlug } from "@/content/taxonomy";
import type { FaqCopy } from "./types";

/**
 * T3 row 7: the page's questions in the one FAQ layout (ui/FaqSection): heading, a one-line intro and the
 * "Still have a question?" card beside the accordion. Also used by the locations pages.
 */
export async function SolutionQuestions({
  idPrefix,
  copy,
  ground = "paper",
  family,
}: {
  idPrefix: string;
  copy: FaqCopy & { lead?: string };
  ground?: "paper" | "band";
  /** A solution page names its family, so the help links open WhatsApp about it. */
  family?: FamilySlug;
}) {
  const { common, families } = await getDictionary();
  return (
    <FaqSection
      id={`${idPrefix}-faq-title`}
      title={copy.heading}
      lead={copy.lead ?? common.faqIntro}
      items={copy.items}
      ground={ground}
      topic={family && families[family].name}
    />
  );
}
