import { describe, expect, it } from "vitest";
import en from "@/i18n/messages/en.json";
import { whatsappPrefill } from "./whatsappPrefill";

const labels = en.contactRail;

describe("whatsappPrefill", () => {
  it("falls back to the generic greeting without a page context", () => {
    expect(whatsappPrefill(labels)).toBe(en.contactRail.message);
    expect(whatsappPrefill(labels, { topic: "  " })).toBe(en.contactRail.message);
  });

  it("names the page's subject when it has one", () => {
    expect(whatsappPrefill(labels, { topic: "BioTime" })).toBe("Hi AIMS, I'd like more details about BioTime.");
  });

  it("starts the support sentence for the buyer to finish", () => {
    expect(whatsappPrefill(labels, { support: true })).toBe("Hi AIMS, I need support with: ");
  });
});
