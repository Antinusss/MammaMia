import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

  it("updates displayed content when clicking a different stage tab", async () => {
    const user = userEvent.setup();
    render(<ImagineTimeline />);

    // Verify default stage is Pregnancy with its development value visible
    expect(screen.getByText("Preparing for arrival")).toBeInTheDocument();

    // Click the 6 months tab
    await user.click(screen.getByRole("tab", { name: "6 months" }));

    // Verify the content changed to 6 months stage
    expect(screen.getByText("Sitting up, babbling")).toBeInTheDocument();
    expect(screen.queryByText("Preparing for arrival")).not.toBeInTheDocument();
  });
});
