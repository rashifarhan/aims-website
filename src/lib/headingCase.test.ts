import { describe, expect, it } from "vitest";
import { headingCase } from "./headingCase";

describe("headingCase", () => {
  it("turns a heading in capitals into sentence case", () => {
    expect(headingCase("KEY FEATURES")).toBe("Key features");
    expect(headingCase("DETAILED SPECIFICATION TABLE")).toBe("Detailed specification table");
  });

  it("keeps AIMS's own casing when the heading has any lowercase letter", () => {
    expect(headingCase("Ideal Applications in Dubai & UAE")).toBe("Ideal Applications in Dubai & UAE");
    expect(headingCase("Key features")).toBe("Key features");
  });

  it("leaves codes and text with no case alone", () => {
    expect(headingCase("12V / 24V")).toBe("12V / 24V");
    expect(headingCase("مزايا")).toBe("مزايا");
  });
});
