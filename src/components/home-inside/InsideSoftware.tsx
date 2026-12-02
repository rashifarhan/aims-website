import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { StagePill } from "@/components/inside/StagePill";
import { SoftwareScreen } from "./SoftwareScreen";

/**
 * Software (direction 2, paper): the four packages AIMS leads with, listed on a terminal's screen, each opening its
 * software page. Names from the catalogue, purposes from AIMS's own copy; the count is the software centre's.
 */
export async function InsideSoftware() {
  const t = await getDictionary();
  const locale = await getLocale();
  const s = t.home.software;
  const rows = [
    { slug: "biotime-9-5", purpose: s.purposeAttendance, runs: s.runsAttendance },
    { slug: "biotimecloud", purpose: s.purposeCloud, runs: s.runsCloud },
    { slug: "zkbio-cvsecurity", purpose: s.purposeCvsecurity, runs: s.runsBrowser },
    { slug: "zkbio-cvaccess", purpose: s.purposeCvaccess, runs: s.runsBrowser },
  ];
  return (
    <section id="software" className="in-paper in-section hs" aria-labelledby="software-title">
      <div className="hs-grid">
        <div data-reveal>
          <p className="in-eyebrow">{t.nav.software}</p>
          <h2 id="software-title" className="in-h2">
            {s.heading}
          </h2>
          <p className="in-lead">{s.lead}</p>
          <p className="hs-action">
            <StagePill href={localePath(locale, "/software")}>{s.centre}</StagePill>
          </p>
        </div>
        <SoftwareScreen rows={rows} />
      </div>
    </section>
  );
}
