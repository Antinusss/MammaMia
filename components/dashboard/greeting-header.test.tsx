import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GreetingHeader } from "./greeting-header";

describe("GreetingHeader", () => {
  it("renders the greeting and child's age", () => {
    render(<GreetingHeader />);
    expect(
      screen.getByRole("heading", { name: "Good morning, Emily." })
    ).toBeInTheDocument();
    expect(screen.getByText("Emma is 8 months old today.")).toBeInTheDocument();
  });
});
