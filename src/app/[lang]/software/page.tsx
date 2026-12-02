import type { Metadata } from "next";
import { fmt } from "@/i18n/format";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { isBuiltSoftware, RETIRED_SOFTWARE } from "@/lib/software";
import { softwareBySlug, softwareList } from "@/content/catalogue";
import { SoftwareEnquiryButton } from "@/components/software/SoftwareEnquiryButton";
import { SoftwareCard } from "@/components/software/SoftwareCard";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StepsBand } from "@/components/ui/StepsBand";
import { FaqSection } from "@/components/ui/FaqSection";
import { SoftwareRows } from "@/components/home/SoftwareRows";
import { platformRows } from "@/components/home/platformRows";
import { SoftwareFilter, SoftwareFilterView, type SoftwareFilterItem } from "@/components/software/SoftwareFilter";
import "@/components/catalogue/catalogue.css";
import "@/components/software/software.css";

export async function generateMetadata(): Promise<Metadata> {
  const { softwareCentre: c } = await getDictionary();
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: alternates(await getLocale(), "/software"),
  };
}

/** Built platforms first, in the order the navigation lists them (src/lib/nav.ts), then the rest. */
const ORDER = ["biotime-9-5", "biotimecloud", "zkbio-cvsecurity", "zkbio-cvaccess"];
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

/**
 * T6 Software Download Centre (Master Plan 12 #4, 14; Design Doc 10.1). Owner, 2 Dec 2026 (inner pages get the home
 * page's depth): a split hero with AIMS's BioTime Cloud picture on its white panel, the home page's software
 * spotlight for the four platforms with pages, every platform with type filters in the URL, the licence and setup
 * steps as the one dark band, questions, then the closing band. No file is published yet, so the action is an
 * installation quote, never a download (CLAUDE.md §1).
 */
export default async function SoftwareCentre() {
  const t = await getDictionary();
  const c = t.softwareCentre;
  const locale = await getLocale();
  const href = (path: string) => localePath(locale, path);
  const items: SoftwareFilterItem[] = [...softwareList().filter((s) => !RETIRED_SOFTWARE.includes(s.slug))]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((software) => ({
      slug: software.slug,
      types: software.types,
      card: (
        <SoftwareCard
          software={software}
          href={isBuiltSoftware(software.slug) ? href(`/software/${software.slug}`) : null}
          enquiry={
            !isBuiltSoftware(software.slug) && (
              <SoftwareEnquiryButton
                compact
                slug={software.slug}
                label={fmt(c.askPlatform, { name: software.name })}
                quoteHref={href("/quote")}
              />
            )
          }
          labels={{
            types: c.types,
            purpose: c.purpose[software.slug as keyof typeof c.purpose] ?? "",
            open: c.open.replace("{name}", software.name),
            external: t.common.externalSite,
          }}
        />
      ),
    }));
  const filter = {
    items,
    basePath: href("/software"),
    labels: { label: c.filterLabel, all: c.all, types: c.types, count: c.count, countOne: c.countOne },
  };
  const setup = t.softwarePage.setup;
  const heroImage = softwareBySlug("biotimecloud")?.image;
  return (
    <main id="main">
      <PageHero
        variant="split"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/software"), label: t.softwarePage.software },
        ]}
        title={c.title}
        lead={c.lead}
        primary={<SoftwareEnquiryButton slug="guidance" label={c.primary} quoteHref={href("/quote")} />}
        // The site's one intro pair (owner review, 2 Dec 2026): the guided enquiry, then a person.
        secondary={{ href: href("/contact"), label: t.common.talkFirst }}
        // AIMS's own picture of BioTime Cloud on its white panel (Design rules → Imagery: software on white cards).
        photo={heroImage ?? null}
        framed
      />
      <Section labelledBy="sw-spotlight-title" className="sw-spotlight">
        <SectionHeader
          id="sw-spotlight-title"
          kicker={t.nav.software}
          title={c.spotlightTitle}
          lead={t.home.software.lead}
        />
        <SoftwareRows rows={platformRows(t, locale)} />
      </Section>
      <Section labelledBy="sw-centre-list" className="sw-centre">
        <SectionHeader id="sw-centre-list" kicker={c.all} title={c.listHeading} />
        <Suspense fallback={<SoftwareFilterView {...filter} active={null} />}>
          <SoftwareFilter {...filter} />
        </Suspense>
      </Section>
      <StepsBand
        id="setup"
        titleId="sw-setup-title"
        kicker={t.common.kickers.setup}
        title={setup.heading}
        steps={setup.steps}
        reveal
      />
      <FaqSection id="sw-faq-title" title={setup.faqTitle} items={[...setup.faq, c.faqInstall]} />
      <ClosePanel
        id="sw-centre-close"
        heading={c.close.heading}
        body={c.close.body}
        action={<SoftwareEnquiryButton slug="guidance" label={c.primary} quoteHref={href("/quote")} />}
        secondary={{ href: href("/contact"), label: t.common.talkFirst }}
      />
    </main>
  );
}
