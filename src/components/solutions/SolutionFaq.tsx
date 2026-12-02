import { getDictionary } from "@/i18n/dictionaries";
import { FaqSection } from "@/components/ui/FaqSection";

/** The hub's questions before choosing, in the one FAQ section (ui/FaqSection). */
export async function SolutionFaq() {
  const faq = (await getDictionary()).solutionsHub.faq;
  return <FaqSection id="solution-faq-title" title={faq.title} lead={faq.lead} items={faq.items} />;
}
