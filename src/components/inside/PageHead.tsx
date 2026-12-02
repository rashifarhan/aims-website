import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { IntroActions, type IntroAction } from "@/components/page-intro/IntroActions";
import { getDictionary } from "@/i18n/dictionaries";

type HeadCopy = { crumbs: Crumb[]; title: string; lead: string };

/** The head's words: crumbs, the H1 and one line. The listing pages set them beside their own search field. */
export async function PageHeadCopy({ crumbs, title, lead }: HeadCopy) {
  const t = await getDictionary();
  return (
    <div className="page-head-copy">
      <Breadcrumbs items={crumbs} label={t.common.breadcrumb} />
      <h1>{title}</h1>
      <p>{lead}</p>
    </div>
  );
}

/**
 * The short head of a page whose job is choosing (Solutions, Software; the product listings build theirs around the
 * search): crumbs, the H1 and one line on the page's cream (owner, 2 Dec 2026: one page ground), then the choices
 * themselves on the first screen. No stage and no dive on these pages (client decision, 28 Nov 2026): a visitor who
 * came to pick should not have to get past a showpiece. Its actions are the one intro pair under the lead
 * (IntroActions; owner review, 2 Dec 2026), never pushed to the end side.
 */
export async function PageHead({
  primary,
  secondary,
  ...copy
}: HeadCopy & { primary?: IntroAction; secondary?: IntroAction }) {
  return (
    <div className="page-head in-paper">
      <div className="wrap page-head-inner">
        <PageHeadCopy {...copy} />
        <IntroActions primary={primary} secondary={secondary} />
      </div>
    </div>
  );
}
