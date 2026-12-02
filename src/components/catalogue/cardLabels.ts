import type { Dictionary } from "@/i18n/dictionaries";
import type { CardLabels } from "./ProductCard";

/** The card's strings, picked from the catalogue dictionary. */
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
