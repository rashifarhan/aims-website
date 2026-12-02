import { describe, expect, it } from "vitest";
import { mailtoUrl } from "./email";

describe("mailtoUrl", () => {
  it("addresses AIMS and encodes the subject and body", () => {
    expect(mailtoUrl("info@aimsuae.me", "Quote request A-1", "2 × F18\nName: Sara & Co")).toBe(
      "mailto:info@aimsuae.me?subject=Quote%20request%20A-1&body=2%20%C3%97%20F18%0AName%3A%20Sara%20%26%20Co",
    );
  });
});
