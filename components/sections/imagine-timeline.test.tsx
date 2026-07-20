import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ImagineTimeline } from "./imagine-timeline";

describe("ImagineTimeline", () => {
  it("renders all six growth stages from the PRD", () => {
    render(<ImagineTimeline />);
    for (const stage of ["Pregnancy", "0 months", "6 months", "1 year", "2 years", "3 years"]) {
      expect(screen.getByRole("tab", { name: stage })).toBeInTheDocument();
    }
  });

  it("shows the four PRD fields for the selected stage", () => {
    render(<ImagineTimeline />);
    expect(screen.getByText("Development")).toBeInTheDocument();
    expect(screen.getByText("Milestone")).toBeInTheDocument();
    expect(screen.getByText("Recommended products")).toBeInTheDocument();
    expect(screen.getByText("Decisions to make")).toBeInTheDocument();
  });
});
