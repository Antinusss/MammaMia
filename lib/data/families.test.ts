import { describe, expect, it } from "vitest";
import { families } from "./families";

describe("families", () => {
  it("contains exactly 20 families", () => {
    expect(families).toHaveLength(20);
  });

  it("has unique ids", () => {
    const ids = families.map((f) => f.id);
    expect(new Set(ids).size).toBe(20);
  });

  it("has a valid childAgeMonths for every family", () => {
    for (const family of families) {
      expect(family.childAgeMonths).toBeGreaterThanOrEqual(0);
      expect(family.childAgeMonths).toBeLessThanOrEqual(36);
    }
  });
});
