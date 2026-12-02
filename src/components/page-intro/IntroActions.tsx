import Link from "next/link";
import { isValidElement, type ReactElement } from "react";
import { StagePill } from "@/components/inside/StagePill";
import "@/components/inside/inside.css";
import "./page-intro.css";

export type IntroAction = { href: string; label: string };

/** A link with a query string is not prefetched: such links loop through the locale rewrite (lib/prefetchSafe.ts). */
const noPrefetch = (href: string) => (href.includes("?") ? false : undefined);

/**
 * The one action pair of every inner first screen (owner review, 2 Dec 2026: one pattern everywhere), the home hero's:
 * the primary pill with its arrow circle and the outline pill, right under the lead on the start side, stacked on a
 * phone. At most two actions, one primary. The primary may be a ready element when it does more than navigate.
 */
export function IntroActions({
  primary,
  secondary,
}: {
  primary?: IntroAction | ReactElement;
  secondary?: IntroAction;
}) {
  if (!primary && !secondary) return null;
  return (
    <div className="pi-actions">
      {primary &&
        (isValidElement(primary) ? (
          primary
        ) : (
          <StagePill href={primary.href} prefetch={noPrefetch(primary.href)}>
            {primary.label}
          </StagePill>
        ))}
      {secondary && (
        <Link href={secondary.href} className="in-link" prefetch={noPrefetch(secondary.href)}>
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
