import { describe, expect, it } from "vitest";
import { milestones } from "./milestones";

describe("milestones", () => {
  it("contains exactly 50 milestones", () => {
    expect(milestones).toHaveLength(50);
  });

  it("keeps ageMonths within the 0-3 year range and spans it", () => {
    for (const milestone of milestones) {
      expect(milestone.ageMonths).toBeGreaterThanOrEqual(0);
      expect(milestone.ageMonths).toBeLessThanOrEqual(36);
    }
    expect(milestones[0].ageMonths).toBe(0);
    expect(milestones[milestones.length - 1].ageMonths).toBe(36);
  });
});
