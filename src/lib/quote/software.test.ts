import { expect, it } from "vitest";
import { EMPTY_QUOTE, quoteReducer } from "./store";

// A platform request has no quantity (owner, 3 Dec 2026): what a buyer keeps is the need and the note they wrote.
it("keeps a buyer's chosen need and note when a platform is requested again", () => {
  const market = quoteReducer(EMPTY_QUOTE, { type: "setContext", patch: { need: "export", country: "Kenya" } });
  const request = { type: "requestSoftware", slug: "biotime-9-5", text: "BioTime 9.5 setup" } as const;
  const saved = quoteReducer(market, request);
  const edited = quoteReducer(saved, { type: "setNote", key: "software-biotime-9-5", note: "Two sites" });
  const revisited = quoteReducer(edited, request);
  expect(revisited.lines).toEqual([
    { kind: "custom", id: "software-biotime-9-5", text: request.text, qty: 1, note: "Two sites" },
  ]);
  expect(revisited.context).toEqual({ need: "export", country: "Kenya" });
});
