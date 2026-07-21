import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductsNeededCard } from "./products-needed-card";
import { products } from "@/lib/data/products";

describe("ProductsNeededCard", () => {
  it("renders the label and three upcoming products", () => {
    render(<ProductsNeededCard />);
    expect(screen.getByText("Products you'll need soon")).toBeInTheDocument();
    for (const index of [0, 4, 8]) {
      const product = products[index];
      expect(
        screen.getByText(`${product.name} — €${product.price}`)
      ).toBeInTheDocument();
    }
  });
});
