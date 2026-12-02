import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { ArrowIcon } from "@/components/icons";
import { FaqSection } from "@/components/ui/FaqSection";

/** The hub's questions in the one FAQ layout (ui/FaqSection), with its own next step under the intro. */
export async function SolutionFaq() {
  const t = await getDictionary();
  const faq = t.solutionsHub.faq;
  return (
    <FaqSection
      id="solution-faq-title"
      title={faq.title}
      lead={faq.lead}
      items={faq.items}
      action={
        <Link href={localePath(await getLocale(), "/quote")} className="flood-link ui-faq-action">
          {faq.action}
          <ArrowIcon width="16" height="16" className="rtl:-scale-x-100" />
        </Link>
      }
    />
  );
}
