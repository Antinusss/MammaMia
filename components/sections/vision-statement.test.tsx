import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { VisionStatement } from "./vision-statement";

describe("VisionStatement", () => {
  it("renders the three PRD vision lines", () => {
    render(<VisionStatement />);
    expect(screen.getByText("One platform.")).toBeInTheDocument();
    expect(screen.getByText("One journey.")).toBeInTheDocument();
    expect(screen.getByText("For every family.")).toBeInTheDocument();
  });
});
