import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WeeklyInsightsCard } from "./weekly-insights-card";
import { demoUser } from "@/lib/data/user";
import { milestones } from "@/lib/data/milestones";

describe("WeeklyInsightsCard", () => {
  it("renders the label and the milestone at or after the child's age", () => {
    render(<WeeklyInsightsCard />);
    expect(screen.getByText("Weekly insights")).toBeInTheDocument();
    const expected =
      milestones.find((m) => m.ageMonths >= demoUser.child.ageMonths) ??
      milestones[0];
    expect(screen.getByText(expected.description)).toBeInTheDocument();
  });
});
