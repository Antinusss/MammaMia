import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PhoneMockupShowcase } from "./phone-mockup-showcase";

describe("PhoneMockupShowcase", () => {
  it("renders a dot button for each of the five PRD screens", () => {
    render(<PhoneMockupShowcase />);
    for (const label of ["Dashboard", "Timeline", "Marketplace", "AI Companion", "Sell Flow"]) {
      expect(screen.getByRole("button", { name: `Show ${label} screen` })).toBeInTheDocument();
    }
  });

  it("switches the active screen when a dot is clicked", async () => {
    const user = userEvent.setup();
    render(<PhoneMockupShowcase />);
    await user.click(screen.getByRole("button", { name: "Show Marketplace screen" }));
    expect(screen.getByText("Stroller near you — €120")).toBeInTheDocument();
  });
});
