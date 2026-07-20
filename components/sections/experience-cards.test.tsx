import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceCards } from "./experience-cards";

describe("ExperienceCards", () => {
  it("renders all four PRD cards with their exact taglines", () => {
    render(<ExperienceCards />);
    expect(screen.getByText("Learn")).toBeInTheDocument();
    expect(screen.getByText("Weekly personalized guidance.")).toBeInTheDocument();
    expect(screen.getByText("Prepare")).toBeInTheDocument();
    expect(screen.getByText("Know exactly what comes next.")).toBeInTheDocument();
    expect(screen.getByText("Buy smarter")).toBeInTheDocument();
    expect(screen.getByText("Discover what's actually worth buying.")).toBeInTheDocument();
    expect(screen.getByText("Pass it on")).toBeInTheDocument();
    expect(
      screen.getByText("Sell or rent products when your child outgrows them.")
    ).toBeInTheDocument();
  });
});
