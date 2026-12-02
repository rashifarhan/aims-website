import type { QuoteLine } from "./store";

/** The products of `slugs` that are not yet on the quote list, in order ("Add all to quote" skips the rest). */
export const notOnList = (slugs: readonly string[], lines: readonly QuoteLine[]): string[] =>
  slugs.filter((s) => !lines.some((l) => l.kind === "product" && l.slug === s));
