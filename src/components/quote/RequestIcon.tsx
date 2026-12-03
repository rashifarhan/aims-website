import { PencilNoteIcon, SoftwareIcon, ToolIcon } from "@/components/icons";
import type { RequestKind } from "@/lib/quote/store";

const ICONS = { software: SoftwareIcon, install: ToolIcon, described: PencilNoteIcon } as const;

/**
 * The picture slot of a request item (software help, an installation, a described item). It has no
 * product photograph, so a kind icon on the page ground stands in, in the same square as a photo
 * (owner, 3 Dec 2026: an empty white square "doesn't mean anything").
 */
export function RequestIcon({ kind }: { kind: RequestKind }) {
  const Icon = ICONS[kind];
  return (
    <div className="grid size-14 place-items-center rounded-sm border border-line bg-page text-green-700">
      <Icon width={26} height={26} />
    </div>
  );
}
