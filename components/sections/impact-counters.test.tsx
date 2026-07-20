import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ImpactCounters } from "./impact-counters";

describe("ImpactCounters", () => {
  it("renders labels for all four PRD impact metrics", () => {
    render(<ImpactCounters />);
    expect(screen.getByText("Money saved")).toBeInTheDocument();
    expect(screen.getByText("CO₂ avoided")).toBeInTheDocument();
    expect(screen.getByText("Products reused")).toBeInTheDocument();
    expect(screen.getByText("Families helped")).toBeInTheDocument();
  });
});
