import { StagePill } from "@/components/inside/StagePill";
import type { Dictionary } from "@/i18n/dictionaries";
import { DescribeItem } from "./DescribeItem";

/**
 * An empty list with no installation or export preset: browsing is the main way forward, describing an
 * unlisted item the second (Design Doc 11, empty state). A preset need skips this and opens the form.
 */
export function EmptyQuote({ t, productsHref }: { t: Dictionary["quote"]; productsHref: string }) {
  return (
    // `in-light`: the page ground takes the light ground's pill (inside.css), the one primary of every page. No white
    // card: it only wraps text and a button (CLAUDE.md, white cards).
    <div className="in-light mt-8">
      <p className="text-lg font-semibold text-ink">{t.empty}</p>
      <StagePill href={productsHref} className="mt-4">
        {t.browse}
      </StagePill>
      <div className="mt-6 border-t border-line pt-2">
        <DescribeItem t={t} productsHref={productsHref} />
      </div>
    </div>
  );
}
