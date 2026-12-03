import { useEffect, type RefObject } from "react";

/**
 * While a flood sits under the sticky header, the header goes transparent with white text (CLAUDE.md → Design rules →
 * Layout). The server renders the watched element with `data-tone="ground"` (the stage opens the page); this keeps the
 * attribute in step with the scroll, and families.css reads it. The watched line is the header's own band at the top
 * of the viewport.
 */
export function useHeaderTone(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.tone = entry?.isIntersecting ? "ground" : "page";
      },
      { rootMargin: "0px 0px -92% 0px" },
    );
    io.observe(el);
    // With cacheComponents, Next keeps the page just left mounted but hidden (React Activity), so the stage stays in
    // the DOM and families.css would keep turning the header white on the next page (owner, 3 Dec 2026: white labels
    // on a product page reached from home). Hiding runs this cleanup, so hand the header back its paper look here;
    // the observer sets the tone again if the home page is shown once more.
    return () => {
      io.disconnect();
      el.dataset.tone = "page";
    };
  }, [target]);
}
