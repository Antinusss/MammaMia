import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MarketplacePreview } from "./marketplace-preview";

describe("MarketplacePreview", () => {
  it("renders all four PRD example products with their badges", () => {
    render(<MarketplacePreview />);
    expect(screen.getByText("Stroller")).toBeInTheDocument();
    expect(screen.getByText("Nearby")).toBeInTheDocument();
    expect(screen.getByText("High Chair")).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByText("Baby Monitor")).toBeInTheDocument();
    expect(screen.getByText("Available soon")).toBeInTheDocument();
    expect(screen.getByText("Crib")).toBeInTheDocument();
    expect(screen.getByText("Excellent condition")).toBeInTheDocument();
  });
});
