import type { Block } from "./schema";

/** One piece of the overview as the product page lays it out. Every word of AIMS's copy lands in exactly one part. */
export type OverviewPart =
  | { kind: "lead"; paragraphs: string[] }
  | { kind: "features"; title: string | null; items: { title: string; body: string }[] }
  | { kind: "list"; title: string | null; items: string[] }
  | { kind: "prose"; title: string | null; paragraphs: string[] };

/**
 * Reads the shape of AIMS's imported overview (owner review, 2 Dec 2026: a wall of headings and sentences read as
 * unprofessional) into parts a product page can lay out:
 * - the paragraphs before any heading are the lead;
 * - two or more headings in a row that each carry one paragraph, with no list after it, ("Easy integration" + one sentence) are a feature
 *   grid; a heading directly above that run (or above a list) is its title;
 * - a list, with the heading above it, is a checklist;
 * - anything else is a titled run of paragraphs.
 * Order is kept and no words are added or dropped.
 */
export function layoutOverview(blocks: Block[]): OverviewPart[] {
  const parts: OverviewPart[] = [];
  let pending: string | null = null;
  // A part with its own heading leaves a waiting group title standing on its own, so it is never lost.
  const flush = () => {
    if (pending !== null) parts.push({ kind: "prose", title: pending, paragraphs: [] });
    pending = null;
  };
  const takeTitle = () => {
    const title = pending;
    pending = null;
    return title;
  };
  const paragraphsFrom = (start: number) => {
    const out: string[] = [];
    let i = start;
    for (let b = blocks[i]; b?.type === "p"; b = blocks[++i]) out.push(b.text);
    return { out, next: i };
  };

  let i = 0;
  const lead = paragraphsFrom(0);
  if (lead.out.length) parts.push({ kind: "lead", paragraphs: lead.out });
  i = lead.next;

  while (i < blocks.length) {
    const b = blocks[i];
    const next = blocks[i + 1];
    if (b?.type === "ul") {
      parts.push({ kind: "list", title: takeTitle(), items: b.items });
      i += 1;
    } else if (b?.type === "p") {
      const run = paragraphsFrom(i);
      parts.push({ kind: "prose", title: takeTitle(), paragraphs: run.out });
      i = run.next;
    } else if (b?.type === "h" && next?.type === "h") {
      flush();
      pending = b.text;
      i += 1;
    } else if (b?.type === "h" && next?.type === "ul") {
      flush();
      parts.push({ kind: "list", title: b.text, items: next.items });
      i += 2;
    } else if (b?.type === "h" && next?.type === "p") {
      const items: { title: string; body: string }[] = [];
      let j = i;
      for (;;) {
        const h = blocks[j];
        const p = blocks[j + 1];
        // A sentence followed by more copy or a list introduces that copy, so it is a section, not a feature.
        const after = blocks[j + 2]?.type;
        if (h?.type !== "h" || p?.type !== "p" || after === "p" || after === "ul") break;
        items.push({ title: h.text, body: p.text });
        j += 2;
      }
      if (items.length >= 2) {
        parts.push({ kind: "features", title: takeTitle(), items });
        i = j;
      } else {
        flush();
        const run = paragraphsFrom(i + 1);
        parts.push({ kind: "prose", title: b.text, paragraphs: run.out });
        i = run.next;
      }
    } else {
      // A heading with nothing under it (the copy's last block).
      flush();
      if (b?.type === "h") parts.push({ kind: "prose", title: b.text, paragraphs: [] });
      i += 1;
    }
  }
  flush();
  return parts;
}
