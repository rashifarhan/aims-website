import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { RangeTiles } from "@/components/inside/RangeTiles";
import { familyTiles } from "@/components/inside/familyTiles";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";

/** The four kinds of product the story names, in its order (attendance, access, entrance, locks). */
const NAMED = ["time-attendance", "access-control", "entrance-control", "door-locks"];

/**
 * Who AIMS is (Master Plan 12 #7: "About AIMS, not ZKTeco"; Design Doc 10.1: story). The story restates only what
 * AIMS publishes (distributor and installer across the UAE, its sales and after-sales team, its three offices); no
 * founding year until AIMS confirms one (Design Doc 3.1). Round 4 (owner, 2 Dec 2026: product-led imagery): the
 * products the story names stand beside it as home's family tiles with their real counts; the fact sheet moved to
 * the hero's ticket.
 */
export async function AboutStory() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.about;
  const tiles = familyTiles(t, locale).filter((tile) => NAMED.includes(tile.key));
  return (
    <Section labelledBy="about-story-title" className="co-story">
      <div>
        <SectionHeader id="about-story-title" kicker={c.storyKicker} title={c.storyHeading} />
        {c.story.map((paragraph) => (
          <p key={paragraph} className="co-story-text">
            {paragraph}
          </p>
        ))}
      </div>
      <div className="co-story-range">
        <RangeTiles tiles={tiles} label={t.home.inside.familiesLabel} />
      </div>
    </Section>
  );
}
