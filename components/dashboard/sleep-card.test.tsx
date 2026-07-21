import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SleepCard } from "./sleep-card";

describe("SleepCard", () => {
  it("renders the Sleep label and stat", () => {
    render(<SleepCard />);
    expect(screen.getByText("Sleep")).toBeInTheDocument();
    expect(screen.getByText("13.5 hrs / day average")).toBeInTheDocument();
  });
});
