import { getDictionary } from "@/i18n/dictionaries";
import { StepsBand } from "@/components/ui/StepsBand";
import type { ProcessCopy } from "./types";

/**
 * T3 row 5: installation and support process with owners (Plan 14), as the home page's journey band: the page's
 * one dark band mid-page (owner, 2 Dec 2026: ground rhythm). No durations: AIMS publishes none.
 */
export async function SolutionProcess({ idPrefix, copy }: { idPrefix: string; copy: ProcessCopy }) {
  const { common } = await getDictionary();
  return (
    <StepsBand
      id={`${idPrefix}-process`}
      titleId={`${idPrefix}-process-title`}
      kicker={common.kickers.process}
      title={copy.heading}
      lead={copy.lead}
      steps={copy.steps}
      ownerLabel={copy.owner}
      reveal
    />
  );
}
