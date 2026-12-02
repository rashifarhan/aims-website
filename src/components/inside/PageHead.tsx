import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { getDictionary } from "@/i18n/dictionaries";

type HeadCopy = { crumbs: Crumb[]; title: string; lead: string };

/** The head's words: crumbs, the H1 and one line. The listing pages set them beside their own search field (every
 * other page opens on PageIntro). */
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
