import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { AiCompanionDemo } from "./ai-companion-demo";

describe("AiCompanionDemo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows the PRD question immediately", () => {
    render(<AiCompanionDemo />);
    expect(screen.getByText("My baby doesn't sleep.")).toBeInTheDocument();
  });

  it("eventually reveals the AI reply", () => {
    render(<AiCompanionDemo />);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(
      screen.getByText(/common sleep regression/i)
    ).toBeInTheDocument();
  });
});
