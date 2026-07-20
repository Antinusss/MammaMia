import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "./hero";

describe("Hero", () => {
  it("renders the PRD headline, subheadline, and both CTAs", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { name: "Parenting, simplified." })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "From baby's first days to the first bike, Mamma Mia! guides your family, helps you make smarter decisions and gives new life to everything your child no longer needs."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "See how it works" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Explore the experience" })
    ).toBeInTheDocument();
  });
});
