import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductsToSellCard } from "./products-to-sell-card";
import { products } from "@/lib/data/products";

describe("ProductsToSellCard", () => {
  it("renders the label and three products to sell", () => {
    render(<ProductsToSellCard />);
    expect(screen.getByText("Products to sell soon")).toBeInTheDocument();
    for (const index of [12, 16, 20]) {
      const product = products[index];
      expect(
        screen.getByText(`${product.name} — €${product.price}`)
      ).toBeInTheDocument();
    }
  });
});
