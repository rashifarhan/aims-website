import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { softwareBySlug } from "@/content/catalogue";
import type { BuiltSoftware } from "@/lib/software";
import type { SoftwareRow } from "./SoftwareRows";

/** The four platforms with built pages, with where each runs and what it does (home and the software hub). */
const PLATFORMS = [
  { slug: "biotime-9-5", runs: "runsAttendance", purpose: "purposeAttendance" },
  { slug: "biotimecloud", runs: "runsCloud", purpose: "purposeCloud" },
  { slug: "zkbio-cvsecurity", runs: "runsBrowser", purpose: "purposeCvsecurity" },
  { slug: "zkbio-cvaccess", runs: "runsBrowser", purpose: "purposeCvaccess" },
] as const satisfies readonly { slug: BuiltSoftware; runs: string; purpose: string }[];

export function platformRows(t: Dictionary, locale: Locale): SoftwareRow[] {
  const s = t.home.software;
  return PLATFORMS.flatMap(({ slug, runs, purpose }) => {
    const software = softwareBySlug(slug);
    return software
      ? [
          {
            slug,
            name: software.name,
            image: software.image,
            runs: s[runs],
            purpose: s[purpose],
            href: localePath(locale, `/software/${slug}`),
          },
        ]
      : [];
  });
}
