import { describe, expect, it } from "vitest";
import { products } from "./products";

const VALID_BADGES = ["Nearby", "Verified", "Available soon", "Excellent condition"];

describe("products", () => {
  it("contains exactly 40 products", () => {
    expect(products).toHaveLength(40);
  });

  it("has unique ids", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(40);
  });

  it("only uses PRD-defined badges", () => {
    for (const product of products) {
      expect(VALID_BADGES).toContain(product.badge);
    }
  });

  it("has positive prices and distances", () => {
    for (const product of products) {
      expect(product.price).toBeGreaterThan(0);
      expect(product.distanceKm).toBeGreaterThan(0);
    }
  });
});
