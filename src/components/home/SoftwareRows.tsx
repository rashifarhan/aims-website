"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import "./software-rows.css";

export type SoftwareRow = {
  slug: string;
  name: string;
  image: { src: string; width: number; height: number } | null;
  runs: string;
  purpose: string;
  href: string;
  /** Set for a platform without a page here: the row opens AIMS's own page, marked ↗, and says so to readers. */
  external?: string;
};

/**
 * The software rows and the white card beside them, which shows AIMS's image of the row under the pointer or the
 * keyboard (Design rules → Imagery: software on white cards). The card is decoration; each row's link carries the
 * name. Phones show the rows only. Used on home, the software hub and the solution pages (owner, 2 Dec 2026).
 */
export function SoftwareRows({ rows }: { rows: SoftwareRow[] }) {
  const [active, setActive] = useState(0);
  const shown = rows[active] ?? rows[0];
  return (
    <div className="hsw">
      <ul className="hsw-rows">
        {rows.map((r, i) => {
          const inner = (
            <>
              <span className="hsw-name" dir="ltr">
                {r.name}
                {/* The ↗ of ExternalLink, kept inside the name so the row's grid holds (Design Doc 9). */}
                {r.external && (
                  <span aria-hidden="true" className="hsw-external">
                    {" "}
                    ↗
                  </span>
                )}
              </span>
              <span className="hsw-runs">{r.runs}</span>
              <span className="hsw-purpose">{r.purpose}</span>
            </>
          );
          const hover = { onPointerEnter: () => setActive(i), onFocus: () => setActive(i) };
          return (
            <li key={r.slug} data-active={i === active}>
              {r.external ? (
                <a href={r.href} title={r.external} className="hsw-row" {...hover}>
                  {inner}
                  <span className="sr-only"> · {r.external}</span>
                </a>
              ) : (
                <Link href={r.href} className="hsw-row" {...hover}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {shown && (
        <div className="hsw-card" aria-hidden="true">
          {rows.map((r) =>
            r.image ? (
              <Image
                key={r.slug}
                src={r.image.src}
                alt=""
                width={r.image.width}
                height={r.image.height}
                sizes="(min-width: 1024px) 34vw, 1px"
                data-shown={r.slug === shown.slug}
              />
            ) : null,
          )}
        </div>
      )}
    </div>
  );
}
