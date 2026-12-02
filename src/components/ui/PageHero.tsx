import { isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { StagePill } from "@/components/inside/StagePill";
import { HeroScene, type SceneName } from "./HeroScene";
import { HeroSignature } from "./HeroSignature";
import { Magnetic } from "./Magnetic";
import { getDictionary } from "@/i18n/dictionaries";
import "@/components/motion/entrance.css";
import "@/components/inside/inside.css";

type Action = { href: string; label: string };
type Photo = { src: string; alt: string; width: number; height: number };

type Props = {
  /** `split`: copy beside AIMS's own photograph, holding the first screen alone on desktop. `compact`: no photo. */
  variant: "split" | "compact";
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  /** AIMS's English title on an Arabic page keeps lang="en" (CLAUDE.md §7). */
  titleLang?: "en";
  lead?: ReactNode;
  /** At most two actions (CLAUDE.md §2): a link, or a ready element when it does more than navigate. */
  primary?: Action | ReactElement;
  secondary?: Action | ReactElement;
  /** The first screen's one hard fact, under the actions (design-taste-frontend House rule 5). */
  fact?: ReactNode;
  photo?: Photo | null;
  /** A drawn scene in place of a photograph, for a page whose subject is not one product (ui/HeroScene). */
  scene?: SceneName;
  /** A screen capture sits on a white panel; a cut-out product photograph stands on the page. */
  framed?: boolean;
  /** The h1's id, which names the hero's region; one hero per page. */
  id?: string;
};

/**
 * The one page hero (design-taste-frontend one system; Design Doc 9, 10). It enters once on load and then
 * stands (CLAUDE.md §3; taste motion.md "The hero's entrance"): `data-enter` marks it for the gate, the title
 * rises from its mask (the shared AIMS entrance, motion/entrance.css), and `.hero-enter` (ui/sections.css) rises
 * the rest of the copy in turn while the photograph settles; reduced motion rests.
 */
export async function PageHero(props: Props) {
  const { variant, crumbs, eyebrow, title, titleLang, lead, fact, photo, framed, scene, id = "hero-title" } = props;
  const t = await getDictionary();
  const copy = (
    <div className="page-hero-copy">
      {eyebrow && <p className="page-hero-eyebrow hero-enter">{eyebrow}</p>}
      <h1 id={id} className="aims-headline-mask" lang={titleLang} dir={titleLang ? "ltr" : undefined}>
        <span className="aims-headline">{title}</span>
      </h1>
      {typeof lead === "string" ? (
        <p className="page-hero-lead hero-enter">{lead}</p>
      ) : (
        lead && <div className="page-hero-lead hero-enter">{lead}</div>
      )}
      {(props.primary || props.secondary) && (
        <div className="page-hero-actions hero-enter">
          {props.primary && renderAction(props.primary, true)}
          {props.secondary && renderAction(props.secondary, false)}
        </div>
      )}
      {fact && <p className="page-hero-fact hero-enter">{fact}</p>}
    </div>
  );
  return (
    // `in-paper` sets the light ground's action colours (inside.css): the hero's own cream background still wins.
    <section className={`page-hero page-hero-${variant} aims-hero in-paper`} aria-labelledby={id} data-enter>
      <HeroSignature variant={variant} />
      {/* One in-flow .wrap, the content line every section shares (layout-v4.md 2, SR-6). */}
      <div className="wrap">
        <Breadcrumbs label={t.common.breadcrumb} items={crumbs} />
        {variant === "compact" ? (
          copy
        ) : (
          <div className="page-hero-grid">
            {copy}
            {scene && (
              <div className="page-hero-media page-hero-scene hero-enter-media">
                <HeroScene name={scene} />
              </div>
            )}
            {!scene && photo && (
              // The photo's own pixel width caps how large it is shown, so no AIMS photograph is upscaled
              // (taste photo-upscale; some AIMS photographs are only a few hundred pixels wide). Data, not a design value.
              <div
                // A cut-out product photograph stands in the still studio light (motion/entrance.css); a framed
                // screen capture keeps its plain white panel.
                className={
                  framed
                    ? "page-hero-media hero-enter-media page-hero-framed"
                    : "page-hero-media hero-enter-media aims-studio"
                }
                style={{ "--photo-width": `${photo.width}px` } as CSSProperties}
              >
                {/* The LCP element on desktop: preloaded, sized, never shifts (CLAUDE.md §5). */}
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  // The width it is shown at: its column, never past its own pixels (the cap above).
                  sizes={`(min-width: 1024px) min(30rem, 42vw, ${photo.width}px), min(16rem, ${photo.width}px)`}
                  preload
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** The home hero's pair (owner review, 2 Dec 2026: one pattern everywhere): the arrow-circle pill, then the outline pill. */
function renderAction(action: Action | ReactElement, primary: boolean) {
  if (isValidElement(action)) return action;
  if (!primary)
    return (
      <Link href={action.href} className="in-link">
        {action.label}
      </Link>
    );
  // The primary leans toward a fine pointer, as on the home hero (premium pass, client decision 7).
  return (
    <Magnetic className="page-hero-primary">
      <StagePill href={action.href}>{action.label}</StagePill>
    </Magnetic>
  );
}
