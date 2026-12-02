import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { DescribeItem } from "./DescribeItem";

/**
 * An empty list with no installation or export preset: browsing is the main way forward, describing an
 * unlisted item the second (Design Doc 11, empty state). A preset need skips this and opens the form.
 */
export function EmptyQuote({ t, productsHref }: { t: Dictionary["quote"]; productsHref: string }) {
  return (
    <div className="ui-panel mt-8">
      <p className="text-lg font-semibold text-ink">{t.empty}</p>
      <Link href={productsHref} className="home-button mt-4">
        {t.browse}
        <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
      </Link>
      <div className="mt-6 border-t border-line pt-2">
        <DescribeItem t={t} productsHref={productsHref} />
      </div>
    </div>
  );
}
