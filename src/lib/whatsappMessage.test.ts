import { describe, expect, it } from "vitest";
import { pageMessage } from "./whatsappMessage";

describe("page-aware WhatsApp message", () => {
  const template = "Hi AIMS, I have a question about {subject}.";

  it("names the solution, software or product the buyer is reading", () => {
    expect(pageMessage(template, "Access control")).toBe("Hi AIMS, I have a question about Access control.");
    expect(pageMessage(template, "  BioTime 9.5 ")).toBe("Hi AIMS, I have a question about BioTime 9.5.");
  });

  it("opens the plain chat when the page has no context", () => {
    expect(pageMessage(template)).toBeUndefined();
    expect(pageMessage(template, "  ")).toBeUndefined();
  });

  it("passes a fixed opening line through, such as the support prefill", () => {
    expect(pageMessage("Hi AIMS, I need support with: ")).toBe("Hi AIMS, I need support with: ");
  });
});
