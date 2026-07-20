import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProblemStats } from "./problem-stats";

describe("ProblemStats", () => {
  it("renders all three PRD problem statements", () => {
    render(<ProblemStats />);
    expect(
      screen.getByText("Parents spend thousands on products used for only a few months.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Thousands of perfectly usable baby products sit unused in garages.")
    ).toBeInTheDocument();
    expect(screen.getByText("Every family starts from zero.")).toBeInTheDocument();
  });
});
