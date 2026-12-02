import { describe, expect, it } from "vitest";
import { productGrounds } from "./grounds";

describe("productGrounds", () => {
  it("alternates under the connects diagram", () => {
    expect(productGrounds({ connects: true, fitted: true, similar: true })).toEqual({
      fitted: "band",
      similar: "paper",
      specs: "band",
      details: "paper",
    });
  });

  it("never sets two light sections on one ground when data is missing", () => {
    expect(productGrounds({ connects: false, fitted: true, similar: false })).toMatchObject({
      fitted: "band",
      specs: "paper",
    });
    const bare = productGrounds({ connects: false, fitted: false, similar: false });
    expect(bare).toMatchObject({ specs: "band", details: "paper" });
    expect(productGrounds({ connects: true, fitted: false, similar: false })).toMatchObject({
      specs: "band",
      details: "paper",
    });
    expect(productGrounds({ connects: false, fitted: false, similar: true })).toMatchObject({
      similar: "band",
      specs: "paper",
      details: "band",
    });
  });
});
