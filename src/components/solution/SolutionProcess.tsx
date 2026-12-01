import type { ReactNode } from "react";
import type { ProcessCopy } from "./types";
import { ChatIcon, DocumentIcon, HeadsetIcon, SlidersIcon, ToolIcon } from "@/components/icons";
import { getDictionary } from "@/i18n/dictionaries";
import { JourneySteps } from "@/components/ui/JourneySteps";
import { Section } from "@/components/ui/Section";

/** Brief, plan and quote, installation, setup, support: the five steps every solution page shares. */
const ICONS: readonly ReactNode[] = [
  <ChatIcon key="brief" />,
  <DocumentIcon key="quote" />,
  <ToolIcon key="install" />,
  <SlidersIcon key="setup" />,
  <HeadsetIcon key="support" />,
];

/**
 * T3 row 5: installation and support process with owners (Plan 14), in the one process design (ui/JourneySteps).
 * No durations: AIMS hasn't published any.
 */
export async function SolutionProcess({ idPrefix, copy }: { idPrefix: string; copy: ProcessCopy }) {
  const { common } = await getDictionary();
  return (
    <Section labelledBy={`${idPrefix}-process-title`}>
      <JourneySteps
        heading={{ id: `${idPrefix}-process-title`, title: copy.heading, lead: copy.lead }}
        done={common.journeyDone}
        ownerLabel={copy.owner}
        steps={copy.steps.map((step, i) => ({ ...step, icon: ICONS[i] }))}
      />
    </Section>
  );
}
