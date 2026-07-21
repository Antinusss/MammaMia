import { describe, expect, it } from "vitest";
import { notifications } from "./notifications";

const VALID_TYPES = ["readyFor", "nearbyInterest", "timeToSell", "priceChange"];

describe("notifications", () => {
  it("contains exactly 15 notifications", () => {
    expect(notifications).toHaveLength(15);
  });

  it("only uses the four PRD notification types", () => {
    for (const notification of notifications) {
      expect(VALID_TYPES).toContain(notification.type);
    }
  });

  it("has a non-empty message for every notification", () => {
    for (const notification of notifications) {
      expect(notification.message.length).toBeGreaterThan(0);
    }
  });
});
