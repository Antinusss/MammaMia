import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { NutritionCard } from "./nutrition-card";

describe("NutritionCard", () => {
  it("renders the Nutrition label and stat", () => {
    render(<NutritionCard />);
    expect(screen.getByText("Nutrition")).toBeInTheDocument();
    expect(screen.getByText("3 solid meals/day")).toBeInTheDocument();
  });
});
