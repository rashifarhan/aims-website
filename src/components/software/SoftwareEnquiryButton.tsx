import Link from "next/link";
import { PillArrow } from "@/components/inside/StagePill";

type Props = { slug: string; label: string; quoteHref: string; compact?: boolean };

/**
 * A real link to the quote that names the platform (/quote?software=<slug>); the quote page adds the line. It works
 * without JavaScript and can be opened in a new tab or shared. No prefetch: query-string links loop through the
 * locale rewrite when prefetched (lib/prefetchSafe.ts).
 */
export function SoftwareEnquiryButton({ slug, label, quoteHref, compact }: Props) {
  return (
    <Link
      href={`${quoteHref}?software=${encodeURIComponent(slug)}`}
      prefetch={false}
      // Full size it is the one primary pill with its arrow circle (owner review, 2 Dec 2026: one pair everywhere).
      className={compact ? "home-text-link relative z-1 mt-3 min-h-11 self-start" : "in-pill"}
    >
      {label}
      {!compact && <PillArrow />}
    </Link>
  );
}
