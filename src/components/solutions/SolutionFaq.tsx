import { getDictionary } from "@/i18n/dictionaries";
import { FaqSection } from "@/components/ui/FaqSection";

/**
 * The hub's questions in the one FAQ layout (ui/FaqSection). No link under the intro (owner, 3 Dec 2026): the help pair
 * under the questions is the section's one set of actions.
 */
export async function SolutionFaq() {
  const t = await getDictionary();
  const faq = t.solutionsHub.faq;
  return <FaqSection id="solution-faq-title" title={faq.title} lead={faq.lead} items={faq.items} />;
}
