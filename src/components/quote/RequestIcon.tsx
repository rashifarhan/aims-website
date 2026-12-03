import { NotePencilIcon, SoftwareIcon, ToolIcon } from "@/components/icons";
import type { RequestKind } from "@/lib/quote/store";

/**
 * The picture slot of a request line (owner, 3 Dec 2026: "it should feel like something we added"): a request has
 * no photograph, so the slot shows what kind of request it is, in the site's line-icon style on the ground colour.
 * Software and licences get the software window, a site to install gets the tool, a described or export item the
 * pencil on a note.
 */
export function RequestIcon({ kind }: { kind: RequestKind }) {
  const Icon = kind === "software" ? SoftwareIcon : kind === "install" ? ToolIcon : NotePencilIcon;
  return (
    <div className="grid size-14 place-items-center rounded-sm border border-line bg-paper-3 text-green-700">
      <Icon width={26} height={26} />
    </div>
  );
}
