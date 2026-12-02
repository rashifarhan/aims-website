import type { Dictionary } from "@/i18n/dictionaries";
import type { CardLabels } from "./ProductCard";

/**
 * The card's strings, picked from the catalogue dictionary. A plain module, not a client one, so a server page (the
 * product page's "Similar models") can build them too.
 */
export const cardLabels = (t: Dictionary["catalogue"]): CardLabels => ({
  add: t.add,
  inQuote: t.inQuote,
  addedAnnounce: t.addedAnnounce,
  remove: t.remove,
  removedAnnounce: t.removedAnnounce,
  qtyAnnounce: t.qtyAnnounce,
  qty: t.qty,
  decrease: t.decrease,
  increase: t.increase,
  compare: t.compare,
  specsOnRequest: t.specsOnRequest,
});
